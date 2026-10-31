import React from 'react';
import { useStage } from '../context/StageContext';

export default function LampPullOverlay() {
  const { isLampOn, setIsLampOn } = useStage();

  if (isLampOn) return null;

  return (
    <div className="fixed inset-0 z-20 flex flex-col items-center justify-end pb-10 pointer-events-none select-none">
      {/* Spider-Verse Stylized Comic Soundstage Prompter */}
      <button
        onClick={() => setIsLampOn(true)}
        className="pointer-events-auto text-center cursor-pointer group transition-all duration-200"
        aria-label="Pull cord to illuminate soundstage"
      >
        <div className="inline-flex flex-col items-center gap-1 px-4 py-2 rounded bg-black/90 border border-zinc-700 shadow-[3px_3px_0px_#00FFFF,-2px_-2px_0px_#FF0055] group-hover:border-zinc-300 transition-all">
          <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-500 font-bold">
            // SOUNDSTAGE 01 • SPIDER-VERSE //
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-200 font-black drop-shadow-[1px_0px_0px_#00FFFF] group-hover:text-white">
            [ PULL CORD TO IGNITE ]
          </span>
        </div>
      </button>
    </div>
  );
}
