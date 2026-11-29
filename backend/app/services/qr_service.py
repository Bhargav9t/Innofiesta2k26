import base64
import hashlib
import hmac
import io
import qrcode
from app.config import settings


def compute_ticket_signature(credential_id: str, transaction_id: str) -> str:
    """Compute a tamper-resistant HMAC signature for the ticket QR verification link."""
    message = f"{credential_id.strip().upper()}|{transaction_id.strip().upper()}".encode("utf-8")
    digest = hmac.new(settings.admin_key.encode("utf-8"), message, hashlib.sha256).hexdigest()
    return digest[:12]


def build_ticket_qr_payload(registration_dict: dict) -> str:
    """Encode a signed verification URL when a public HTTPS URL is configured,
    or a signed verification string locally so scanning always proves authenticity.
    """
    cred_id = registration_dict["credential_id"]
    sig = compute_ticket_signature(cred_id, registration_dict["transaction_id"])
    base_url = settings.qr_verify_base_url

    if base_url:
        return f"{base_url}/verify/{cred_id}?sig={sig}"

    return f"INNOFIESTA2026|{cred_id}|SIG:{sig}|{registration_dict['full_name']}|{registration_dict['event_name']}"


def generate_ticket_qr(registration_dict: dict) -> tuple[bytes, str]:
    """Generate PNG bytes and a base64 data URI for the event ticket QR code."""
    payload = build_ticket_qr_payload(registration_dict)

    qr = qrcode.QRCode(
        version=None,
        error_correction=qrcode.constants.ERROR_CORRECT_M,
        box_size=8,
        border=3,
    )
    qr.add_data(payload)
    qr.make(fit=True)

    img = qr.make_image(fill_color="#0A130E", back_color="#F0FAF5")
    buf = io.BytesIO()
    img.save(buf, format="PNG")
    png_bytes = buf.getvalue()

    b64 = base64.b64encode(png_bytes).decode("ascii")
    data_url = f"data:image/png;base64,{b64}"
    return png_bytes, data_url
