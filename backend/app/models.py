from datetime import datetime, timezone
from sqlalchemy import Boolean, Column, DateTime, Integer, LargeBinary, String
from app.database import Base


class Registration(Base):
    __tablename__ = "registrations"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    credential_id = Column(String(32), unique=True, index=True, nullable=False)

    # Participant Basic Details
    full_name = Column(String(200), nullable=False)
    college = Column(String(255), nullable=False)
    email = Column(String(200), index=True, nullable=False)
    phone = Column(String(40), nullable=False)

    # Event & Optional Team
    event_id = Column(String(40), index=True, nullable=False)
    event_name = Column(String(100), nullable=False)
    venue = Column(String(80), nullable=False)
    team_name = Column(String(150), nullable=True)

    # Fee Calculation Rule (@hitam.org -> 300, else 800)
    is_hitam = Column(Boolean, default=False, nullable=False)
    fee_amount = Column(Integer, nullable=False)

    # Accommodation & Group Link
    needs_accommodation = Column(Boolean, default=False, nullable=False)
    group_link_sent = Column(String(500), default="", nullable=False)

    # Payment Proof (stored in Supabase Storage, Postgres BYTEA, or local disk)
    transaction_id = Column(String(120), index=True, nullable=False)
    payment_proof_filename = Column(String(255), nullable=False)
    payment_proof_original_name = Column(String(255), nullable=False)
    payment_proof_mime = Column(String(100), nullable=False)
    payment_proof_size_bytes = Column(Integer, default=0, nullable=False)
    payment_proof_url = Column(String(500), nullable=True)
    payment_proof_data = Column(LargeBinary, nullable=True)
    payment_status = Column(String(40), default="PENDING_VERIFICATION", nullable=False)

    # Email & Gate Verification
    email_sent = Column(Boolean, default=False, nullable=False)
    email_error = Column(String(500), nullable=True)
    checked_in = Column(Boolean, default=False, nullable=False)
    created_at = Column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False,
    )
