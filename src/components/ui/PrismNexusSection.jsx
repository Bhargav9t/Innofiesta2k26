import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Eye, RefreshCw, Compass } from 'lucide-react';
import Prism from './Prism';

const BRAND_PALETTE = ['#F04820', '#C82038', '#9F1239', '#0A9574', '#F04820'];

export default function PrismNexusSection() {
  const [animType, setAnimType] = useState('rotate');
  const [useBrandPalette, setUseBrandPalette] = useState(true);

  return (
    <section
      id="prism-nexus"
      className="relative py-20 px-4 sm:px-6 md:px-12 lg:px-20 max-w-7xl mx-auto overflow-hidden"
    >
      {/* ── 1. Optical Convergence Beam (Channelling ambient rays into the Prism) ── */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-64 pointer-events-none overflow-hidden select-none z-0">
        {/* Converging radiant cone matching overhead rays */}
        <div
          className="w-full h-full"
          style={{
            background:
              'radial-gradient(ellipse 65% 100% at 50% 0%, rgba(240, 72, 32, 0.32), rgba(200, 32, 56, 0.16) 45%, rgba(10, 149, 116, 0.08) 70%, transparent 85%)',
            maskImage: 'linear-gradient(to bottom, black 25%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 25%, transparent 100%)',
          }}
        />

        {/* Focused refraction streaks converging towards the central apex */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] h-40 bg-gradient-to-b from-[#F04820] to-transparent blur-[1px] animate-pulse" />
        <div className="absolute top-0 left-[calc(50%-80px)] w-[1.5px] h-36 bg-gradient-to-b from-[#C82038] to-transparent rotate-[14deg] origin-top opacity-70" />
        <div className="absolute top-0 left-[calc(50%+80px)] w-[1.5px] h-36 bg-gradient-to-b from-[#0A9574] to-transparent -rotate-[14deg] origin-top opacity-70" />
        <div className="absolute top-0 left-[calc(50%-160px)] w-[1px] h-32 bg-gradient-to-b from-[#9F1239] to-transparent rotate-[24deg] origin-top opacity-40" />
        <div className="absolute top-0 left-[calc(50%+160px)] w-[1px] h-32 bg-gradient-to-b from-[#F04820] to-transparent -rotate-[24deg] origin-top opacity-40" />
      </div>

      {/* ── 2. Section Header & Narrative ── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 text-center max-w-3xl mx-auto mb-8 sm:mb-12"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#14131B] border border-[#F04820]/40 text-[#F04820] font-mono text-xs uppercase tracking-widest mb-3 shadow-[2px_2px_0px_#0B0C10]">
          <Sparkles className="w-3.5 h-3.5 text-[#F04820] animate-spin" style={{ animationDuration: '8s' }} />
          <span>Optical Convergence // React Bits Prism</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black text-[#F8FAFC] tracking-tight">
          Where Light{' '}
          <span className="bg-gradient-to-r from-[#F04820] via-[#C82038] to-[#0A9574] bg-clip-text text-transparent">
            Refracts Into Reality
          </span>
        </h2>

        <p className="mt-3 text-xs sm:text-sm text-[#94A3B8] font-sans leading-relaxed max-w-2xl mx-auto">
          The ambient rays streaming from above focus directly into this optical nexus. Watch raw energy from our three flagship tracks—<strong className="text-[#F04820]">Rolex</strong>,{' '}
          <strong className="text-[#C82038]">The Final Word</strong>, and{' '}
          <strong className="text-[#0A9574]">SIM-CRASH</strong>—refract through the prism into tangible engineering impact.
        </p>

        {/* Interactive Controls Pill Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-6">
          <button
            type="button"
            onClick={() => setAnimType((prev) => (prev === 'rotate' ? '3drotate' : prev === '3drotate' ? 'hover' : 'rotate'))}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#14131B] border border-white/10 hover:border-[#F04820] text-[#F8FAFC] font-mono text-[11px] transition-colors shadow-[2px_2px_0px_#0B0C10]"
          >
            <Compass className="w-3.5 h-3.5 text-[#F04820]" />
            <span>Mode: {animType.toUpperCase()}</span>
          </button>

          <button
            type="button"
            onClick={() => setUseBrandPalette((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#14131B] border border-white/10 hover:border-[#0A9574] text-[#F8FAFC] font-mono text-[11px] transition-colors shadow-[2px_2px_0px_#0B0C10]"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#0A9574]" />
            <span>Palette: {useBrandPalette ? 'INNOFIESTA BRAND' : 'FULL SPECTRUM'}</span>
          </button>

          <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B0C10]/60 border border-white/5 font-mono text-[10px] text-[#94A3B8]">
            <Eye className="w-3 h-3 text-[#94A3B8]" />
            <span>Interactive WebGL2 Shader • Move cursor to tilt</span>
          </div>
        </div>
      </motion.div>

      {/* ── 3. The 3D Prism Stage Canvas Container ── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 clay-card !p-0 border-2 border-[#C82038]/40 overflow-hidden shadow-[8px_8px_0px_#0B0C10] group hover:border-[#F04820]/70 transition-colors"
      >
        {/* Reticle HUD Corners for Neo-Brutalist Aesthetic */}
        <div className="absolute top-3 left-3 z-20 font-mono text-[10px] text-[#F04820] flex items-center gap-1.5 select-none pointer-events-none">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F04820] animate-ping" />
          <span>PRISM_OPTIC // 3.6x RESOLUTION</span>
        </div>
        <div className="absolute top-3 right-3 z-20 font-mono text-[10px] text-[#0A9574] select-none pointer-events-none">
          GL_FRAGMENT_300_ES
        </div>
        <div className="absolute bottom-3 left-3 z-20 font-mono text-[10px] text-[#94A3B8]/70 select-none pointer-events-none">
          RAY_AXIS_Z: 5.0 • ITER: 100
        </div>
        <div className="absolute bottom-3 right-3 z-20 font-mono text-[10px] text-[#94A3B8]/70 select-none pointer-events-none">
          CONVERGENCE_STAGE
        </div>

        {/* Ambient Backlight Glow behind the Prism */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div
            className="w-full h-full"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(240, 72, 32, 0.18) 0%, rgba(200, 32, 56, 0.10) 35%, rgba(10, 149, 116, 0.05) 60%, transparent 80%)',
            }}
          />
        </div>

        {/* Prism Component */}
        <div className="w-full h-[420px] sm:h-[520px] md:h-[600px] relative z-10">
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

        {/* Downward Light Flare bleeding toward the footer */}
        <div
          className="absolute bottom-0 inset-x-0 h-28 pointer-events-none z-10"
          style={{
            background: 'linear-gradient(to top, #0B0C10 0%, transparent 100%)',
          }}
        />
      </motion.div>

      {/* ── 4. Bottom Dispersion Wave (Bleeds into AnimatedFooter) ── */}
      <div className="relative mt-8 text-center select-none pointer-events-none">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] text-[#94A3B8]/60">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0A9574]" />
          <span>Refracted Spectral Beam Exiting Optical Chamber</span>
          <span>↓</span>
        </div>
      </div>
    </section>
  );
}

