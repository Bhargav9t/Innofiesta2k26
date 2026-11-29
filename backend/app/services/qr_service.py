import base64
import io
import qrcode


def build_ticket_qr_payload(registration_dict: dict) -> str:
    """Human- and scanner-readable ticket string encoded inside the QR."""
    accomm_text = "Yes" if registration_dict.get("needs_accommodation") else "No"
    lines = [
        "INNOFIESTA 2026 | HITAM",
        f"Ticket ID: {registration_dict['credential_id']}",
        f"Name: {registration_dict['full_name']}",
        f"College: {registration_dict['college']}",
        f"Event: {registration_dict['event_name']} ({registration_dict['venue']})",
        f"Fee: INR {registration_dict['fee_amount']}",
        f"UTR: {registration_dict['transaction_id']}",
        f"Accommodation: {accomm_text}",
    ]
    if registration_dict.get("team_name"):
        lines.append(f"Team: {registration_dict['team_name']}")
    return "\n".join(lines)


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
