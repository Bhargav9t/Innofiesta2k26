import base64
import html
import smtplib
import socket
import ssl
from email.mime.image import MIMEImage
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
import resend
import requests
from app.config import settings


def _connect_smtp():
    host = settings.smtp_host or "smtp.hostinger.com"
    port = int(settings.smtp_port or 465)
    username = settings.smtp_username
    password = settings.smtp_password

    ports_to_try = [port]
    if port == 465 and 587 not in ports_to_try:
        ports_to_try.append(587)
    elif port == 587 and 465 not in ports_to_try:
        ports_to_try.append(465)

    last_error = None
    for current_port in ports_to_try:
        target_ips = []
        try:
            addr_info = socket.getaddrinfo(host, current_port, socket.AF_INET, socket.SOCK_STREAM)
            for item in addr_info:
                ip = item[4][0]
                if ip not in target_ips:
                    target_ips.append(ip)
        except Exception:
            pass

        if not target_ips:
            target_ips = [host]

        for target in target_ips:
            try:
                if current_port == 465:
                    context = ssl.create_default_context()
                    raw_sock = socket.create_connection((target, current_port), timeout=12)
                    ssl_sock = context.wrap_socket(raw_sock, server_hostname=host)
                    server = smtplib.SMTP_SSL(timeout=12)
                    server.sock = ssl_sock
                    server.file = ssl_sock.makefile("rb")
                    server.ehlo()
                else:
                    server = smtplib.SMTP(target, current_port, timeout=12)
                    server.ehlo()
                    server.starttls(context=ssl.create_default_context())
                    server.ehlo()

                server.login(username, password)
                return server
            except Exception as exc:
                last_error = exc

    raise last_error or RuntimeError("Unable to connect to SMTP server")


