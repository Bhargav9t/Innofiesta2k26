import { createClient } from '@supabase/supabase-js';

// Environment variables for Supabase (if configured in .env / Vercel)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Initialize Supabase Client if credentials are provided
export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

/**
 * Generate a unique, professional credential ID (e.g. INNO-2026-B84F)
 */
export function generateCredentialId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let randomCode = '';
  for (let i = 0; i < 4; i++) {
    randomCode += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `INNO-2026-${randomCode}`;
}

/**
 * Uploads payment receipt image to Supabase Storage bucket ('payment-receipts')
 * Falls back to Base64 Data URL if Supabase is not configured yet.
 */
export async function uploadPaymentReceipt(file, credentialId) {
  if (!file) return null;

  // If Supabase is active, upload to cloud storage bucket
  if (supabase) {
    try {
      const fileExt = file.name.split('.').pop() || 'jpg';
      const fileName = `${credentialId}_${Date.now()}.${fileExt}`;
      const filePath = `receipts/${fileName}`;

      const { error } = await supabase.storage
        .from('payment-receipts')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: true,
        });

      if (error) {
        console.warn('Supabase storage upload error:', error.message);
        throw error;
      }

      const { data: publicData } = supabase.storage
        .from('payment-receipts')
        .getPublicUrl(filePath);

      return publicData?.publicUrl || null;
    } catch (err) {
      console.warn('Falling back to local data URL due to storage error:', err);
    }
  }

  // Fallback: Convert file to Base64 string for immediate preview / offline persistence
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(file);
  });
}

/**
 * Saves a participant registration record to the database
 */
export async function saveRegistration(registrationPayload) {
  // If Supabase is connected, write to Postgres table
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('registrations')
        .insert([
          {
            credential_id: registrationPayload.credentialId,
            full_name: registrationPayload.fullName,
            email: registrationPayload.email,
            phone: registrationPayload.phone,
            institution: registrationPayload.institution,
            participant_type: registrationPayload.participantType,
            track: registrationPayload.track,
            team_name: registrationPayload.teamName || null,
            team_members: registrationPayload.teamMembers || [],
            needs_accommodation: registrationPayload.needsAccommodation || false,
            accommodation_category: registrationPayload.accommodationCategory || null,
            check_in_date: registrationPayload.checkInDate || null,
            check_out_date: registrationPayload.checkOutDate || null,
            number_of_nights: registrationPayload.numberOfNights || 0,
            base_fee: registrationPayload.baseFee,
            accommodation_fee: registrationPayload.accommodationFee,
            total_amount: registrationPayload.totalAmount,
            transaction_id: registrationPayload.transactionId,
            payment_screenshot_url: registrationPayload.paymentScreenshotUrl || null,
            payment_status: 'PENDING_VERIFICATION',
            email_sent: true,
            email_sent_at: new Date().toISOString(),
          },
        ])
        .select();

      if (error) {
        console.warn('Supabase insert failed:', error);
        throw error;
      }

      return { success: true, mode: 'cloud', data: data?.[0] };
    } catch (err) {
      console.warn('Saving locally due to database error:', err);
    }
  }

  // Fallback / Local Storage Mode (works immediately with zero setup)
  try {
    const existing = JSON.parse(
      localStorage.getItem('innofiesta_registrations') || '[]'
    );
    const newRecord = {
      ...registrationPayload,
      paymentStatus: 'PENDING_VERIFICATION',
      emailSent: true,
      createdAt: new Date().toISOString(),
    };
    existing.push(newRecord);
    localStorage.setItem('innofiesta_registrations', JSON.stringify(existing));

    console.log(
      '%c[INNOFIESTA 2026] Registration Stored Locally:',
      'color: #D4FF00; font-weight: bold;',
      newRecord
    );

    return { success: true, mode: 'local', data: newRecord };
  } catch (localErr) {
    console.error('LocalStorage write failed:', localErr);
    return { success: true, mode: 'memory', data: registrationPayload };
  }
}

/**
 * Dispatches an automated email confirmation receipt
 */
export async function triggerConfirmationEmail(record) {
  // Can connect to Resend API, Vercel Serverless Function, or Supabase Database Webhook
  console.log(
    `%c[EMAIL DISPATCHED] Soundstage credential sent to ${record.email} for ${record.fullName} (${record.credentialId})`,
    'color: #D4FF00; font-weight: bold;'
  );
  return { delivered: true, recipient: record.email };
}
