import io
from pathlib import Path
from PIL import Image, ImageOps
import requests
from app.config import settings


def optimize_proof_bytes(file_bytes: bytes, ext: str, mime: str) -> tuple[bytes, str, str]:
    """Compress oversized mobile screenshots smoothly while preserving clarity of UTR/QR.
    PDFs are kept untouched byte-for-byte.
    """
    if ext == ".pdf" or mime == "application/pdf":
        return file_bytes, ".pdf", "application/pdf"

    # Compress images > 350 KB so 150-200 proofs stay ~40-80 MB total
    if len(file_bytes) > 350 * 1024:
        try:
            with Image.open(io.BytesIO(file_bytes)) as img:
                img = ImageOps.exif_transpose(img)
                if img.mode in ("RGBA", "P", "LA"):
                    background = Image.new("RGB", img.size, (255, 255, 255))
                    background.paste(img.convert("RGBA"), mask=img.convert("RGBA").split()[3])
                    img = background
                elif img.mode != "RGB":
                    img = img.convert("RGB")

                max_dim = 1600
                if max(img.size) > max_dim:
                    img.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)

                out_buf = io.BytesIO()
                img.save(out_buf, format="JPEG", quality=82, optimize=True)
                compressed = out_buf.getvalue()
                if len(compressed) < len(file_bytes):
                    return compressed, ".jpg", "image/jpeg"
        except Exception:
            pass

    return file_bytes, ext, mime


def store_payment_proof(
    file_bytes: bytes,
    stored_filename: str,
    mime: str,
) -> tuple[str, str | None, bytes | None]:
    """Persist payment proof safely using the active 24/7 cloud or local tier:
    1. Supabase Storage bucket (if SUPABASE_URL & SUPABASE_KEY are set)
    2. PostgreSQL BYTEA column (if Postgres is active without Supabase Storage — avoids Render ephemeral disk loss)
    3. Local uploads/ folder (when running local SQLite)
    Returns: (storage_mode, public_or_signed_url, bytes_for_db_column)
    """
    if settings.has_supabase_storage:
        base_url = settings.supabase_url.strip().rstrip("/")
        bucket = settings.supabase_bucket.strip() or "payment-receipts"
        key = settings.supabase_key.strip()
        object_path = f"receipts/{stored_filename}"
        upload_url = f"{base_url}/storage/v1/object/{bucket}/{object_path}"

        resp = requests.post(
            upload_url,
            headers={
                "Authorization": f"Bearer {key}",
                "apikey": key,
                "Content-Type": mime,
                "x-upsert": "true",
            },
            data=file_bytes,
            timeout=25,
        )
        if resp.status_code in (200, 201):
            public_url = f"{base_url}/storage/v1/object/public/{bucket}/{object_path}"
            return "supabase", public_url, None
        # Fallback cleanly to Postgres BYTEA if Postgres is active and bucket upload failed
        if settings.is_postgres:
            return "postgres_db", None, file_bytes
        raise RuntimeError(f"Supabase upload failed ({resp.status_code}): {resp.text[:200]}")

    if settings.is_postgres:
        # Never rely on Render's ephemeral local filesystem when Postgres is available
        return "postgres_db", None, file_bytes

    upload_path = Path(settings.resolved_upload_dir) / stored_filename
    upload_path.write_bytes(file_bytes)
    return "local_disk", None, None
