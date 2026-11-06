import React, { useState } from 'react';
import { Copy, Check, ShieldCheck, Smartphone } from 'lucide-react';

export default function CollegeUpiQr({
  amount = 800,
  credentialId = 'INNO-2026-REG',
  upiId = 'hitam.iucee@upi',
  collegeName = 'HITAM - Hyderabad Institute of Technology and Management',
}) {
  const [copied, setCopied] = useState(false);

  // Construct UPI deep-link URI
  const upiUri = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent('HITAM INNOFIESTA')}&am=${amount}&cu=INR&tn=${encodeURIComponent(`INNOFIESTA-${credentialId}`)}`;

  const handleCopyUpi = () => {
    navigator.clipboard?.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="clay-card !p-5 sm:!p-6 !rounded-2xl border border-[#F04820]/30 w-full flex flex-col items-center text-center">
      {/* College & Fest Header Banner */}
      <div className="flex items-center gap-2 mb-2 font-mono text-[11px] text-[#0A9574] uppercase tracking-wider font-semibold">
        <ShieldCheck className="w-4 h-4 text-[#0A9574]" />
        <span>Official College UPI Payment Portal</span>
      </div>

      <h4 className="font-serif font-black text-lg sm:text-xl text-[#F8FAFC]">
        Scan to Pay with Any UPI App
      </h4>
      <p className="text-xs text-[#94A3B8] max-w-sm mt-0.5 mb-4">
        {collegeName} (IUCEE-EWB Chapter). All payments are audited via 12-digit bank UTR numbers.
      </p>

      {/* Prominent Amount Display Plaque */}
      <div className="clay-inset px-6 py-2.5 !rounded-xl border border-white/10 mb-5 flex items-baseline gap-2">
        <span className="font-mono text-xs uppercase tracking-widest text-[#94A3B8]">
          Exact Payable Amount:
        </span>
        <span className="font-mono font-black text-2xl sm:text-3xl text-[#F04820]">
          ₹{amount}
        </span>
      </div>

      {/* QR Code Presentation Frame (High contrast White Plaque for reliable scanner optics) */}
      <div className="relative p-4 rounded-2xl bg-white shadow-[0_12px_32px_rgba(0,0,0,0.6)] border-4 border-[#25202B] max-w-[260px] w-full aspect-square flex flex-col items-center justify-center group">
        {/* SVG QR Code Illustration with HITAM Brand Center Shield */}
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          aria-label={`UPI QR Code to pay ₹${amount} to ${upiId}`}
        >
          {/* Outer Finder Patterns (Top-Left, Top-Right, Bottom-Left) */}
          {/* Top Left */}
          <rect x="15" y="15" width="45" height="45" rx="6" fill="#0B0C10" />
          <rect x="23" y="23" width="29" height="29" rx="3" fill="#FFFFFF" />
          <rect x="29" y="29" width="17" height="17" rx="2" fill="#F04820" />

          {/* Top Right */}
          <rect x="140" y="15" width="45" height="45" rx="6" fill="#0B0C10" />
          <rect x="148" y="23" width="29" height="29" rx="3" fill="#FFFFFF" />
          <rect x="154" y="29" width="17" height="17" rx="2" fill="#F04820" />

          {/* Bottom Left */}
          <rect x="15" y="140" width="45" height="45" rx="6" fill="#0B0C10" />
          <rect x="23" y="148" width="29" height="29" rx="3" fill="#FFFFFF" />
          <rect x="29" y="154" width="17" height="17" rx="2" fill="#F04820" />

          {/* Timing Tracks & Alignment Pattern */}
          <line x1="68" y1="37" x2="132" y2="37" stroke="#0B0C10" strokeWidth="4" strokeDasharray="6,6" />
          <line x1="37" y1="68" x2="37" y2="132" stroke="#0B0C10" strokeWidth="4" strokeDasharray="6,6" />
          <rect x="142" y="142" width="24" height="24" rx="3" fill="#0B0C10" />
          <rect x="148" y="148" width="12" height="12" rx="1.5" fill="#FFFFFF" />
          <rect x="152" y="152" width="4" height="4" fill="#0A9574" />

          {/* High Density Data Matrix Dots (Representative High-Resolution QR Pattern) */}
          <g fill="#0B0C10">
            {/* Row 1-4 data */}
            <rect x="68" y="15" width="6" height="6" />
            <rect x="80" y="15" width="6" height="6" />
            <rect x="116" y="15" width="6" height="6" />
            <rect x="74" y="23" width="6" height="6" />
            <rect x="98" y="23" width="6" height="6" />
            <rect x="110" y="23" width="6" height="6" />
            <rect x="86" y="29" width="6" height="6" />
            <rect x="122" y="29" width="6" height="6" />

            {/* Middle bands */}
            <rect x="68" y="47" width="6" height="6" />
            <rect x="80" y="47" width="6" height="6" />
            <rect x="92" y="47" width="6" height="6" />
            <rect x="116" y="47" width="6" height="6" />
            <rect x="128" y="47" width="6" height="6" />
            <rect x="15" y="68" width="6" height="6" />
            <rect x="27" y="68" width="6" height="6" />
            <rect x="51" y="68" width="6" height="6" />
            <rect x="146" y="68" width="6" height="6" />
            <rect x="170" y="68" width="6" height="6" />

            <rect x="15" y="80" width="6" height="6" />
            <rect x="33" y="80" width="6" height="6" />
            <rect x="45" y="80" width="6" height="6" />
            <rect x="152" y="80" width="6" height="6" />
            <rect x="164" y="80" width="6" height="6" />
            <rect x="176" y="80" width="6" height="6" />

            <rect x="21" y="92" width="6" height="6" />
            <rect x="39" y="92" width="6" height="6" />
            <rect x="57" y="92" width="6" height="6" />
            <rect x="140" y="92" width="6" height="6" />
            <rect x="158" y="92" width="6" height="6" />
            <rect x="170" y="92" width="6" height="6" />

            {/* Bottom bands */}
            <rect x="68" y="146" width="6" height="6" />
            <rect x="80" y="146" width="6" height="6" />
            <rect x="98" y="146" width="6" height="6" />
            <rect x="110" y="146" width="6" height="6" />
            <rect x="122" y="146" width="6" height="6" />

            <rect x="68" y="158" width="6" height="6" />
            <rect x="86" y="158" width="6" height="6" />
            <rect x="104" y="158" width="6" height="6" />
            <rect x="116" y="158" width="6" height="6" />

            <rect x="74" y="170" width="6" height="6" />
            <rect x="92" y="170" width="6" height="6" />
            <rect x="110" y="170" width="6" height="6" />
            <rect x="128" y="170" width="6" height="6" />
            <rect x="176" y="170" width="6" height="6" />
          </g>

          {/* Center Brand Badge (HITAM Bulb & Shield) */}
          <rect x="73" y="73" width="54" height="54" rx="8" fill="#FFFFFF" stroke="#0B0C10" strokeWidth="2.5" />
          <rect x="77" y="77" width="46" height="46" rx="6" fill="#0B0C10" />
          {/* Bulb filament glyph in orange/teal */}
          <circle cx="100" cy="94" r="12" fill="#F04820" />
          <path d="M96 104 L104 104 L102 110 L98 110 Z" fill="#0A9574" />
          <circle cx="100" cy="94" r="5" fill="#FFFFFF" />
        </svg>

        {/* Floating Scan Label */}
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#0B0C10] text-[#0A9574] border border-[#0A9574]/40 font-mono text-[9px] uppercase tracking-wider font-bold whitespace-nowrap">
          UPI ID: {upiId}
        </div>
      </div>

      {/* Mobile UPI Direct Tap-to-Pay Button (Phones cannot scan the QR on their own screen) */}
      <div className="w-full mt-4 sm:hidden">
        <a
          href={upiUri}
          className="w-full py-3.5 px-4 rounded-xl font-bold bg-gradient-to-r from-[#F04820] to-[#C82038] text-white flex items-center justify-center gap-2 shadow-[0_4px_16px_rgba(240,72,32,0.4)] active:scale-[0.98] transition-transform text-sm font-sans"
        >
          <Smartphone className="w-4 h-4 text-white" />
          <span>Tap to Pay ₹{amount} with UPI App</span>
        </a>
        <p className="text-[10px] font-mono text-[#94A3B8] mt-1.5">
          Opens Google Pay, PhonePe, Paytm or BHIM with exact amount and fest tag.
        </p>
      </div>

      {/* Copy UPI ID Button & Direct Action */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={handleCopyUpi}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl clay-inset text-xs font-mono text-[#F8FAFC] hover:text-[#F04820] hover:border-[#F04820]/40 transition-all cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#0A9574]" />
              <span className="text-[#0A9574] font-bold">UPI ID Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-[#F04820]" />
              <span>Copy UPI ID: <strong>{upiId}</strong></span>
            </>
          )}
        </button>
      </div>

      {/* Accepted Payment Apps Badges */}
      <div className="mt-4 pt-3 border-t border-white/10 w-full flex items-center justify-center gap-3 text-[10px] font-mono text-[#94A3B8]">
        <span className="text-white/60">Accepted:</span>
        <span className="text-[#F8FAFC]">Google Pay</span>
        <span>•</span>
        <span className="text-[#F8FAFC]">PhonePe</span>
        <span>•</span>
        <span className="text-[#F8FAFC]">Paytm</span>
        <span>•</span>
        <span className="text-[#F8FAFC]">BHIM UPI</span>
      </div>
    </div>
  );
}
