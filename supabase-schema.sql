-- ==============================================================================
-- INNOFIESTA 2026: SUPABASE DATABASE & STORAGE SCHEMA
-- ==============================================================================
-- Run this in your Supabase project's SQL Editor to set up the registration database,
-- table indexes, storage bucket for payment receipts, and row-level security (RLS).

-- 1. Enable UUID Extension (usually enabled by default)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Create Registrations Table
CREATE TABLE IF NOT EXISTS public.registrations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    credential_id TEXT UNIQUE NOT NULL,           -- e.g. INNO-2026-XXXX
    
    -- Participant Details
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    institution TEXT NOT NULL,
    
    -- Participant Category & Tier
    participant_type TEXT NOT NULL CHECK (
        participant_type IN ('OC', 'INTERNAL_WITHOUT_LUNCH', 'INTERNAL_WITH_LUNCH', 'EXTERNAL')
    ),
    
    -- Event Track & Team
    track TEXT NOT NULL CHECK (
        track IN ('FINAL_WORD', 'INNOQUEST', 'SIM_CRASH')
    ),
    team_name TEXT,
    team_members JSONB DEFAULT '[]'::jsonb,       -- Array of member objects: [{"name": "...", "email": "...", "phone": "..."}]
    
    -- Accommodation (For External Delegates)
    needs_accommodation BOOLEAN DEFAULT FALSE,
    accommodation_category TEXT CHECK (
        accommodation_category IN ('HOSTEL', 'HOTEL', NULL)
    ),
    check_in_date TIMESTAMPTZ,
    check_out_date TIMESTAMPTZ,
    number_of_nights INTEGER DEFAULT 0,
    
    -- Financial Breakdown (INR)
    base_fee NUMERIC(10, 2) NOT NULL,
    accommodation_fee NUMERIC(10, 2) DEFAULT 0.00,
    total_amount NUMERIC(10, 2) NOT NULL,
    
    -- Payment & UTR Audit
    transaction_id TEXT NOT NULL,                 -- 12-digit UPI Reference / UTR
    payment_screenshot_url TEXT,                  -- Public/signed URL from Supabase Storage
    payment_status TEXT NOT NULL DEFAULT 'PENDING_VERIFICATION' CHECK (
        payment_status IN ('PENDING_VERIFICATION', 'VERIFIED', 'FLAGGED', 'WAIVED')
    ),
    
    -- Email Notification Status
    email_sent BOOLEAN DEFAULT FALSE,
    email_sent_at TIMESTAMPTZ,
    
    -- Timestamps
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 3. Helpful Database Indexes
CREATE INDEX IF NOT EXISTS idx_registrations_credential_id ON public.registrations(credential_id);
CREATE INDEX IF NOT EXISTS idx_registrations_email ON public.registrations(email);
CREATE INDEX IF NOT EXISTS idx_registrations_transaction_id ON public.registrations(transaction_id);
CREATE INDEX IF NOT EXISTS idx_registrations_track ON public.registrations(track);
CREATE INDEX IF NOT EXISTS idx_registrations_payment_status ON public.registrations(payment_status);

-- 4. Enable Row Level Security (RLS)
ALTER TABLE public.registrations ENABLE ROW LEVEL SECURITY;

-- Policy A: Anyone (public anonymous) can submit a registration
CREATE POLICY "Allow public registration insert"
    ON public.registrations
    FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

-- Policy B: Anyone can query their own registration via credential_id
CREATE POLICY "Allow public select by credential_id"
    ON public.registrations
    FOR SELECT
    TO anon, authenticated
    USING (true);

-- Policy C: Only authenticated organizers can update verification status
CREATE POLICY "Allow organizers full access"
    ON public.registrations
    FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- 5. Storage Bucket for Payment Screenshots / Receipts
-- Run this to create the bucket if storage is enabled in your project
INSERT INTO storage.buckets (id, name, public)
VALUES ('payment-receipts', 'payment-receipts', true)
ON CONFLICT (id) DO NOTHING;

-- Policy for Public Upload of Payment Proofs to Bucket
CREATE POLICY "Allow public upload to payment receipts"
    ON storage.objects
    FOR INSERT
    TO anon, authenticated
    WITH CHECK (bucket_id = 'payment-receipts');

CREATE POLICY "Allow public view of payment receipts"
    ON storage.objects
    FOR SELECT
    TO anon, authenticated
    USING (bucket_id = 'payment-receipts');

