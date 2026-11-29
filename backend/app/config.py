from pathlib import Path
from typing import List
from pydantic import computed_field
from pydantic_settings import BaseSettings, SettingsConfigDict


BASE_DIR = Path(__file__).resolve().parent.parent


class Settings(BaseSettings):
    # Support both DATABASE_URL and NEON_DATABASE_URL (matching IUCEEEWB pattern)
    database_url: str = ""
    neon_database_url: str = ""

    # Optional Supabase Storage configuration
    supabase_url: str = ""
    supabase_key: str = ""
    supabase_bucket: str = "payment-receipts"

    upload_dir: str = "./uploads"
    max_upload_mb: int = 5

    # Hostinger SMTP (works with existing domain mail without changing DNS records)
    smtp_host: str = "smtp.hostinger.com"
    smtp_port: int = 465
    smtp_username: str = "ewb@hitam.org"
    smtp_password: str = ""
    smtp_sender_email: str = "ewb@hitam.org"
    from_email: str = ""

    resend_api_key: str = ""
    brevo_api_key: str = ""
    admin_key: str = "innofiesta2026_admin_secret"
    frontend_url: str = "http://localhost:5173,http://127.0.0.1:5173,*"
    public_app_url: str = ""
    render_external_url: str = ""

    # Group invite links (kept empty until organizer adds them)
    group_link: str = ""
    accommodation_group_link: str = "https://chat.whatsapp.com/Fpwh4eKjxB7AojO8I2sqvy"

    @computed_field
    @property
    def resolved_database_url(self) -> str:
        raw = (self.neon_database_url or self.database_url or "").strip()
        if not raw:
            db_path = (BASE_DIR / "innofiesta.db").resolve()
            return f"sqlite:///{db_path.as_posix()}"
        if raw.startswith("postgres://"):
            return raw.replace("postgres://", "postgresql://", 1)
        return raw

    @computed_field
    @property
    def is_postgres(self) -> bool:
        return self.resolved_database_url.startswith("postgresql")

    @computed_field
    @property
    def has_supabase_storage(self) -> bool:
        return bool(self.supabase_url.strip() and self.supabase_key.strip())

    @computed_field
    @property
    def resolved_sender_email(self) -> str:
        return (self.from_email or self.smtp_sender_email or self.smtp_username or "ewb@hitam.org").strip()

    @computed_field
    @property
    def resolved_upload_dir(self) -> Path:
        p = Path(self.upload_dir)
        if not p.is_absolute():
            p = (BASE_DIR / p).resolve()
        p.mkdir(parents=True, exist_ok=True)
        return p

    @computed_field
    @property
    def resolved_outbox_dir(self) -> Path:
        p = (BASE_DIR / "outbox").resolve()
        p.mkdir(parents=True, exist_ok=True)
        return p

    @computed_field
    @property
    def allowed_origins(self) -> List[str]:
        return [o.strip().rstrip("/") for o in self.frontend_url.split(",") if o.strip()]

    @computed_field
    @property
    def qr_verify_base_url(self) -> str:
        """Public HTTPS URL encoded into ticket QR codes for instant gate scanning."""
        if self.public_app_url.strip():
            return self.public_app_url.strip().rstrip("/")
        for origin in self.allowed_origins:
            if origin.startswith("https://"):
                return origin
        if self.render_external_url.strip():
            return self.render_external_url.strip().rstrip("/")
        return ""

    model_config = SettingsConfigDict(
        env_file=str(BASE_DIR / ".env"),
        extra="ignore",
    )


settings = Settings()
