import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, Lightbulb } from 'lucide-react';
import { useStage } from '../context/StageContext';

export default function LampPullOverlay() {
  const { isLampOn, setIsLampOn, setIsCameraSettled } = useStage();

  if (isLampOn) return null;

  const handleQuickEnter = () => {
    setIsLampOn(true);
    setIsCameraSettled(true);
  };

  return (
    <div className="fixed inset-0 z-30 flex flex-col items-center justify-between p-6 pointer-events-none select-none">
      {/* Soundstage Header Banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="pointer-events-auto mt-6 text-center"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#121316]/90 border border-[#C2410C]/40 text-[#D97706] text-xs font-mono tracking-widest uppercase mb-3 shadow-[3px_3px_0px_#0D0E11]">
          <span className="w-2 h-2 rounded-full bg-[#EA580C] animate-ping" />
          Soundstage Void • Set 2026
        </div>
        <h1 className="text-3xl md:text-5xl font-serif font-black tracking-tight text-[#F4F1EA] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
          INNOFIESTA <span className="text-[#EA580C]">2026</span>
        </h1>
        <p className="mt-2 text-xs md:text-sm text-[#A1A1AA] max-w-md mx-auto font-sans">
          Coraline Stop-Motion × Sustainability Diorama Experience
        </p>
      </motion.div>

      {/* Transparent middle allowing pointer events to reach the 3D Canvas & beaded cord */}
      <div className="w-full flex-1 pointer-events-none" />

      {/* Footer Controls & Desktop Quick Enter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="pointer-events-auto mb-4 flex flex-wrap items-center justify-center gap-3 text-xs"
      >
        <button
          onClick={handleQuickEnter}
          className="craft-button-secondary text-xs py-2 px-4 flex items-center gap-2 text-[#F4F1EA] shadow-[3px_3px_0px_#0D0E11]"
          aria-label="Skip Intro and Turn On Lamp"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
          <span>Skip Intro / Turn On Lamp</span>
        </button>

        <div className="px-3 py-1.5 rounded bg-[#121316]/80 border border-[#27272A] text-[#A1A1AA] font-mono text-[11px] flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-[#48A842]" />
          3D Model: <span className="text-[#F4F1EA]">Base Basic GLB loaded</span>
        </div>
      </motion.div>

      {/* Dedicated Mobile & Accessibility Quick-Enter Button (Fixed in bottom-right corner) */}
      <div className="fixed bottom-5 right-5 z-50 pointer-events-auto sm:hidden">
        <button
          onClick={handleQuickEnter}
          className="craft-button !py-2.5 !px-4 text-xs font-mono uppercase tracking-wider flex items-center gap-2 !shadow-[4px_4px_0px_#0D0E11] !bg-[#C2410C] text-[#F4F1EA] active:translate-x-[1px] active:translate-y-[1px]"
          aria-label="Skip Intro and Turn On Lamp"
        >
          <Lightbulb className="w-3.5 h-3.5 text-[#EA580C] fill-[#EA580C]" />
          <span>Skip Intro / Turn On Lamp</span>
        </button>
      </div>
    </div>
  );
}
