import React from 'react';
import { Download, Smartphone } from 'lucide-react';

export default function CollegeUpiQr({
  amount = 800,
}) {
  return (
    <div className="clay-card !p-5 sm:!p-6 w-full flex flex-col items-center text-center border border-[#9EB3A8]/20">
      <h4 className="font-serif font-black text-lg sm:text-xl text-[#F0FAF5]">
        Scan &amp; Pay Exact Registration Fee
      </h4>
      <p className="text-xs text-[#9EB3A8] max-w-sm mt-1 mb-4 font-sans">
        Scan using Google Pay, PhonePe, Paytm, Amazon Pay, BHIM, or any UPI app.
      </p>

      {/* Prominent Payable Amount */}
      <div className="clay-inset px-6 py-2.5 mb-5 flex items-baseline gap-2.5 bg-[#0A130E]/80 border border-[#009865]/40">
        <span className="font-mono text-xs uppercase tracking-widest text-[#9EB3A8]">
          Payable Amount:
        </span>
        <span className="font-mono font-black text-2xl sm:text-3xl text-[#22B380]">
          ₹{amount}
        </span>
      </div>

      {/* Official South Indian Bank Payment QR Image */}
      <div className="relative p-2.5 rounded-2xl bg-[#F0FAF5] border-2 border-[#0A130E] max-w-[300px] w-full shadow-[4px_4px_0px_#0A130E]">
        <img
          src="/images/payment-qr.jpg"
          alt="Official HITAM South Indian Bank UPI Payment QR Code"
          className="w-full h-auto rounded-xl object-contain"
        />
      </div>

      {/* Helper Actions: Download QR for Mobile Single-Device Scan */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3 w-full">
        <a
          href="/images/payment-qr.jpg"
          download="HITAM-Innofiesta-2026-Payment-QR.jpg"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl clay-inset text-xs font-mono text-[#F0FAF5] hover:border-[#009865] transition-all bg-[#0A130E]/70 border border-[#9EB3A8]/25"
        >
          <Download className="w-3.5 h-3.5 text-[#009865]" />
          <span>Save Payment QR Image</span>
        </a>
      </div>

      <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] font-mono text-[#9EB3A8]">
        <Smartphone className="w-3.5 h-3.5 text-[#009865]" />
        <span>On mobile? Save the QR and scan from gallery in your UPI app.</span>
      </div>
    </div>
  );
}
