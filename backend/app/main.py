import csv
import hmac
import html as html_lib
import io
import secrets
import time
from pathlib import Path
from typing import Optional

from fastapi import Depends, FastAPI, File, Form, Header, HTTPException, Query, Request, UploadFile
from fastapi.concurrency import run_in_threadpool
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, HTMLResponse, RedirectResponse, Response, StreamingResponse
from sqlalchemy import func, text
from sqlalchemy.orm import Session

from app.config import settings
from app.database import Base, engine, get_db
from app.models import Registration
from app.services.email_service import _connect_smtp, send_ticket_email
from app.services.qr_service import compute_ticket_signature, generate_ticket_qr
from app.services.storage_service import optimize_proof_bytes, store_payment_proof

Base.metadata.create_all(bind=engine)


def ensure_proof_columns():
    """Safely add payment_proof_url and payment_proof_data to existing tables."""
    try:
        with engine.begin() as conn:
            if settings.is_postgres:
                conn.execute(text("ALTER TABLE registrations ADD COLUMN IF NOT EXISTS payment_proof_url VARCHAR(500);"))
                conn.execute(text("ALTER TABLE registrations ADD COLUMN IF NOT EXISTS payment_proof_data BYTEA;"))
            else:
                cols = [row[1] for row in conn.execute(text("PRAGMA table_info(registrations);")).fetchall()]
                if "payment_proof_url" not in cols:
                    conn.execute(text("ALTER TABLE registrations ADD COLUMN payment_proof_url VARCHAR(500);"))
                if "payment_proof_data" not in cols:
                    conn.execute(text("ALTER TABLE registrations ADD COLUMN payment_proof_data BLOB;"))
    except Exception as exc:
        print(f"[DB Migration Notice] {exc}")


ensure_proof_columns()

app = FastAPI(
    title="INNOFIESTA 2026 Registration API",
    description="Stores participant registrations, payment proofs (PDF/images), generates QR tickets, and dispatches confirmation emails.",
    version="1.1.0",
)

# CORS configured for localhost, Hostinger domains, and *.hitam.org
origins = settings.allowed_origins
if "*" in origins:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_credentials=False,
        allow_methods=["*"],
        allow_headers=["*"],
    )
else:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=origins,
        allow_origin_regex=r"https?://.*\.hitam\.org|https?://.*\.hostingersite\.com|https?://.*\.hostinger\.\w+",
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

EVENT_CATALOG = {
    "FINAL_WORD": {"name": "The Final Word", "venue": "G04"},
    "ROLEX": {"name": "Rolex", "venue": "AB Ground"},
    "SIM_CRASH": {"name": "SIM-CRASH", "venue": "F09"},
}

ALLOWED_EXTENSIONS = {".pdf", ".png", ".jpg", ".jpeg", ".webp"}
ALLOWED_MIME_PREFIXES = ("image/", "application/pdf")


def is_hitam_email(email: str) -> bool:
    cleaned = email.strip().lower()
    if "@" not in cleaned:
        return False
    domain = cleaned.rsplit("@", 1)[-1]
    return domain == "hitam.org" or domain.endswith(".hitam.org")


def generate_unique_credential_id(db: Session) -> str:
    alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
    for _ in range(20):
        code = "".join(secrets.choice(alphabet) for _ in range(4))
        cred = f"INNO-2026-{code}"
        if not db.query(Registration.id).filter(Registration.credential_id == cred).first():
            return cred
    raise HTTPException(status_code=500, detail="Could not generate unique ticket ID")


def verify_admin(admin_key: Optional[str], x_admin_key: Optional[str]):
    provided = x_admin_key or admin_key or ""
    if not hmac.compare_digest(provided, settings.admin_key):
        raise HTTPException(status_code=401, detail="Invalid or missing admin key")


def active_storage_mode() -> str:
    if settings.has_supabase_storage:
        return "supabase_storage"
    if settings.is_postgres:
        return "postgres_db"
    return "local_disk"


