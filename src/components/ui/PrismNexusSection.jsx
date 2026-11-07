import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, RefreshCw, Compass } from 'lucide-react';
import Prism from './Prism';

const BRAND_PALETTE = ['#F04820', '#C82038', '#9F1239', '#0A9574', '#F04820'];

export default function PrismNexusSection() {
  const [animType, setAnimType] = useState('rotate');
  const [useBrandPalette, setUseBrandPalette] = useState(true);

  return (
    <section
      id="prism-nexus"
      className="relative py-16 px-4 sm:px-6 md:px-12 lg:px-20 max-w-7xl mx-auto overflow-visible"
    >
      {/* ── 1. Optical Convergence Funnel (Channelling ambient rays into the Prism) ── */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-80 pointer-events-none overflow-hidden select-none z-0">
        {/* Converging radiant cone matching overhead background rays */}
        <div
          className="w-full h-full"
          style={{
            background:
              'radial-gradient(ellipse 70% 100% at 50% 0%, rgba(240, 72, 32, 0.35), rgba(200, 32, 56, 0.18) 45%, rgba(10, 149, 116, 0.08) 70%, transparent 88%)',
            maskImage: 'linear-gradient(to bottom, black 30%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 30%, transparent 100%)',
          }}
        />

        {/* Focused refraction streaks converging towards the central prism apex */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] h-48 bg-gradient-to-b from-[#F04820] to-transparent blur-[1px] animate-pulse" />
        <div className="absolute top-0 left-[calc(50%-90px)] w-[1.5px] h-44 bg-gradient-to-b from-[#C82038] to-transparent rotate-[14deg] origin-top opacity-70" />
        <div className="absolute top-0 left-[calc(50%+90px)] w-[1.5px] h-44 bg-gradient-to-b from-[#0A9574] to-transparent -rotate-[14deg] origin-top opacity-70" />
        <div className="absolute top-0 left-[calc(50%-180px)] w-[1px] h-36 bg-gradient-to-b from-[#9F1239] to-transparent rotate-[24deg] origin-top opacity-40" />
        <div className="absolute top-0 left-[calc(50%+180px)] w-[1px] h-36 bg-gradient-to-b from-[#F04820] to-transparent -rotate-[24deg] origin-top opacity-40" />
      </div>

      {/* ── 2. Narrative Header & Interactive Mode Controls ── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 text-center max-w-3xl mx-auto mb-6 sm:mb-8"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#14131B]/80 border border-[#F04820]/40 text-[#F04820] font-mono text-xs uppercase tracking-widest mb-3 backdrop-blur-md shadow-[2px_2px_0px_#0B0C10]">
          <Sparkles className="w-3.5 h-3.5 text-[#F04820] animate-spin" style={{ animationDuration: '8s' }} />
          <span>Optical Refraction Nexus // React Bits Prism</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black text-[#F8FAFC] tracking-tight">
          Where Light{' '}
          <span className="bg-gradient-to-r from-[#F04820] via-[#C82038] to-[#0A9574] bg-clip-text text-transparent">
            Refracts Into Reality
          </span>
        </h2>

        <p className="mt-3 text-xs sm:text-sm text-[#94A3B8] font-sans leading-relaxed max-w-2xl mx-auto">
          Streaming background rays converge directly into the central optic. Raw energy from <strong className="text-[#F04820]">Rolex</strong>,{' '}
          <strong className="text-[#C82038]">The Final Word</strong>, and{' '}
          <strong className="text-[#0A9574]">SIM-CRASH</strong> refracts through the 3D prism into tangible innovation.
        </p>

        {/* Minimal Floating Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mt-5">
          <button
            type="button"
            onClick={() => setAnimType((prev) => (prev === 'rotate' ? '3drotate' : prev === '3drotate' ? 'hover' : 'rotate'))}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#14131B]/80 border border-white/10 hover:border-[#F04820] text-[#F8FAFC] font-mono text-[11px] transition-colors shadow-[2px_2px_0px_#0B0C10] backdrop-blur-md"
          >
            <Compass className="w-3.5 h-3.5 text-[#F04820]" />
            <span>Mode: {animType.toUpperCase()}</span>
          </button>

          <button
            type="button"
            onClick={() => setUseBrandPalette((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#14131B]/80 border border-white/10 hover:border-[#0A9574] text-[#F8FAFC] font-mono text-[11px] transition-colors shadow-[2px_2px_0px_#0B0C10] backdrop-blur-md"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#0A9574]" />
            <span>Palette: {useBrandPalette ? 'INNOFIESTA BRAND' : 'FULL SPECTRUM'}</span>
          </button>
        </div>
      </motion.div>

      {/* ── 3. Seamless 3D Prism Stage (Border-free, blends directly into background rays) ── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full overflow-visible"
        style={{
          maskImage: 'radial-gradient(ellipse 95% 85% at 50% 50%, black 55%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 95% 85% at 50% 50%, black 55%, transparent 100%)',
        }}
      >
        {/* Soft atmospheric ambient glow centered on the prism */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div
            className="w-full h-full"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(240, 72, 32, 0.22) 0%, rgba(200, 32, 56, 0.12) 35%, rgba(10, 149, 116, 0.05) 60%, transparent 80%)',
            }}
          />
        </div>

        {/* 3D Prism Component — renders transparently with WebGL2 directly over background rays */}
        <div className="w-full h-[450px] sm:h-[550px] md:h-[620px] relative z-10">
          <Prism
            animationType={animType}
            timeScale={0.5}
            height={3.5}
            baseWidth={5.5}
            scale={3.6}
            hueShift={0}
            colorFrequency={1}
            glow={1.15}
            colors={useBrandPalette ? BRAND_PALETTE : []}
            interactive={true}
            hoverStrength={2.2}
            inertia={0.06}
            intro={true}
            resolution={0.5}
            noise={0.02}
          />
        </div>
      </motion.div>

      {/* ── 4. Subtle Downward Transition Indicator into Footer ── */}
      <div className="relative mt-4 text-center select-none pointer-events-none">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] text-[#94A3B8]/60">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0A9574]" />
          <span>Refracted Spectral Beam Exiting Optical Chamber</span>
          <span>↓</span>
        </div>
      </div>
    </section>
  );
}
