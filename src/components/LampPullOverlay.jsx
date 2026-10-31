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
        <div className="inline-flex flex-col items-center gap-1.5 px-5 py-2.5 rounded-sm bg-black/80 backdrop-blur-sm border border-zinc-800/80 group-hover:border-zinc-500 transition-all duration-300">
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-500 group-hover:text-zinc-400 font-semibold transition-colors">
            // INNOFIESTA 2026 //
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-zinc-300 group-hover:text-white font-medium transition-colors">
            [ PULL CORD TO ILLUMINATE ]
          </span>
        </div>
      </button>
    </div>
  );
}