def get_storage_stats(db: Session) -> dict:
    total_regs = db.query(Registration).count()
    recorded_proof_bytes = db.query(func.coalesce(func.sum(Registration.payment_proof_size_bytes), 0)).scalar() or 0
    return {
        "total_registrations": total_regs,
        "proofs_bytes": int(recorded_proof_bytes),
        "proofs_mb": round(int(recorded_proof_bytes) / (1024 * 1024), 3),
    }


@app.get("/health")
def health(db: Session = Depends(get_db)):
    stats = get_storage_stats(db)
    return {
        "status": "ok",
        "service": "INNOFIESTA 2026 Registration Backend",
        "database_type": "postgresql" if settings.is_postgres else "sqlite",
        "storage_mode": active_storage_mode(),
        "smtp_configured": bool(settings.smtp_username and settings.smtp_password),
        "smtp_host": settings.smtp_host,
        "qr_verify_base_url": settings.qr_verify_base_url or "signed-token-fallback",
        "storage": stats,
    }


@app.post("/api/register")
async def register_participant(
    full_name: str = Form(...),
    college: str = Form(...),
    email: str = Form(...),
    phone: str = Form(...),
    event_id: str = Form(...),
    needs_accommodation: bool = Form(False),
    needs_lunch: bool = Form(False),
    transaction_id: str = Form(...),
    team_name: Optional[str] = Form(None),
    payment_proof: UploadFile = File(...),
    db: Session = Depends(get_db),
):
    clean_name = full_name.strip()
    clean_college = college.strip()
    clean_email = email.strip().lower()
    clean_phone = phone.strip()
    clean_utr = transaction_id.strip().upper()
    clean_event_id = event_id.strip().upper()
    clean_team = team_name.strip() if team_name and team_name.strip() else None

    if not clean_name or not clean_college:
        raise HTTPException(status_code=400, detail="Name and college are required.")
    if "@" not in clean_email or "." not in clean_email.split("@")[-1]:
        raise HTTPException(status_code=400, detail="Please enter a valid email address.")
    if len(clean_phone) < 10:
        raise HTTPException(status_code=400, detail="Please enter a valid 10-digit phone number.")
    if clean_event_id not in EVENT_CATALOG:
        raise HTTPException(status_code=400, detail="Invalid event selected.")
    if len(clean_utr) < 6:
        raise HTTPException(status_code=400, detail="Please provide a valid UPI Transaction ID / UTR reference.")

    # Authoritative email-based fee rule (@hitam.org -> 300 without lunch / 400 with lunch, else -> 800)
    hitam_member = is_hitam_email(clean_email)
    fee_amount = (400 if needs_lunch else 300) if hitam_member else 800

    # Validate & read uploaded PDF / Screenshot
    orig_filename = Path(payment_proof.filename or "proof.pdf").name
    ext = Path(orig_filename).suffix.lower()
    mime = (payment_proof.content_type or "").lower()

    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail="Payment proof must be a PDF (.pdf) or image (.png, .jpg, .jpeg, .webp).",
        )
    if mime and not mime.startswith(ALLOWED_MIME_PREFIXES):
        raise HTTPException(
            status_code=400,
            detail="Unsupported payment proof MIME type. Upload PDF or screenshot image.",
        )

    raw_bytes = await payment_proof.read()
    max_bytes = settings.max_upload_mb * 1024 * 1024
    if not raw_bytes:
        raise HTTPException(status_code=400, detail="Uploaded payment proof file is empty.")
    if len(raw_bytes) > max_bytes:
        raise HTTPException(
            status_code=400,
            detail=f"Payment proof exceeds {settings.max_upload_mb} MB size limit.",
        )

    final_bytes, final_ext, final_mime = await run_in_threadpool(
        optimize_proof_bytes,
        raw_bytes,
        ext,
        mime or ("application/pdf" if ext == ".pdf" else "image/jpeg"),
    )

    credential_id = generate_unique_credential_id(db)
    stored_filename = f"{credential_id}_{int(time.time())}{final_ext}"

    storage_mode, proof_url, proof_db_bytes = await run_in_threadpool(
        store_payment_proof,
        final_bytes,
        stored_filename,
        final_mime,
    )

    event_info = EVENT_CATALOG[clean_event_id]
    active_group_link = (
        settings.accommodation_group_link.strip()
        if needs_accommodation and settings.accommodation_group_link.strip()
        else settings.group_link.strip()
    )

    record = Registration(
        credential_id=credential_id,
        full_name=clean_name,
        college=clean_college,
        email=clean_email,
        phone=clean_phone,
        event_id=clean_event_id,
        event_name=event_info["name"],
        venue=event_info["venue"],
        team_name=clean_team,
        is_hitam=hitam_member,
        fee_amount=fee_amount,
        needs_accommodation=bool(needs_accommodation),
        group_link_sent=active_group_link,
        transaction_id=clean_utr,
        payment_proof_filename=stored_filename,
        payment_proof_original_name=orig_filename,
        payment_proof_mime=final_mime,
        payment_proof_size_bytes=len(final_bytes),
        payment_proof_url=proof_url,
        payment_proof_data=proof_db_bytes,
        payment_status="PENDING_VERIFICATION",
    )
    db.add(record)
    db.commit()
    db.refresh(record)

    reg_dict = {
        "credential_id": record.credential_id,
        "full_name": record.full_name,
        "college": record.college,
        "email": record.email,
        "phone": record.phone,
        "event_id": record.event_id,
        "event_name": record.event_name,
        "venue": record.venue,
        "team_name": record.team_name,
        "is_hitam": record.is_hitam,
        "fee_amount": record.fee_amount,
        "needs_accommodation": record.needs_accommodation,
        "transaction_id": record.transaction_id,
        "payment_status": record.payment_status,
        "payment_proof_filename": record.payment_proof_filename,
        "payment_proof_url": record.payment_proof_url,
        "storage_mode": storage_mode,
        "group_link": active_group_link,
        "created_at": record.created_at.isoformat(),
    }

    qr_png_bytes, qr_data_url = generate_ticket_qr(reg_dict)
    email_sent, email_error = await run_in_threadpool(
        send_ticket_email,
        reg_dict,
        qr_png_bytes,
        active_group_link,
    )

    record.email_sent = email_sent
    record.email_error = email_error
    db.commit()

    return {
        "success": True,
        "registration": reg_dict,
        "qr_code_data_url": qr_data_url,
        "email_sent": email_sent,
        "email_error": email_error,
        "group_link": active_group_link,
    }


