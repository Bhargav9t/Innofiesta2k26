import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb, ExternalLink, Menu, X, Sparkles } from 'lucide-react';
import { useStage } from '../../context/StageContext';

export default function Navbar() {
  const { isLampOn, toggleLamp, isCameraSettled, activeSection } = useStage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cordPulled, setCordPulled] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const handleCordToggle = () => {
    setCordPulled(true);
    toggleLamp();
    setTimeout(() => setCordPulled(false), 300);
  };

  const navLinks = [
    { label: 'InnoQuest', href: '#innoquest', chapterIdx: 1 },
    { label: 'The Final Word', href: '#final-word', chapterIdx: 2 },
    { label: 'SIM-CRASH', href: '#simcrash', chapterIdx: 3 },
    { label: 'Schedule', href: '#schedule', chapterIdx: 4 },
    { label: 'Prizes', href: '#prizes', chapterIdx: 4 },
  ];

  if (!isCameraSettled) return null;

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-4 left-0 right-0 z-50 px-4 md:px-8 pointer-events-none"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 p-2 md:p-2.5 rounded-2xl bg-[#0D0E11]/80 backdrop-blur-xl border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.05)] pointer-events-auto">
        {/* Left: Branding Emblem */}
        <motion.div
          className="flex items-center gap-3 pl-1.5"
          whileHover={{ scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        >
          {/* Rivet Icon with Stop-Motion Filament */}
          <div className="relative flex items-center justify-center w-8 h-8 rounded-xl bg-[#14161B] border border-[#C2410C]/40 shadow-[2px_2px_0px_#0D0E11]">
            <span
              className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 ${
                isLampOn ? 'bg-[#EA580C] lamp-filament-flicker shadow-[0_0_10px_#EA580C]' : 'bg-[#27272A]'
              }`}
            />
          </div>

          <a href="#" className="flex flex-col group">
            <span className="font-serif font-black text-base md:text-lg tracking-wider text-[#F4F1EA] group-hover:text-[#EA580C] transition-colors leading-tight">
              INNOFIESTA <span className="text-[#EA580C]">'26</span>
            </span>
            <span className="font-mono text-[9px] uppercase tracking-widest text-[#D97706] font-semibold">
              IUCEE • EWB HITAM
            </span>
          </a>
        </motion.div>

        {/* Center: Desktop Nav Links with Floating Glide Pill */}
        <nav
          className="hidden md:flex items-center gap-1 bg-[#14161B]/80 p-1 rounded-xl border border-white/5 relative"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          {navLinks.map((link, idx) => {
            const isActive = activeSection === link.chapterIdx;
            const isHovered = hoveredIdx === idx;

            return (
              <a
                key={link.label}
                href={link.href}
                onMouseEnter={() => setHoveredIdx(idx)}
                className={`relative px-3.5 py-1.5 rounded-lg font-mono text-xs transition-colors duration-200 z-10 ${
                  isActive
                    ? 'text-[#EA580C] font-bold'
                    : isHovered
                    ? 'text-[#F4F1EA]'
                    : 'text-[#A1A1AA]'
                }`}
              >
                {/* Floating Animated Pill on Hover */}
                {isHovered && (
                  <motion.div
                    layoutId="navbar-hover-pill"
                    className="absolute inset-0 rounded-lg bg-[#27272A]/80 border border-[#C2410C]/40 -z-10 shadow-[0_2px_10px_rgba(234,88,12,0.15)]"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                  />
                )}

                {/* Subtle active underline bar */}
                {isActive && !isHovered && (
                  <motion.div
                    layoutId="navbar-active-dot"
                    className="absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full bg-[#EA580C]"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                )}

                <span>{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right: Chapter Backlink & Interactive Lamp Cord Toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5 pr-1">
          {/* Main Chapter External Link */}
          <a
            href="https://iucee.hitam.org"
            target="_blank"
            rel="noopener noreferrer"
            title="Visit IUCEE HITAM Main Chapter"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#14161B]/80 border border-[#C2410C]/35 font-mono text-xs text-[#F4F1EA] hover:border-[#EA580C] hover:text-[#EA580C] shadow-[2px_2px_0px_#0D0E11] transition-all group"
          >
            <span>Main Chapter</span>
            <ExternalLink className="w-3 h-3 text-[#D97706] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          {/* Miniature Interactive Pull-Cord Switch with Spring Physics */}
          <motion.button
            onClick={handleCordToggle}
            whileTap={{ scale: 0.94 }}
            title={isLampOn ? 'Turn Off Overhead Studio Lamp' : 'Turn On Overhead Studio Lamp'}
            className="relative flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#1A1C23] border border-[#C2410C]/40 text-[#F4F1EA] hover:border-[#EA580C] hover:bg-[#20232C] shadow-[3px_3px_0px_#0D0E11] transition-all cursor-pointer"
          >
            {/* Spring Pull Chain */}
            <motion.div
              animate={cordPulled ? { y: 6 } : { y: 0 }}
              transition={{ type: 'spring', stiffness: 600, damping: 14 }}
              className="flex flex-col items-center"
            >
              <div className="w-[2px] h-3 bg-[#D97706]" />
              <div className="w-2 h-2 rounded-full bg-[#EA580C] shadow-[0_0_8px_rgba(234,88,12,0.8)]" />
            </motion.div>

            <Lightbulb
              className={`w-3.5 h-3.5 transition-colors ${
                isLampOn ? 'text-[#EA580C] fill-[#EA580C] filter drop-shadow(0 0 6px #EA580C)' : 'text-[#71717A]'
              }`}
            />
            <span className="hidden xs:inline font-mono text-[11px] font-semibold text-[#A1A1AA]">
              {isLampOn ? 'Lamp On' : 'Lamp Off'}
            </span>
          </motion.button>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-[#14161B] border border-white/10 text-[#F4F1EA] hover:bg-[#1E2028] transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu with Staggered Reveal */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.98 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="md:hidden mt-2 p-4 rounded-2xl bg-[#0D0E11]/95 backdrop-blur-2xl border border-white/10 shadow-[0_16px_40px_rgba(0,0,0,0.8)] pointer-events-auto flex flex-col gap-2"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between font-mono text-sm text-[#F4F1EA] hover:text-[#EA580C] py-2 px-3 rounded-lg hover:bg-white/5 transition-all"
              >
                <span>{link.label}</span>
                <Sparkles className="w-3 h-3 text-[#D97706]/60" />
              </motion.a>
            ))}
            <a
              href="https://iucee.hitam.org"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 pt-3 border-t border-white/10 inline-flex items-center justify-between font-mono text-xs text-[#D97706] px-3"
            >
              <span>Visit IUCEE HITAM Main Chapter</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