def build_ticket_email_html(reg: dict, group_link: str = "") -> str:
    safe_name = html.escape(reg["full_name"])
    safe_college = html.escape(reg["college"])
    safe_event = html.escape(reg["event_name"])
    safe_venue = html.escape(reg["venue"])
    safe_cred = html.escape(reg["credential_id"])
    safe_utr = html.escape(reg["transaction_id"])
    safe_phone = html.escape(reg["phone"])
    safe_team = html.escape(reg["team_name"]) if reg.get("team_name") else ""
    accomm_str = "Yes — Accommodation Requested" if reg.get("needs_accommodation") else "No"

    team_row = (
        f'<tr><td style="padding:8px 0;color:#9EB3A8;">Team Name</td><td style="padding:8px 0;color:#F0FAF5;font-weight:700;text-align:right;">{safe_team}</td></tr>'
        if safe_team
        else ""
    )

    if group_link:
        group_block = f"""
        <div style="margin:24px 0;padding:18px;border-radius:10px;background-color:#12231A;border:1px solid #009865;text-align:center;">
          <p style="margin:0 0 10px 0;font-size:13px;color:#9EB3A8;">Join the Official Participant & Coordination Group:</p>
          <a href="{html.escape(group_link)}" style="display:inline-block;padding:10px 22px;background-color:#009865;color:#F0FAF5;text-decoration:none;font-weight:700;border-radius:6px;font-size:13px;">
            Join Group Link
          </a>
        </div>
        """
    else:
        group_block = """
        <div style="margin:24px 0;padding:14px 16px;border-radius:10px;background-color:#12231A;border:1px dashed #22B380;">
          <p style="margin:0;font-size:12px;color:#9EB3A8;line-height:1.5;">
            <strong style="color:#F0FAF5;">Community &amp; Accommodation Group Link:</strong> The official group invite link will be shared with you shortly by the organizing committee.
          </p>
        </div>
        """

    return f"""
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
    <body style="margin:0;padding:0;background-color:#0A130E;color:#F0FAF5;font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#0A130E;padding:32px 12px;">
        <tr>
          <td align="center">
            <table width="100%" cellpadding="0" cellspacing="0" style="max-width:580px;background-color:#12231A;border:1px solid #22B380;border-radius:16px;overflow:hidden;">
              <tr>
                <td style="padding:28px 24px;text-align:center;background-color:#0A130E;border-bottom:2px solid #009865;">
                  <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#22B380;font-weight:700;">IUCEE-EWB HITAM STUDENT CHAPTER</p>
                  <h1 style="margin:8px 0 4px 0;font-size:26px;color:#F0FAF5;">INNOFIESTA 2026</h1>
                  <p style="margin:0;font-size:13px;color:#9EB3A8;">Where Ideas Get Real. • 18–19 December 2026 • HITAM, Hyderabad</p>
                </td>
              </tr>
              <tr>
                <td style="padding:28px 24px;">
                  <h2 style="margin:0 0 8px 0;font-size:20px;color:#F0FAF5;">Hello {safe_name}, your Event Ticket is ready!</h2>
                  <p style="margin:0 0 22px 0;font-size:14px;color:#9EB3A8;line-height:1.6;">
                    Thank you for registering for INNOFIESTA 2026. Present the QR Ticket below at the registration desk at HITAM Campus on event day.
                  </p>

                  <!-- QR Pass Box -->
                  <div style="background-color:#F0FAF5;color:#0A130E;border-radius:12px;padding:20px;text-align:center;margin-bottom:22px;">
                    <p style="margin:0 0 6px 0;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#009865;font-weight:700;">OFFICIAL ENTRY QR TICKET</p>
                    <p style="margin:0 0 14px 0;font-size:22px;font-weight:800;font-family:monospace;color:#0A130E;">{safe_cred}</p>
                    <img src="cid:ticket_qr" alt="Ticket QR Code {safe_cred}" width="190" height="190" style="display:block;margin:0 auto;border:3px solid #0A130E;border-radius:8px;" />
                    <p style="margin:12px 0 0 0;font-size:11px;color:#12231A;">QR image is also attached to this email as {safe_cred}_ticket_qr.png</p>
                  </div>

                  <!-- Details Table -->
                  <table width="100%" cellpadding="0" cellspacing="0" style="font-size:13px;border-top:1px solid #9EB3A840;border-bottom:1px solid #9EB3A840;">
                    <tr><td style="padding:8px 0;color:#9EB3A8;">Event Selected</td><td style="padding:8px 0;color:#22B380;font-weight:700;text-align:right;">{safe_event} (Venue: {safe_venue})</td></tr>
                    {team_row}
                    <tr><td style="padding:8px 0;color:#9EB3A8;">College</td><td style="padding:8px 0;color:#F0FAF5;text-align:right;">{safe_college}</td></tr>
                    <tr><td style="padding:8px 0;color:#9EB3A8;">Phone</td><td style="padding:8px 0;color:#F0FAF5;text-align:right;">{safe_phone}</td></tr>
                    <tr><td style="padding:8px 0;color:#9EB3A8;">Registration Fee</td><td style="padding:8px 0;color:#F0FAF5;font-weight:700;text-align:right;">₹{reg['fee_amount']}</td></tr>
                    <tr><td style="padding:8px 0;color:#9EB3A8;">Accommodation</td><td style="padding:8px 0;color:#F0FAF5;text-align:right;">{accomm_str}</td></tr>
                    <tr><td style="padding:8px 0;color:#9EB3A8;">UPI UTR / Ref</td><td style="padding:8px 0;color:#F0FAF5;font-family:monospace;text-align:right;">{safe_utr}</td></tr>
                    <tr><td style="padding:8px 0;color:#9EB3A8;">Verification</td><td style="padding:8px 0;color:#4CAF3B;font-weight:700;text-align:right;">Pending Finance Audit</td></tr>
                  </table>

                  {group_block}

                  <p style="margin:16px 0 0 0;font-size:12px;color:#9EB3A8;text-align:center;">
                    Venue: HITAM Campus, Gowdavelly, Medchal, Hyderabad • Website: iucee.hitam.org
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
    """


