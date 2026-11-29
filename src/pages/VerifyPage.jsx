import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate, Link } from 'react-router-dom';
import {
  CheckCircle2,
  XCircle,
  ShieldCheck,
  Search,
  ArrowLeft,
  Lock,
  UserCheck,
  AlertTriangle,
} from 'lucide-react';
import { getApiBaseUrl } from '../services/registrationService';

export default function VerifyPage() {
  const { credentialId: paramId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [lookupInput, setLookupInput] = useState(paramId || '');
  const [loading, setLoading] = useState(Boolean(paramId));
  const [ticket, setTicket] = useState(null);
  const [error, setError] = useState('');

  // Volunteer / Organizer Gate Check-In Controls
  const [adminKey, setAdminKey] = useState(() => sessionStorage.getItem('inno_admin_key') || '');
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [actionMsg, setActionMsg] = useState('');

  const sig = searchParams.get('sig') || '';

  useEffect(() => {
    if (!paramId) return undefined;
    let active = true;
    const cleanId = paramId.trim().toUpperCase();
    const baseUrl = getApiBaseUrl();

    if (!baseUrl) {
      Promise.resolve().then(() => {
        if (!active) return;
        setError('Backend URL (VITE_API_URL) is not configured.');
        setLoading(false);
      });
      return () => {
        active = false;
      };
    }

    const qs = sig ? `?sig=${encodeURIComponent(sig)}` : '';
    fetch(`${baseUrl}/api/verify/${encodeURIComponent(cleanId)}${qs}`)
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!active) return;
        if (!res.ok) {
          setTicket(null);
          setError(data.detail || 'Ticket ID not found in registration records.');
        } else {
          setError('');
          setTicket(data);
        }
      })
      .catch(() => {
        if (!active) return;
        setTicket(null);
        setError('Could not connect to verification server. Please retry.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [paramId, sig]);

  const handleManualLookup = (e) => {
    e.preventDefault();
    const cleaned = lookupInput.trim().toUpperCase();
    if (!cleaned) return;
    setLoading(true);
    setError('');
    setActionMsg('');
    navigate(`/verify/${encodeURIComponent(cleaned)}`);
  };

  const handleOrganizerUpdate = async ({ paymentStatus, checkedIn }) => {
    if (!adminKey.trim() || !ticket) {
      setActionMsg('Please enter the Organizer Admin Key first.');
      return;
    }
    sessionStorage.setItem('inno_admin_key', adminKey.trim());
    const baseUrl = getApiBaseUrl();
    setUpdatingStatus(true);
    setActionMsg('');

    try {
      const params = new URLSearchParams();
      if (paymentStatus) params.set('payment_status', paymentStatus);
      if (typeof checkedIn === 'boolean') params.set('checked_in', String(checkedIn));

      const res = await fetch(
        `${baseUrl}/api/admin/registrations/${encodeURIComponent(ticket.credential_id)}/verify?${params.toString()}`,
        {
          method: 'PATCH',
          headers: { 'X-Admin-Key': adminKey.trim() },
        }
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setActionMsg(data.detail || 'Unauthorized or update failed.');
      } else {
        setTicket((prev) => ({
          ...prev,
          payment_status: data.payment_status,
          checked_in: data.checked_in,
        }));
        setActionMsg('Updated live database status!');
      }
    } catch {
      setActionMsg('Network error updating ticket status.');
    } finally {
      setUpdatingStatus(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A130E] text-[#9EB3A8] font-sans px-4 py-8 sm:py-12">
      <div className="max-w-xl mx-auto space-y-6">
        {/* Top Back Header */}
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl clay-inset text-xs font-mono text-[#F0FAF5] hover:text-[#22B380]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#009865] font-bold">
            Gate QR Verification
          </span>
        </div>

        {/* Manual Ticket Lookup Bar */}
        <form onSubmit={handleManualLookup} className="clay-card !p-5 border border-[#9EB3A8]/20 space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#009865] font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>Verify INNOFIESTA 2026 Ticket</span>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={lookupInput}
              onChange={(e) => setLookupInput(e.target.value)}
              placeholder="Enter Ticket ID (e.g. INNO-2026-A8F2)"
              className="flex-1 px-4 py-2.5 rounded-xl clay-inset text-sm font-mono uppercase text-[#F0FAF5] placeholder-[#9EB3A8]/40 focus:outline-none focus:border-[#009865]"
            />
            <button
              type="submit"
              className="craft-button !py-2.5 !px-5 text-xs uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>Check</span>
            </button>
          </div>
        </form>

        {/* Loading State */}
        {loading && (
          <div className="clay-card !p-10 text-center font-mono text-xs text-[#9EB3A8]">
            Checking live registration database...
          </div>
        )}

        {/* Invalid / Not Found State */}
        {!loading && error && (
          <div className="clay-card !p-8 border-2 border-red-500/60 text-center space-y-3">
            <XCircle className="w-14 h-14 text-red-400 mx-auto" />
            <h2 className="font-serif font-black text-2xl text-[#F0FAF5]">
              Invalid or Unverified Ticket
            </h2>
            <p className="text-xs font-mono text-red-300">{error}</p>
          </div>
        )}

        {/* Valid Ticket Card */}
        {!loading && ticket && (
          <div className="clay-card !p-6 sm:!p-8 border-2 border-[#009865] space-y-5">
            <div className="text-center space-y-2 border-b border-[#9EB3A8]/20 pb-5">
              <CheckCircle2 className="w-14 h-14 text-[#4CAF3B] mx-auto" />
              <div className="font-mono text-xs uppercase tracking-widest text-[#4CAF3B] font-bold">
                {ticket.signature_valid === true
                  ? 'Cryptographically Signed • Valid Registration'
                  : 'Verified in Registration Database'}
              </div>
              <h1 className="font-serif font-black text-2xl sm:text-3xl text-[#F0FAF5]">
                {ticket.full_name}
              </h1>
              <div className="inline-block px-3.5 py-1 rounded-full bg-[#0A130E] border border-[#009865]/50 font-mono text-sm font-bold text-[#22B380]">
                {ticket.credential_id}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs font-mono">
              <div className="clay-inset p-3 rounded-xl">
                <span className="text-[10px] text-[#9EB3A8] block uppercase">Event Track</span>
                <strong className="text-[#F0FAF5] text-sm">{ticket.event_name}</strong>
              </div>
              <div className="clay-inset p-3 rounded-xl">
                <span className="text-[10px] text-[#9EB3A8] block uppercase">Venue</span>
                <strong className="text-[#22B380] text-sm">{ticket.venue}</strong>
              </div>
              <div className="clay-inset p-3 rounded-xl col-span-2">
                <span className="text-[10px] text-[#9EB3A8] block uppercase">College</span>
                <strong className="text-[#F0FAF5]">{ticket.college}</strong>
              </div>
              <div className="clay-inset p-3 rounded-xl">
                <span className="text-[10px] text-[#9EB3A8] block uppercase">Fee Recorded</span>
                <strong className="text-[#F0FAF5]">₹{ticket.fee_amount}</strong>
              </div>
              <div className="clay-inset p-3 rounded-xl">
                <span className="text-[10px] text-[#9EB3A8] block uppercase">Accommodation</span>
                <strong className="text-[#F0FAF5]">{ticket.needs_accommodation ? 'Yes' : 'No'}</strong>
              </div>
              <div className="clay-inset p-3 rounded-xl">
                <span className="text-[10px] text-[#9EB3A8] block uppercase">Payment Audit</span>
                <strong className={ticket.payment_status === 'VERIFIED' ? 'text-[#4CAF3B]' : 'text-amber-300'}>
                  {ticket.payment_status}
                </strong>
              </div>
              <div className="clay-inset p-3 rounded-xl">
                <span className="text-[10px] text-[#9EB3A8] block uppercase">Gate Entry</span>
                <strong className={ticket.checked_in ? 'text-amber-300' : 'text-[#4CAF3B]'}>
                  {ticket.checked_in ? 'ALREADY CHECKED IN' : 'READY FOR ENTRY'}
                </strong>
              </div>
            </div>

            {ticket.checked_in && (
              <div className="p-3 rounded-xl bg-amber-950/50 border border-amber-400/50 text-xs font-mono text-amber-200 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>Notice: This ticket was already marked as checked in.</span>
              </div>
            )}

            {/* Organizer / Volunteer Gate Actions */}
            <div className="pt-2 border-t border-[#9EB3A8]/20">
              <button
                type="button"
                onClick={() => setShowAdminPanel((s) => !s)}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#9EB3A8] hover:text-[#F0FAF5] cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5 text-[#009865]" />
                <span>{showAdminPanel ? 'Hide Organizer Gate Controls' : 'Organizer Gate Check-In Controls'}</span>
              </button>

              {showAdminPanel && (
                <div className="mt-4 p-4 rounded-xl bg-[#0A130E]/80 border border-[#9EB3A8]/20 space-y-3">
                  <input
                    type="password"
                    value={adminKey}
                    onChange={(e) => setAdminKey(e.target.value)}
                    placeholder="Enter ADMIN_KEY"
                    className="w-full px-3.5 py-2 rounded-lg clay-inset text-xs font-mono text-[#F0FAF5] placeholder-[#9EB3A8]/40"
                  />

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={updatingStatus}
                      onClick={() => handleOrganizerUpdate({ paymentStatus: 'VERIFIED', checkedIn: true })}
                      className="craft-button !py-2 !px-4 text-xs uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <UserCheck className="w-3.5 h-3.5" />
                      <span>Verify Payment &amp; Check In</span>
                    </button>

                    {!ticket.checked_in && (
                      <button
                        type="button"
                        disabled={updatingStatus}
                        onClick={() => handleOrganizerUpdate({ checkedIn: true })}
                        className="px-4 py-2 rounded-lg border border-[#009865]/60 text-xs font-mono text-[#F0FAF5] hover:bg-[#009865]/20 cursor-pointer disabled:opacity-50"
                      >
                        Mark Checked In Only
                      </button>
                    )}
                  </div>

                  {actionMsg && (
                    <div className="text-[11px] font-mono text-[#22B380]">{actionMsg}</div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
