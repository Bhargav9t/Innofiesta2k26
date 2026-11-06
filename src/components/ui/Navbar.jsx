import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Menu, X, Sparkles } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const navLinks = [
    { label: 'Rolex', href: '#rolex' },
    { label: 'The Final Word', href: '#final-word' },
    { label: 'SIM-CRASH', href: '#simcrash' },
    { label: 'Schedule', href: '#schedule' },
    { label: 'Prizes', href: '#prizes' },
  ];

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-4 left-0 right-0 z-50 px-4 md:px-8 pointer-events-none"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 p-2 md:p-2.5 rounded-2xl bg-[#0B0C10]/85 backdrop-blur-xl border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.75),0_0_0_1px_rgba(200,32,56,0.15)] pointer-events-auto">
        {/* Left: Branding Emblem with Official Bulb Icon */}
        <motion.div
          className="flex items-center gap-3 pl-1.5"
          whileHover={{ scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        >
          {/* Logo Bulb Emblem */}
          <div className="relative flex items-center justify-center w-8 h-8 md:w-9 md:h-9 rounded-xl bg-[#14131B] border border-[#C82038]/50 shadow-[2px_2px_0px_#0B0C10] p-1 overflow-hidden group">
            <img
              src="/images/bulb-icon.png"
              alt="Innofiesta 2026 Official Bulb Emblem"
              className="w-full h-full object-contain drop-shadow-[0_0_8px_rgba(240,72,32,0.85)]"
            />
          </div>

          {/* College & Festival Branding Titles */}
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5 font-mono text-[9px] text-[#0A9574] tracking-wider uppercase font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0A9574]" />
              <span>HITAM • IUCEE-EWB</span>
            </div>
            <span className="font-serif font-black text-sm md:text-base text-[#F8FAFC] tracking-tight leading-none">
              INNO<span className="bg-gradient-to-r from-[#F04820] to-[#C82038] bg-clip-text text-transparent">FIESTA</span> '26
            </span>
          </div>
        </motion.div>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-[#14131B]/60 border border-white/5">
          {navLinks.map((link, idx) => (
            <a
              key={link.label}
              href={link.href}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="relative px-3 py-1.5 rounded-lg font-mono text-xs text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
            >
              {hoveredIdx === idx && (
                <motion.div
                  layoutId="navbar-hover"
                  className="absolute inset-0 rounded-lg bg-[#25202B]/70 -z-10"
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
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#14131B]/80 border border-[#C82038]/35 font-mono text-xs text-[#F8FAFC] hover:border-[#F04820] hover:text-[#F04820] shadow-[2px_2px_0px_#0B0C10] transition-all group"
          >
            <span>Main Chapter</span>
            <ExternalLink className="w-3 h-3 text-[#F04820] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          {/* Quick Register CTA Button */}
          <a
            href="/register"
            className="craft-button !py-1.5 !px-3.5 text-xs uppercase tracking-wider inline-flex items-center gap-1.5 shadow-[2px_2px_0px_#0B0C10]"
          >
            <span>Register</span>
            <Sparkles className="w-3.5 h-3.5 text-[#FFF1F2]" />
          </a>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-[#14131B] border border-white/10 text-[#F8FAFC] hover:bg-[#1E1726] transition-colors"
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
            className="md:hidden mt-2 p-4 rounded-2xl bg-[#0B0C10]/95 backdrop-blur-2xl border border-[#C82038]/30 shadow-[0_16px_40px_rgba(0,0,0,0.85)] pointer-events-auto flex flex-col gap-2"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between font-mono text-sm text-[#F8FAFC] hover:text-[#F04820] py-2 px-3 rounded-lg hover:bg-white/5 transition-all"
              >
                <span>{link.label}</span>
                <Sparkles className="w-3 h-3 text-[#F04820]/70" />
              </motion.a>
            ))}
            <a
              href="https://iucee.hitam.org"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 pt-3 border-t border-white/10 inline-flex items-center justify-between font-mono text-xs text-[#0A9574] px-3 hover:text-[#F04820] transition-colors"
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
