import React from 'react';
import { useStage } from '../context/StageContext';

export default function LampPullOverlay() {
  const { isLampOn, setIsLampOn } = useStage();

  if (isLampOn) return null;

  return (
    <div className="fixed inset-0 z-20 flex flex-col items-center justify-end pb-12 pointer-events-none select-none">
      {/* Clean Monochrome Noir Prompter */}
      <button
        onClick={() => setIsLampOn(true)}
        className="pointer-events-auto text-center cursor-pointer group transition-all duration-300"
        aria-label="Pull cord to illuminate stage"
      >
        <div className="inline-flex flex-col items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#12231A] border border-[#9EB3A8]/25 group-hover:border-[#009865] shadow-[3px_3px_0px_#0A130E] group-hover:shadow-[0_0_20px_rgba(0,152,101,0.4)] transition-all duration-300">
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#009865] font-semibold transition-colors">
            // INNOFIESTA 2026 //
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#F0FAF5] group-hover:text-[#F0FAF5] font-medium transition-colors">
            [ ENTER SITE / ILLUMINATE ]
          </span>
        </div>
      </button>
    </div>
  );
}
