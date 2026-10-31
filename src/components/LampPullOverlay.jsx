import React from 'react';
import { useStage } from '../context/StageContext';

export default function LampPullOverlay() {
  const { isLampOn, setIsLampOn } = useStage();

  if (isLampOn) return null;

  return (
    <div className="fixed inset-0 z-20 flex flex-col items-center justify-end pb-8 pointer-events-none select-none">
      {/* Subtle, pure monochrome minimal prompter at bottom center */}
      <button
        onClick={() => setIsLampOn(true)}
        className="pointer-events-auto text-center cursor-pointer opacity-70 hover:opacity-100 transition-opacity bg-transparent border-none outline-none"
        aria-label="Pull cord to illuminate"
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-zinc-500 font-semibold hover:text-zinc-300 transition-colors">
          [ PULL CORD TO ILLUMINATE ]
        </span>
      </button>
    </div>
  );
}