@app.get("/api/verify/{credential_id}")
def verify_ticket(
    credential_id: str,
    sig: Optional[str] = Query(None),
    db: Session = Depends(get_db),
):
    reg = (
        db.query(Registration)
        .filter(Registration.credential_id == credential_id.strip().upper())
        .first()
    )
    if not reg:
        raise HTTPException(status_code=404, detail="Ticket ID not found")

    signature_valid = None
    if sig is not None and sig.strip():
        expected = compute_ticket_signature(reg.credential_id, reg.transaction_id)
        if not hmac.compare_digest(expected, sig.strip()):
            raise HTTPException(status_code=403, detail="Invalid ticket QR signature")
        signature_valid = True

    return {
        "valid": True,
        "signature_valid": signature_valid,
        "credential_id": reg.credential_id,
        "full_name": reg.full_name,
        "college": reg.college,
        "event_name": reg.event_name,
        "venue": reg.venue,
        "fee_amount": reg.fee_amount,
        "needs_accommodation": reg.needs_accommodation,
        "payment_status": reg.payment_status,
        "checked_in": reg.checked_in,
    }


@app.get("/verify/{credential_id}", response_class=HTMLResponse)
def verify_ticket_html(
    credential_id: str,
    sig: Optional[str] = Query(None),
    db: Session = Depends(get_db),
):
    """Fallback browser verification card if scanned QR uses backend URL directly."""
    reg = (
        db.query(Registration)
        .filter(Registration.credential_id == credential_id.strip().upper())
        .first()
    )
    if not reg:
        return HTMLResponse(
            content="<body style='background:#0A130E;color:#F0FAF5;font-family:sans-serif;text-align:center;padding:60px'><h1>Invalid Ticket</h1><p>Ticket ID not found in INNOFIESTA 2026 database.</p></body>",
            status_code=404,
        )

    if sig is not None and sig.strip():
        expected = compute_ticket_signature(reg.credential_id, reg.transaction_id)
        if not hmac.compare_digest(expected, sig.strip()):
            return HTMLResponse(
                content="<body style='background:#0A130E;color:#F0FAF5;font-family:sans-serif;text-align:center;padding:60px'><h1>Invalid QR Signature</h1><p>This ticket QR signature does not match our records.</p></body>",
                status_code=403,
            )

    safe_name = html_lib.escape(reg.full_name)
    safe_college = html_lib.escape(reg.college)
    safe_event = html_lib.escape(reg.event_name)
    safe_venue = html_lib.escape(reg.venue)
    safe_cred = html_lib.escape(reg.credential_id)
    entry_badge = "ALREADY CHECKED IN" if reg.checked_in else "VALID REGISTERED TICKET"
    return HTMLResponse(
        content=f"""<!doctype html><html><body style="margin:0;background:#0A130E;color:#F0FAF5;font-family:sans-serif;display:flex;justify-content:center;padding:32px 16px;">
        <div style="max-width:460px;width:100%;background:#12231A;border:2px solid #009865;border-radius:18px;padding:28px;text-align:center;">
          <p style="color:#4CAF3B;font-family:monospace;font-weight:700;letter-spacing:1.5px;margin:0 0 8px;">{entry_badge}</p>
          <h1 style="margin:0 0 6px;">{safe_name}</h1>
          <p style="font-family:monospace;color:#22B380;font-weight:700;margin:0 0 18px;">{safe_cred}</p>
          <div style="text-align:left;background:#0A130E;border-radius:12px;padding:16px;font-size:14px;line-height:1.8;">
            <div><strong>Event:</strong> {safe_event} ({safe_venue})</div>
            <div><strong>College:</strong> {safe_college}</div>
            <div><strong>Fee:</strong> ₹{reg.fee_amount} ({reg.payment_status})</div>
            <div><strong>Accommodation:</strong> {'Yes' if reg.needs_accommodation else 'No'}</div>
          </div>
        </div></body></html>"""
    )


