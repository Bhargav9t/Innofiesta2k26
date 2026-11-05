import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ChevronDown, Award, ShieldCheck, Calendar } from 'lucide-react';
import { useStage } from '../../context/StageContext';
import { festMeta } from '../../data/innofiestaData';

// Target Fest Date: 18 December 2026
const TARGET_DATE = new Date(festMeta.startDate).getTime();

export default function HeroOverlay() {
  const { isCameraSettled } = useStage();

  // Mechanical Flip Countdown Timer State
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date().getTime();
      const diff = Math.max(TARGET_DATE - now, 0);

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!isCameraSettled) return null;

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-between px-6 md:px-16 lg:px-24 pt-28 pb-16 max-w-7xl mx-auto pointer-events-none select-none">
      {/* Top Left: Stitched Badge & Main Headline */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="max-w-2xl pointer-events-auto"
      >
        {/* Stitched Header Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#14131B]/80 border border-dashed border-[#C82038]/60 text-[#F04820] font-mono text-xs uppercase tracking-wider mb-5 shadow-[3px_3px_0px_#0B0C10] backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-[#F04820] lamp-filament-flicker" />
          <span>{festMeta.dates} • {festMeta.organizer.name}</span>
        </div>

        {/* Headline Styled Directly from the INNOFIESTA Logo */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-black text-[#F8FAFC] tracking-tight leading-[1.08] drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)]">
          Where Ideas <br />
          <span className="bg-gradient-to-r from-[#F04820] via-[#C82038] to-[#9F1239] bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(240,72,32,0.35)]">
            Get
          </span>{' '}
          <span className="text-[#0A9574] drop-shadow-[0_0_20px_rgba(10,149,116,0.4)]">
            Real
          </span>
          <span className="relative inline-block text-[#0A9574]">
            .
            <svg
              className="absolute -bottom-2 left-0 w-full h-3 text-[#C82038]"
              viewBox="0 0 100 12"
              preserveAspectRatio="none"
            >
              <path
                d="M0,8 Q50,0 100,8"
                stroke="currentColor"
                strokeWidth="3.5"
                fill="none"
                strokeDasharray="4 3"
              />
            </svg>
          </span>
        </h1>

        <p className="mt-6 text-sm sm:text-base text-[#94A3B8] leading-relaxed max-w-xl font-sans bg-[#0B0C10]/70 p-3.5 rounded-xl backdrop-blur-sm border border-[#25202B]/60">
          The premier non-elimination engineering & communication fest by IUCEE-EWB HITAM.
          Turn UN SDG problems into prototypes in <strong className="text-[#F8FAFC]">InnoQuest</strong> (formerly Innovation Monopoly) on the AB Ground 6m×6m floor canvas, test rhetoric in <strong className="text-[#F8FAFC]">The Final Word</strong>, and engineer resilient safety state machines in <strong className="text-[#F8FAFC]">SIM-CRASH</strong>.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#register"
            className="craft-button !py-3.5 !px-7 text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2 !shadow-[4px_4px_0px_#0B0C10] active:translate-x-[2px] active:translate-y-[2px] active:!shadow-[2px_2px_0px_#0B0C10]"
          >
            <span>Register Your Spot</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#innoquest"
            className="craft-button-secondary !py-3.5 !px-6 text-xs sm:text-sm font-mono flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#F04820]" />
            <span>Explore 3 Flagship Tracks</span>
          </a>
        </div>
      </motion.div>

      {/* Bottom Row: Mechanical Flip Countdown & Quick Stats Strip */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mt-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pointer-events-auto"
      >
        {/* Mechanical Flip-Style Countdown Timer in .diorama-card plaques */}
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-widest text-[#F04820] flex items-center gap-2 font-semibold">
            <Calendar className="w-3.5 h-3.5 text-[#F04820]" />
            <span>Countdown to 18 December 2026</span>
          </span>

          <div className="grid grid-cols-4 gap-2.5 sm:gap-3 max-w-md">
            {[
              { label: 'DAYS', val: String(timeLeft.days).padStart(2, '0') },
              { label: 'HRS', val: String(timeLeft.hours).padStart(2, '0') },
              { label: 'MINS', val: String(timeLeft.minutes).padStart(2, '0') },
              { label: 'SECS', val: String(timeLeft.seconds).padStart(2, '0') },
            ].map((unit) => (
              <div
                key={unit.label}
                className="diorama-card !p-2 sm:!p-3 text-center !bg-[#14131B]/80 border border-[#C82038]/40 backdrop-blur-md relative overflow-hidden"
              >
                {/* Horizontal split-flap mechanical crease */}
                <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-[#0B0C10] z-10 opacity-70" />

                <div className="relative font-mono font-black text-2xl sm:text-3xl text-[#F8FAFC] tracking-tight">
                  {unit.val}
                </div>
                <div className="mt-1 font-mono text-[9px] sm:text-[10px] text-[#F04820] font-bold tracking-widest uppercase">
                  {unit.label}
                </div>

                {/* Corner rivets */}
                <div className="absolute top-1 left-1 w-1.5 h-1.5 rounded-full bg-[#C82038]" />
                <div className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[#C82038]" />
              </div>
            ))}
          </div>
        </div>

        {/* Quick Highlights Strip */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="diorama-card !py-2.5 !px-4 flex items-center gap-3 !bg-[#14131B]/80 border border-[#0A9574]/40 backdrop-blur-md">
            <ShieldCheck className="w-5 h-5 text-[#0A9574]" />
            <div>
              <div className="font-mono text-xs font-bold text-[#F8FAFC]">100% Non-Elimination</div>
              <div className="font-mono text-[10px] text-[#94A3B8]">Every team plays all 3 rounds</div>
            </div>
          </div>

          <div className="diorama-card !py-2.5 !px-4 flex items-center gap-3 !bg-[#14131B]/80 border border-[#C82038]/40 backdrop-blur-md">
            <Award className="w-5 h-5 text-[#F04820]" />
            <div>
              <div className="font-mono text-xs font-bold text-[#F8FAFC]">{festMeta.stats.awardsCashPool}</div>
              <div className="font-mono text-[10px] text-[#94A3B8]">Across 3 Flagship Tracks</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Subtle Scroll Prompter */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 font-mono text-xs text-[#94A3B8] animate-bounce pointer-events-none">
        <ChevronDown className="w-4 h-4 text-[#F04820]" />
        <span>Scroll to explore Flagship Tracks</span>
      </div>
    </section>
  );
}
