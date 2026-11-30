import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ChevronDown, Award, ShieldCheck, Calendar } from 'lucide-react';
import { festMeta } from '../../data/innofiestaData';
import TechText from './TechText';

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
      {/* Top Hero Layout: Left Copy & Right Official Logo Display */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
        {/* Left Column: Headline, Narrative & CTAs (7 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col items-start w-full"
        >
          {/* Header Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full clay-pill text-[#9EB3A8] font-mono text-xs uppercase tracking-wider mb-5">
            <span className="w-2 h-2 rounded-full bg-[#009865] lamp-filament-flicker" />
            <span>{festMeta.dates} • {festMeta.organizer.name}</span>
          </div>

          {/* Accessible Semantic Heading for Screen Readers & SEO */}
          <h1 className="sr-only">Where Ideas Get Real. - INNOFIESTA 2026</h1>

          {/* TechText from React Bits: Interactive Wordmark with Cream & Terracotta Theme */}
          <div className="w-full max-w-4xl h-[100px] sm:h-[130px] md:h-[160px] lg:h-[180px] relative -ml-1.5 my-2">
            <TechText
              text="Where Ideas Get Real."
              fontFamily="'Playfair Display', Georgia, serif"
              fontWeight={900}
              fontSize={140}
              letterSpacing={-0.03}
              align="left"
              color="#F0FAF5"
              accentColor="#22B380"
              wordColors={{
                Where: '#F0FAF5',
                Ideas: '#F0FAF5',
                Get: '#F0FAF5',
                Real: '#22B380',
                'Real.': '#22B380',
                '.': '#22B380',
              }}
              accentColors={{
                Where: '#F0FAF5',
                Ideas: '#F0FAF5',
                Get: '#F0FAF5',
                Real: '#22B380',
                'Real.': '#22B380',
                '.': '#22B380',
              }}
              reveal="letter"
              dashLength={4}
              dashGap={2}
              specks={15}
              intro="none"
              introDuration={2}
              clickKick
              draggable
              selection={false}
              labels={false}
              guides={false}
            />
          </div>

          {/* Hero Synopsis Card */}
          <p className="mt-6 text-sm sm:text-base text-[#9EB3A8] leading-relaxed max-w-lg font-sans clay-card !p-4">
            A national student innovation fest by <strong className="text-[#F0FAF5]">IUCEE-EWB HITAM</strong>. Two days, three flagship tracks, zero eliminations — where ideas get real.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/register"
              data-cursor-label="Register"
              className="craft-button !py-3.5 !px-7 text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2"
            >
              <span>Register Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="#events"
              data-cursor-label="Explore Tracks"
              className="craft-button-secondary !py-3.5 !px-6 text-xs sm:text-sm font-mono flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#009865]" />
              <span>Explore Events Overview</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Official Festival Logo Exhibition Plaque (5 cols) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col items-center justify-center relative w-full mt-6 lg:mt-0"
        >
          {/* Subtle Ambient Radial Glow underneath the emblem */}
          <div className="absolute w-[340px] sm:w-[460px] h-[280px] sm:h-[360px] bg-gradient-to-tr from-[#F0FAF5]/10 via-[#009865]/20 to-transparent rounded-3xl blur-3xl pointer-events-none -z-10" />

          {/* Exhibition Plaque in Wine Surface with Cream Mount */}
          <motion.div
            whileHover={{ scale: 1.025, y: -4 }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            className="relative w-full max-w-[460px] bg-[#12231A] rounded-2xl sm:rounded-3xl p-3 sm:p-4 border border-[#9EB3A8]/20 shadow-[6px_6px_0px_#009865,0_20px_40px_rgba(10,19,14,0.7)] select-none group"
          >
            <div className="bg-[#F0FAF5] rounded-xl p-3 sm:p-4 flex items-center justify-center border border-[#9EB3A8]/30">
              <img
                src="/images/innofiesta-official-logo.png"
                alt="HITAM INNOFIESTA 2026 Official Logo"
                className="w-full h-auto max-h-[300px] sm:max-h-[340px] object-contain rounded-lg"
                draggable={false}
              />
            </div>
          </motion.div>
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
        {/* Countdown Timer */}
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-widest text-[#9EB3A8] flex items-center gap-2 font-semibold">
            <Calendar className="w-3.5 h-3.5 text-[#009865]" />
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
                <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-[#0A130E]/60 z-10" />

                <div className="relative font-mono font-black text-2xl sm:text-3xl text-[#F0FAF5] tracking-tight">
                  {unit.val}
                </div>
                <div className="mt-1 font-mono text-[9px] sm:text-[10px] text-[#9EB3A8] font-bold tracking-widest uppercase">
                  {unit.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quick Highlights Strip */}
        <div className="flex flex-wrap items-center gap-3">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="clay-card !py-3 !px-4 flex items-center gap-3 border border-[#9EB3A8]/20"
          >
            <ShieldCheck className="w-5 h-5 text-[#4CAF3B]" />
            <div>
              <div className="font-mono text-xs font-bold text-[#F0FAF5]">100% Non-Elimination</div>
              <div className="font-mono text-[10px] text-[#9EB3A8]">Every team plays all 3 rounds</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="clay-card !py-3 !px-4 flex items-center gap-3"
          >
            <Award className="w-5 h-5 text-[#009865]" />
            <div>
              <div className="font-mono text-xs font-bold text-[#F0FAF5]">Up to ₹1,00,000 (1 Lakh)</div>
              <div className="font-mono text-[10px] text-[#9EB3A8]">Across 3 Flagship Tracks</div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Subtle Scroll Prompter */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 font-mono text-xs text-[#9EB3A8] animate-bounce pointer-events-none">
        <ChevronDown className="w-4 h-4 text-[#009865]" />
        <span>Scroll to explore Flagship Tracks</span>
      </div>
    </section>
  );
}
