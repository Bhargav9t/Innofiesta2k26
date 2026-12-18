import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Menu, X, Sparkles, AlertTriangle } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const navLinks = [
    { label: 'The Final Word', href: '#final-word' },
    { label: 'Rolex', href: '#rolex' },
    { label: 'SIM-CRASH', href: '#simcrash' },
    { label: 'Schedule', href: '#schedule' },
    { label: 'Prizes', href: '#prizes' },
  ];

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-2 left-0 right-0 z-50 px-4 md:px-8 pointer-events-none space-y-2"
    >
      {/* Global Postponement Announcement Strip */}
      <div className="max-w-6xl mx-auto px-3.5 py-1.5 rounded-lg bg-amber-500/95 text-[#0A130E] border border-amber-300 shadow-[3px_3px_0px_#0A130E] pointer-events-auto flex items-center justify-center gap-2 text-center font-mono text-[11px] sm:text-xs font-bold">
        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
        <span>
          EVENT POSTPONED: INNOFIESTA 2026 (originally 18–19 Dec 2026) has been postponed. New dates will be announced soon.
        </span>
      </div>

      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 p-2 md:p-2.5 rounded-lg bg-[#12231A] border border-[#9EB3A8]/20 border-b border-b-[#9EB3A8]/30 shadow-[4px_4px_0px_#0A130E] pointer-events-auto">
        {/* Left: Branding Emblem with Official Bulb Icon */}
        <motion.div
          className="flex items-center gap-3 pl-1.5"
          whileHover={{ scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        >
          {/* Logo Bulb Emblem */}
          <div className="relative flex items-center justify-center w-8 h-8 md:w-9 md:h-9 rounded-md bg-[#0A130E] border border-[#009865]/70 shadow-[2px_2px_0px_#0A130E] p-1 overflow-hidden group">
            <img
              src="/images/bulb-icon.png"
              alt="Innofiesta 2026 Official Bulb Emblem"
              className="w-full h-full object-contain drop-shadow-[0_0_8px_rgba(0,152,101,0.85)]"
            />
          </div>

          {/* College & Festival Branding Titles */}
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5 font-mono text-[9px] text-[#9EB3A8] tracking-wider uppercase font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#009865]" />
              <span>HITAM • IUCEE-EWB</span>
            </div>
            <span className="font-serif font-black text-sm md:text-base text-[#F0FAF5] tracking-tight leading-none">
              INNO<span className="text-[#009865]">FIESTA</span> '26
            </span>
          </div>
        </motion.div>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-[#0A130E]/60 border border-[#9EB3A8]/15">
          {navLinks.map((link, idx) => (
            <a
              key={link.label}
              href={link.href}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="relative px-3 py-1.5 rounded-lg font-mono text-xs text-[#9EB3A8] hover:text-[#F0FAF5] transition-colors"
            >
              {hoveredIdx === idx && (
                <motion.div
                  layoutId="navbar-hover"
                  className="absolute inset-0 rounded-lg bg-[#12231A] border-b-2 border-[#009865] -z-10"
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                />
              )}
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          {/* External IUCEE Chapter Link */}
          <a
            href="https://iucee.hitam.org"
            target="_blank"
            rel="noopener noreferrer"
            title="Visit IUCEE HITAM Main Chapter"
            data-cursor-label="IUCEE HITAM"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#12231A] border border-[#9EB3A8]/30 font-mono text-xs text-[#F0FAF5] hover:border-[#009865] hover:text-[#F0FAF5] shadow-[2px_2px_0px_#0A130E] transition-all group"
          >
            <span>Main Chapter</span>
            <ExternalLink className="w-3 h-3 text-[#9EB3A8] group-hover:text-[#009865] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          {/* Quick Register CTA Button */}
          <Link
            to="/register"
            data-cursor-label="Register Now"
            className="craft-button !py-1.5 !px-3.5 text-xs uppercase tracking-wider inline-flex items-center gap-1.5 shadow-[2px_2px_0px_#0A130E]"
          >
            <span>Register</span>
            <Sparkles className="w-3.5 h-3.5 text-[#F0FAF5]" />
          </Link>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-md bg-[#12231A] border border-[#9EB3A8]/30 text-[#F0FAF5] hover:border-[#009865] shadow-[2px_2px_0px_#0A130E] transition-colors"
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
            className="md:hidden mt-2 p-4 rounded-md bg-[#12231A] border border-[#9EB3A8]/20 shadow-[6px_6px_0px_#0A130E] pointer-events-auto flex flex-col gap-2"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between font-mono text-sm text-[#9EB3A8] hover:text-[#F0FAF5] py-2 px-3 rounded-lg hover:bg-[#0A130E]/40 transition-all border-b border-transparent hover:border-b-2 hover:border-[#009865]"
              >
                <span>{link.label}</span>
                <Sparkles className="w-3 h-3 text-[#009865]" />
              </motion.a>
            ))}
            <a
              href="https://iucee.hitam.org"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 pt-3 border-t border-[#9EB3A8]/20 inline-flex items-center justify-between font-mono text-xs text-[#F0FAF5] px-3 hover:text-[#F0FAF5] transition-colors"
            >
              <span>Visit IUCEE HITAM Main Chapter</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#009865]" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
