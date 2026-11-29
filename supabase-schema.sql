-- ==============================================================================
-- INNOFIESTA 2026: POSTGRES & SUPABASE STORAGE SETUP (OPTIONAL REFERENCE)
-- ==============================================================================
-- Note: The FastAPI backend auto-creates the `registrations` table automatically
-- on startup via SQLAlchemy (`Base.metadata.create_all`), whether you use Neon
-- Postgres or Supabase Postgres.
--
-- If you ALSO want Supabase Storage for uploaded PDF/image proofs (1 GB free),
-- run the Storage Bucket commands below in your Supabase SQL Editor:

INSERT INTO storage.buckets (id, name, public)
VALUES ('payment-receipts', 'payment-receipts', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Allow upload to payment receipts"
    ON storage.objects
    FOR INSERT
    TO anon, authenticated, service_role
    WITH CHECK (bucket_id = 'payment-receipts');

CREATE POLICY "Allow read of payment receipts"
    ON storage.objects
    FOR SELECT
    TO anon, authenticated, service_role
    USING (bucket_id = 'payment-receipts');
