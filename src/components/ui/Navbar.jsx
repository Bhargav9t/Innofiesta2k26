import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb, ExternalLink, Menu, X, Box, Layers } from 'lucide-react';
import { useStage } from '../../context/StageContext';

export default function Navbar({ forceProcedural, setForceProcedural }) {
  const { isLampOn, toggleLamp, isCameraSettled } = useStage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cordPulled, setCordPulled] = useState(false);

  // Animate mini cord pull on click
  const handleCordToggle = () => {
    setCordPulled(true);
    toggleLamp();
    setTimeout(() => setCordPulled(false), 300);
  };

  const navLinks = [
    { label: 'Monopoly', href: '#monopoly' },
    { label: 'Final Word', href: '#final-word' },
    { label: 'SimCrash', href: '#simcrash' },
    { label: 'Schedule', href: '#schedule' },
    { label: 'Prizes', href: '#prizes' },
  ];

  if (!isCameraSettled) return null;

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-4 left-0 right-0 z-50 px-4 md:px-8 pointer-events-none"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 p-2.5 md:p-3 rounded-xl bg-[#1E2024]/90 backdrop-blur-md border border-dashed border-[#C2410C]/50 shadow-[4px_4px_0px_#0D0E11] pointer-events-auto">
        {/* Left: Branding & Subtitle */}
        <div className="flex items-center gap-3">
          {/* Rivet Icon */}
          <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-[#121316] border border-[#C2410C]/40 shadow-[2px_2px_0px_#0D0E11]">
            <span className={`w-2.5 h-2.5 rounded-full ${isLampOn ? 'bg-[#EA580C] lamp-filament-flicker' : 'bg-[#27272A]'}`} />
          </div>

          <div className="flex flex-col">
            <a href="#" className="font-serif font-black text-base md:text-lg tracking-wider text-[#F4F1EA] hover:text-[#EA580C] transition-colors leading-tight">
              INNOFIESTA <span className="text-[#EA580C]">'26</span>
            </a>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#D97706]">
              IUCEE EWB HITAM
            </span>
          </div>
        </div>

        {/* Center: Anchor Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-1 bg-[#121316]/70 p-1 rounded-lg border border-[#27272A]">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-3 py-1.5 rounded-md font-mono text-xs text-[#A1A1AA] hover:text-[#F4F1EA] hover:bg-[#27272A] transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Chapter Backlink & Interactive Mini Pull-Cord */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Main Chapter External Link */}
          <a
            href="https://iucee.hitam.org"
            target="_blank"
            rel="noopener noreferrer"
            title="Visit IUCEE HITAM Main Chapter"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#121316] border border-[#C2410C]/35 font-mono text-xs text-[#F4F1EA] hover:border-[#EA580C] hover:text-[#EA580C] shadow-[2px_2px_0px_#0D0E11] transition-all"
          >
            <span>← Main Chapter</span>
            <ExternalLink className="w-3 h-3 text-[#D97706]" />
          </a>

          {/* 3D Model Mode Switcher */}
          <div className="hidden lg:flex items-center rounded-lg bg-[#121316] border border-[#27272A] p-0.5 shadow-[2px_2px_0px_#0D0E11]">
            <button
              onClick={() => setForceProcedural(false)}
              title="Use GLB Tree Model"
              className={`flex items-center gap-1 px-2 py-1 rounded text-[11px] font-mono transition-all ${
                !forceProcedural
                  ? 'bg-[#EA580C] text-[#F4F1EA] font-semibold'
                  : 'text-[#A1A1AA] hover:text-[#F4F1EA]'
              }`}
            >
              <Box className="w-2.5 h-2.5" />
              GLB
            </button>
            <button
              onClick={() => setForceProcedural(true)}
              title="Use Procedural Clay Sculpt"
              className={`flex items-center gap-1 px-2 py-1 rounded text-[11px] font-mono transition-all ${
                forceProcedural
                  ? 'bg-[#EA580C] text-[#F4F1EA] font-semibold'
                  : 'text-[#A1A1AA] hover:text-[#F4F1EA]'
              }`}
            >
              <Layers className="w-2.5 h-2.5" />
              Clay
            </button>
          </div>

          {/* Miniature Interactive Pull-Cord Switch */}
          <button
            onClick={handleCordToggle}
            title={isLampOn ? 'Turn Off Overhead Studio Lamp' : 'Turn On Overhead Studio Lamp'}
            className="relative group flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#27272A] border border-[#C2410C]/40 text-[#F4F1EA] hover:border-[#EA580C] shadow-[3px_3px_0px_#0D0E11] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_#0D0E11] transition-all cursor-pointer"
          >
            {/* Visual Pull Chain */}
            <motion.div
              animate={cordPulled ? { y: 6 } : { y: 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 15 }}
              className="flex flex-col items-center"
            >
              <div className="w-[2px] h-3 bg-[#D97706]" />
              <div className="w-2 h-2 rounded-full bg-[#EA580C] shadow-[0_0_6px_rgba(234,88,12,0.6)]" />
            </motion.div>

            <Lightbulb
              className={`w-3.5 h-3.5 ${
                isLampOn ? 'text-[#EA580C] fill-[#EA580C]' : 'text-[#A1A1AA]'
              }`}
            />
            <span className="hidden xs:inline font-mono text-xs">
              {isLampOn ? 'Lamp On' : 'Lamp Off'}
            </span>
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 rounded-lg bg-[#121316] border border-[#27272A] text-[#F4F1EA]"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden mt-2 p-4 rounded-xl bg-[#1E2024]/95 backdrop-blur-lg border border-dashed border-[#C2410C]/50 shadow-[5px_5px_0px_#0D0E11] pointer-events-auto flex flex-col gap-3"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-mono text-sm text-[#F4F1EA] hover:text-[#EA580C] py-1 border-b border-[#27272A]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://iucee.hitam.org"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between font-mono text-xs text-[#D97706] pt-1"
            >
              <span>← IUCEE HITAM Main Chapter</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