@app.get("/api/admin/registrations")
def list_registrations(
    admin_key: Optional[str] = Query(None),
    x_admin_key: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    verify_admin(admin_key, x_admin_key)
    rows = db.query(Registration).order_by(Registration.id.desc()).all()
    stats = get_storage_stats(db)
    return {
        "storage_mode": active_storage_mode(),
        "stats": stats,
        "registrations": [
            {
                "id": r.id,
                "credential_id": r.credential_id,
                "full_name": r.full_name,
                "college": r.college,
                "email": r.email,
                "phone": r.phone,
                "event_id": r.event_id,
                "event_name": r.event_name,
                "venue": r.venue,
                "team_name": r.team_name,
                "is_hitam": r.is_hitam,
                "fee_amount": r.fee_amount,
                "needs_accommodation": r.needs_accommodation,
                "transaction_id": r.transaction_id,
                "payment_proof_filename": r.payment_proof_filename,
                "payment_proof_url": r.payment_proof_url,
                "payment_proof_size_kb": round(r.payment_proof_size_bytes / 1024, 1),
                "payment_status": r.payment_status,
                "email_sent": r.email_sent,
                "checked_in": r.checked_in,
                "created_at": r.created_at.isoformat(),
            }
            for r in rows
        ],
    }


@app.get("/api/admin/export-csv")
def export_csv(
    request: Request,
    admin_key: Optional[str] = Query(None),
    x_admin_key: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    verify_admin(admin_key, x_admin_key)
    rows = db.query(Registration).order_by(Registration.id.asc()).all()
    base_url = str(request.base_url).rstrip("/")

    buf = io.StringIO()
    writer = csv.writer(buf)
    writer.writerow([
        "Ticket ID",
        "Full Name",
        "College",
        "Email",
        "Phone",
        "Event",
        "Venue",
        "Team Name",
        "HITAM Student",
        "Fee (INR)",
        "Accommodation Needed",
        "UTR / Transaction ID",
        "Proof File",
        "Proof View Link",
        "Payment Status",
        "Email Sent",
        "Checked In",
        "Registered At",
    ])
    for r in rows:
        proof_link = (
            r.payment_proof_url
            if r.payment_proof_url
            else f"{base_url}/api/admin/proof/{r.credential_id}?admin_key={admin_key or x_admin_key or ''}"
        )
        writer.writerow([
            r.credential_id,
            r.full_name,
            r.college,
            r.email,
            r.phone,
            r.event_name,
            r.venue,
            r.team_name or "",
            "Yes" if r.is_hitam else "No",
            r.fee_amount,
            "Yes" if r.needs_accommodation else "No",
            r.transaction_id,
            r.payment_proof_filename,
            proof_link,
            r.payment_status,
            "Yes" if r.email_sent else "No",
            "Yes" if r.checked_in else "No",
            r.created_at.isoformat(),
        ])

    buf.seek(0)
    return StreamingResponse(
        iter([buf.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=innofiesta_2026_registrations.csv"},
    )


@app.get("/api/admin/proof/{identifier}")
def get_payment_proof(
    identifier: str,
    admin_key: Optional[str] = Query(None),
    x_admin_key: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """Retrieve proof by credential ID (e.g. INNO-2026-XXXX) or stored filename."""
    verify_admin(admin_key, x_admin_key)
    clean_id = Path(identifier).name
    reg = (
        db.query(Registration)
        .filter(
            (Registration.credential_id == clean_id.upper())
            | (Registration.payment_proof_filename == clean_id)
        )
        .first()
    )
    if reg:
        if reg.payment_proof_url:
            return RedirectResponse(url=reg.payment_proof_url)
        if reg.payment_proof_data:
            return Response(
                content=reg.payment_proof_data,
                media_type=reg.payment_proof_mime or "application/octet-stream",
                headers={"Content-Disposition": f"inline; filename={reg.payment_proof_filename}"},
            )
        target = (settings.resolved_upload_dir / reg.payment_proof_filename).resolve()
        if target.is_file() and target.parent == settings.resolved_upload_dir:
            return FileResponse(target, media_type=reg.payment_proof_mime)

    target = (settings.resolved_upload_dir / clean_id).resolve()
    if target.is_file() and target.parent == settings.resolved_upload_dir:
        return FileResponse(target)

    raise HTTPException(status_code=404, detail="Payment proof not found")


@app.get("/api/admin/test-email")
def test_smtp_email(
    to_email: str = Query(...),
    admin_key: Optional[str] = Query(None),
    x_admin_key: Optional[str] = Header(None),
):
    """Verify Hostinger SMTP login & email delivery after deploying to Render."""
    verify_admin(admin_key, x_admin_key)
    if not settings.smtp_username or not settings.smtp_password:
        raise HTTPException(status_code=400, detail="SMTP_USERNAME or SMTP_PASSWORD not set on server.")
    try:
        server = _connect_smtp()
        sender = settings.resolved_sender_email
        server.sendmail(
            sender,
            to_email.strip().lower(),
            f"Subject: INNOFIESTA 2026 SMTP Test\r\nFrom: {sender}\r\nTo: {to_email}\r\n\r\nHostinger SMTP test succeeded.",
        )
        server.quit()
        return {"status": "ok", "message": f"SMTP test email sent via {settings.smtp_host} to {to_email}"}
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"SMTP failed: {exc}")


@app.patch("/api/admin/registrations/{credential_id}/verify")
def update_status(
    credential_id: str,
    payment_status: Optional[str] = Query(None),
    checked_in: Optional[bool] = Query(None),
    admin_key: Optional[str] = Query(None),
    x_admin_key: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    verify_admin(admin_key, x_admin_key)
    reg = (
        db.query(Registration)
        .filter(Registration.credential_id == credential_id.strip().upper())
        .first()
    )
    if not reg:
        raise HTTPException(status_code=404, detail="Registration not found")

    if payment_status in {"PENDING_VERIFICATION", "VERIFIED", "FLAGGED"}:
        reg.payment_status = payment_status
    if checked_in is not None:
        reg.checked_in = checked_in

    db.commit()
    return {
        "success": True,
        "credential_id": reg.credential_id,
        "payment_status": reg.payment_status,
        "checked_in": reg.checked_in,
    }
