import QRCode from 'qrcode';

/**
 * Resolves the backend API URL.
 * - Uses VITE_API_URL when built for Hostinger or custom backend deployment.
 * - Automatically falls back to http://<current-host>:8000 during local dev/LAN testing.
 */
export function getApiBaseUrl() {
  const configured = (import.meta.env.VITE_API_URL || '').trim().replace(/\/$/, '');
  if (configured) return configured;

  if (typeof window !== 'undefined') {
    const host = window.location.hostname;
    if (host === 'localhost' || host === '127.0.0.1' || /^192\.168\.|^10\./.test(host)) {
      return `http://${host}:8000`;
    }
  }
  return '';
}

/**
 * Silent non-blocking ping so cloud backends (e.g. Render free tier) wake up
 * while the participant fills out Basic Details.
 */
export function warmUpBackend() {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) return;
  fetch(`${baseUrl}/health`, { method: 'GET' }).catch(() => {});
}

/**
 * Checks whether an email address belongs to the hitam.org domain.
 */
export function isHitamEmail(email = '') {
  const trimmed = String(email).trim().toLowerCase();
  const atIdx = trimmed.lastIndexOf('@');
  if (atIdx === -1) return false;
  const domain = trimmed.slice(atIdx + 1);
  return domain === 'hitam.org' || domain.endsWith('.hitam.org');
}

/**
 * Registration fee rule:
 * - @hitam.org -> ₹300 (without lunch) or ₹400 (with lunch)
 * - All others -> ₹800
 */
export function getRegistrationFee(email = '', needsLunch = false) {
  if (!isHitamEmail(email)) return 800;
  return needsLunch ? 400 : 300;
}

/**
 * Client-side fallback QR generator if needed for display/download.
 */
export async function generateClientQrDataUrl(text) {
  return QRCode.toDataURL(text, {
    width: 320,
    margin: 2,
    color: {
      dark: '#0A130E',
      light: '#F0FAF5',
    },
  });
}

/**
 * Submits multipart registration payload (student info + event + accommodation + payment proof PDF/image)
 * to the FastAPI backend, which saves the database record, stores the uploaded proof on disk,
 * generates a scannable ticket QR, and emails the ticket to the participant.
 */
export async function submitRegistration({
  fullName,
  college,
  email,
  phone,
  eventId,
  teamName = '',
  needsAccommodation = false,
  needsLunch = false,
  transactionId,
  paymentProofFile,
}) {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) {
    throw new Error(
      'Registration backend URL (VITE_API_URL) is not configured for this deployed site yet.'
    );
  }

  const formData = new FormData();
  formData.append('full_name', fullName.trim());
  formData.append('college', college.trim());
  formData.append('email', email.trim().toLowerCase());
  formData.append('phone', phone.trim());
  formData.append('event_id', eventId);
  if (teamName && teamName.trim()) {
    formData.append('team_name', teamName.trim());
  }
  formData.append('needs_accommodation', needsAccommodation ? 'true' : 'false');
  formData.append('needs_lunch', needsLunch ? 'true' : 'false');
  formData.append('transaction_id', transactionId.trim().toUpperCase());
  formData.append('payment_proof', paymentProofFile);

  const sendRequest = () =>
    fetch(`${baseUrl}/api/register`, {
      method: 'POST',
      body: formData,
    });

  let response = await sendRequest();
  // Retry once automatically if Render free instance is mid-boot (502/503)
  if (response.status === 502 || response.status === 503) {
    await new Promise((resolve) => setTimeout(resolve, 3500));
    response = await sendRequest();
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.detail || 'Registration submission failed. Please try again.');
  }

  return data;
}
