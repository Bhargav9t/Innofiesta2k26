import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ChevronDown, Award, ShieldCheck, Calendar, Layers } from 'lucide-react';
import { festMeta } from '../../data/innofiestaData';
import TechText from './TechText';
import DitherVeil from './DitherVeil';

// Target Fest Date: 18 December 2026
const TARGET_DATE = new Date(festMeta.startDate).getTime();

export default function HeroOverlay() {
  // Mechanical Flip Countdown Timer State
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // DitherVeil Pattern State
  const [ditherPattern, setDitherPattern] = useState('floyd');
  const PATTERNS = ['floyd', 'bayer', 'atkinson', 'noise'];
  const togglePattern = () => {
    setDitherPattern(prev => {
      const idx = PATTERNS.indexOf(prev);
      return PATTERNS[(idx + 1) % PATTERNS.length];
    });
  };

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

  return (
    <section id="hero" className="relative min-h-[92vh] flex flex-col justify-center px-6 md:px-16 lg:px-24 pt-36 sm:pt-40 md:pt-44 lg:pt-48 pb-20 max-w-7xl mx-auto">
      {/* Top Hero Layout: Left Copy & Right DitherVeil Logo Diorama Display */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
        {/* Left Column: Headline, Narrative & CTAs (7 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col items-start w-full"
        >
          {/* Claymorphic Header Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full clay-pill text-[#F04820] font-mono text-xs uppercase tracking-wider mb-5">
            <span className="w-2 h-2 rounded-full bg-[#F04820] lamp-filament-flicker" />
            <span>{festMeta.dates} • {festMeta.organizer.name}</span>
          </div>

          {/* Accessible Semantic Heading for Screen Readers & SEO */}
          <h1 className="sr-only">Where Ideas Get Real. - INNOFIESTA 2026</h1>

          {/* TechText from React Bits: Interactive Wordmark with Official Logo Colors */}
          <div className="w-full max-w-4xl h-[100px] sm:h-[130px] md:h-[160px] lg:h-[180px] relative -ml-1.5 my-2">
            <TechText
              text="Where Ideas Get Real."
              fontFamily="'Playfair Display', Georgia, serif"
              fontWeight={900}
              fontSize={140}
              letterSpacing={-0.03}
              align="left"
              color="#F8FAFC"
              accentColor="#F04820"
              wordColors={{
                Where: '#F8FAFC',
                Ideas: '#F8FAFC',
                Get: '#F04820',
                Real: '#0A9574',
                'Real.': '#0A9574',
                '.': '#0A9574'
              }}
              accentColors={{
                Where: '#F04820',
                Ideas: '#F04820',
                Get: '#C82038',
                Real: '#0A9574',
                'Real.': '#0A9574',
                '.': '#0A9574'
              }}
              reveal="letter"
              dashLength={4}
              dashGap={2}
              specks={15}
              intro="none"
              introDuration={2}
              clickKick
              draggable
              selection
              labels
              guides={false}
            />
          </div>

          {/* Brutalist Hero Synopsis Card */}
          <p className="mt-6 text-sm sm:text-base text-[#94A3B8] leading-relaxed max-w-xl font-sans clay-card !p-4 sm:!p-5">
            The premier non-elimination engineering & communication fest by IUCEE-EWB HITAM.
            Turn UN SDG problems into prototypes in <strong className="text-[#F8FAFC]">Rolex</strong> (formerly Innovation Monopoly) on the AB Ground 6m×6m floor canvas, test rhetoric in <strong className="text-[#F8FAFC]">The Final Word</strong>, and engineer resilient safety state machines in <strong className="text-[#F8FAFC]">SIM-CRASH</strong>.
          </p>

          {/* Claymorphic CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="/register"
              className="craft-button !py-3.5 !px-7 text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2"
            >
              <span>Register Your Spot</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#rolex"
              className="craft-button-secondary !py-3.5 !px-6 text-xs sm:text-sm font-mono flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#F04820]" />
              <span>Explore 3 Flagship Tracks</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Seamless DitherVeil Logo Blending Directly with the Site (5 cols) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col items-center justify-center relative w-full mt-6 lg:mt-0"
        >
          {/* Subtle Ambient Radial Flame/Teal Glow underneath the emblem */}
          <div className="absolute w-[320px] sm:w-[420px] h-[260px] sm:h-[320px] bg-gradient-to-tr from-[#F04820]/15 via-[#C82038]/10 to-[#0A9574]/15 rounded-full blur-3xl pointer-events-none -z-10" />

          {/* Frameless DitherVeil Canvas Container blending seamlessly into the site */}
          <div className="relative w-full max-w-[480px] h-[280px] sm:h-[330px] md:h-[360px] flex flex-col items-center justify-center">
            {/* The DitherVeil WebGL Canvas with transparent background and soft feathered mask */}
            <div
              className="w-full h-full cursor-crosshair relative"
              style={{
                maskImage: 'radial-gradient(ellipse 96% 92% at 50% 50%, black 75%, transparent 100%)',
                WebkitMaskImage: 'radial-gradient(ellipse 96% 92% at 50% 50%, black 75%, transparent 100%)',
              }}
            >
              <DitherVeil
                src="/images/innofiesta-logo-dark.png"
                fit="contain"
                pattern={ditherPattern}
                palette="rgb"
                pixelSize={2}
                levels={3}
                inkColor="#0B0C10"
                paperColor="#F8FAFC"
                contrast={1.2}
                brightness={0.05}
                revealRadius={58}
                softness={0.42}
                linger={0.65}
                rimColor="#0A9574"
                rim={0.16}
                wander={false}
                clickBurst={true}
                transparent={true}
              />
            </div>

            {/* Floating Minimal HUD Controls (Frameless & subtle) */}
            <div className="w-full max-w-[420px] mt-2 flex items-center justify-between px-2 font-mono text-[10px] text-[#94A3B8]/80 select-none">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0A9574] animate-pulse" />
                <span className="text-[11px] text-[#94A3B8]">Hover to dissolve • Click to ripple</span>
              </span>

              {/* Minimal Pattern Selector */}
              <button
                type="button"
                onClick={togglePattern}
                title="Click to cycle dither algorithm"
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#14131B]/70 hover:bg-[#1C1D27] border border-white/10 hover:border-[#F04820]/50 text-[10px] uppercase text-[#F8FAFC] cursor-pointer transition-colors"
              >
                <Layers className="w-2.5 h-2.5 text-[#F04820]" />
                <span>{ditherPattern}</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Row: Mechanical Flip Countdown & Quick Stats Strip */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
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
            ].map((unit, uIdx) => (
              <motion.div
                key={unit.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 + uIdx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="clay-card !p-2.5 sm:!p-3.5 text-center relative overflow-hidden group"
              >
                {/* Horizontal split-flap mechanical crease */}
                <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-black/40 z-10" />

                <div className="relative font-mono font-black text-2xl sm:text-3xl text-[#F8FAFC] tracking-tight">
                  {unit.val}
                </div>
                <div className="mt-1 font-mono text-[9px] sm:text-[10px] text-[#F04820] font-bold tracking-widest uppercase">
                  {unit.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quick Highlights Strip in Brutalist Cards */}
        <div className="flex flex-wrap items-center gap-3">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="clay-card-teal !py-3 !px-4 flex items-center gap-3"
          >
            <ShieldCheck className="w-5 h-5 text-[#0A9574]" />
            <div>
              <div className="font-mono text-xs font-bold text-[#F8FAFC]">100% Non-Elimination</div>
              <div className="font-mono text-[10px] text-[#94A3B8]">Every team plays all 3 rounds</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="clay-card !py-3 !px-4 flex items-center gap-3"
          >
            <Award className="w-5 h-5 text-[#F04820]" />
            <div>
              <div className="font-mono text-xs font-bold text-[#F8FAFC]">{festMeta.stats.awardsCashPool}</div>
              <div className="font-mono text-[10px] text-[#94A3B8]">Across 3 Flagship Tracks</div>
            </div>
          </motion.div>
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