def send_ticket_email(reg: dict, qr_png_bytes: bytes, group_link: str = "") -> tuple[bool, str | None]:
    """Send registration ticket email with inline & attached QR code.
    Falls back cleanly to saving a preview copy in backend/outbox/ if SMTP password isn't configured yet.
    """
    to_email = reg["email"].strip().lower()
    subject = f"INNOFIESTA 2026 Event Ticket ({reg['credential_id']}) — {reg['event_name']}"
    html_body = build_ticket_email_html(reg, group_link=group_link)
    qr_filename = f"{reg['credential_id']}_ticket_qr.png"

    # 1. Try Brevo HTTPS API first if configured (no DNS changes, works on Render Free port 443)
    if settings.brevo_api_key:
        try:
            sender = settings.resolved_sender_email
            # Brevo does not use cid: inline attachments the same way; embed base64 PNG directly in HTML + attach PNG
            qr_b64 = base64.b64encode(qr_png_bytes).decode("ascii")
            brevo_html = html_body.replace('src="cid:ticket_qr"', f'src="data:image/png;base64,{qr_b64}"')
            resp = requests.post(
                "https://api.brevo.com/v3/smtp/email",
                headers={
                    "api-key": settings.brevo_api_key.strip(),
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                },
                json={
                    "sender": {"name": "INNOFIESTA 2026 HITAM", "email": sender},
                    "to": [{"email": to_email}],
                    "subject": subject,
                    "htmlContent": brevo_html,
                    "attachment": [{"name": qr_filename, "content": qr_b64}],
                },
                timeout=15,
            )
            if resp.status_code in (200, 201, 202):
                return True, None
            return False, f"Brevo API error ({resp.status_code}): {resp.text}"
        except Exception as exc:
            return False, f"Brevo failed: {exc}"

    # 2. Try Hostinger / Configured SMTP
    smtp_err = None
    if settings.smtp_username and settings.smtp_password:
        sender = settings.resolved_sender_email
        try:
            msg_root = MIMEMultipart("related")
            msg_root["Subject"] = subject
            msg_root["From"] = f"INNOFIESTA 2026 HITAM <{sender}>"
            msg_root["To"] = to_email

            msg_alt = MIMEMultipart("alternative")
            msg_root.attach(msg_alt)
            msg_alt.attach(MIMEText(html_body, "html"))

            # Inline QR for <img src="cid:ticket_qr">
            inline_qr = MIMEImage(qr_png_bytes, _subtype="png")
            inline_qr.add_header("Content-ID", "<ticket_qr>")
            inline_qr.add_header("Content-Disposition", "inline", filename=qr_filename)
            msg_root.attach(inline_qr)

            # Separate downloadable QR attachment
            attach_qr = MIMEImage(qr_png_bytes, _subtype="png")
            attach_qr.add_header("Content-Disposition", "attachment", filename=qr_filename)
            msg_root.attach(attach_qr)

            server = _connect_smtp()
            server.sendmail(sender, to_email, msg_root.as_string())
            server.quit()
            return True, None
        except Exception as exc:
            smtp_err = f"SMTP send failed: {exc}"
            if not settings.resend_api_key:
                return False, smtp_err

    # 2. Fallback to Resend API if configured
    if settings.resend_api_key:
        try:
            resend.api_key = settings.resend_api_key
            sender = settings.resolved_sender_email
            resend.Emails.send({
                "from": f"INNOFIESTA 2026 HITAM <{sender}>",
                "to": to_email,
                "subject": subject,
                "html": html_body,
                "attachments": [
                    {
                        "filename": qr_filename,
                        "content": base64.b64encode(qr_png_bytes).decode("ascii"),
                    }
                ],
            })
            return True, None
        except Exception as exc:
            return False, f"Resend failed: {exc}"

    # 3. Local preview outbox when SMTP isn't configured yet
    outbox = settings.resolved_outbox_dir
    (outbox / f"{reg['credential_id']}_email_preview.html").write_text(html_body, encoding="utf-8")
    (outbox / qr_filename).write_bytes(qr_png_bytes)
    return False, "SMTP credentials not configured yet (ticket saved to backend/outbox/)"
