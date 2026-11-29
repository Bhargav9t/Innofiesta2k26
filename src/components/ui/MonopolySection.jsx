import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Users, Target, Trophy, CheckCircle2 } from 'lucide-react';
import { rolexData } from '../../data/innofiestaData';

export default function MonopolySection() {
  return (
    <section
      id="rolex"
      className="relative min-h-[75vh] py-20 px-4 sm:px-8 md:px-16 max-w-7xl mx-auto z-20 pointer-events-auto flex flex-col justify-center"
    >
      {/* Invisible anchor targets for backwards-compatibility */}
      <div id="monopoly" className="absolute -top-24 left-0" />
      <div id="innoquest" className="absolute -top-24 left-0" />

      {/* ------------------------------------------------------------- */}
      {/* 1. SECTION HEADER BANNER                                      */}
      {/* ------------------------------------------------------------- */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full clay-pill text-[#9EB3A8] font-mono text-xs uppercase tracking-widest mb-3 border border-[#9EB3A8]/20">
            <span className="w-2 h-2 rounded-full bg-[#009865] lamp-filament-flicker" />
            <span>{rolexData.eventNumber} • {rolexData.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-black text-[#F0FAF5] leading-tight">
            RO<span className="text-[#009865]">LEX</span>
            <span className="ml-3 text-sm sm:text-base font-mono font-normal text-[#9EB3A8] block sm:inline">
              // {rolexData.tagline}
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#9EB3A8] leading-relaxed font-sans">
            {rolexData.overview}
          </p>
        </motion.div>

        {/* Quick Meta Badges */}
        <motion.div
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center gap-3"
        >
          <div className="clay-card !py-2.5 !px-4 border border-[#9EB3A8]/20">
            <div className="font-mono text-[9px] text-[#009865] uppercase tracking-wider font-bold">
              Venue
            </div>
            <div className="font-mono text-xs text-[#F0FAF5] flex items-center gap-1.5 pt-0.5">
              <MapPin className="w-3.5 h-3.5 text-[#009865]" />
              <span>{rolexData.venue}</span>
            </div>
          </div>

          <div className="clay-card !py-2.5 !px-4 border border-[#9EB3A8]/20">
            <div className="font-mono text-[9px] text-[#009865] uppercase tracking-wider font-bold">
              Format
            </div>
            <div className="font-mono text-xs text-[#F0FAF5] flex items-center gap-1.5 pt-0.5">
              <Users className="w-3.5 h-3.5 text-[#009865]" />
              <span>{rolexData.participation}</span>
            </div>
          </div>

          <div className="clay-card !py-2.5 !px-4 border border-[#9EB3A8]/20">
            <div className="font-mono text-[9px] text-[#009865] uppercase tracking-wider font-bold">
              Total Score
            </div>
            <div className="font-mono text-xs text-[#F0FAF5] flex items-center gap-1.5 pt-0.5">
              <Trophy className="w-3.5 h-3.5 text-[#009865]" />
              <span>{rolexData.scoreLabel}</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 2. SPECIFICATION STRIP                                        */}
      {/* ------------------------------------------------------------- */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8"
      >
        <div className="clay-card !p-4 border border-[#9EB3A8]/20 flex items-center gap-3">
          <Target className="w-5 h-5 text-[#009865] shrink-0" />
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#9EB3A8]">Core Focus</div>
            <div className="text-xs sm:text-sm font-semibold text-[#F0FAF5]">{rolexData.focus}</div>
          </div>
        </div>

        <div className="clay-card !p-4 border border-[#9EB3A8]/20 flex items-center gap-3">
          <Users className="w-5 h-5 text-[#009865] shrink-0" />
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#9EB3A8]">Participation Model</div>
            <div className="text-xs sm:text-sm font-semibold text-[#F0FAF5]">{rolexData.teamSize}</div>
          </div>
        </div>

        <div className="clay-card !p-4 border border-[#9EB3A8]/20 flex items-center gap-3 sm:col-span-2 lg:col-span-1">
          <CheckCircle2 className="w-5 h-5 text-[#009865] shrink-0" />
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#9EB3A8]">Tournament Policy</div>
            <div className="text-xs sm:text-sm font-semibold text-[#F0FAF5]">{rolexData.policy}</div>
          </div>
        </div>
      </motion.div>

      {/* ------------------------------------------------------------- */}
      {/* 3. THREE-ROUND OVERVIEW CARDS                                 */}
      {/* ------------------------------------------------------------- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {rolexData.rounds.map((round, idx) => (
          <motion.div
            key={round.roundNumber}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="clay-card !p-6 flex flex-col justify-between border border-[#9EB3A8]/20 hover:border-[#009865]/60 transition-all duration-300 relative group"
          >
            <div>
              {/* Round Badge & Points Pill */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="font-mono text-xs text-[#009865] font-bold tracking-wider uppercase">
                  Round 0{round.roundNumber}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#009865]/15 border border-[#009865]/40 text-[#F0FAF5] font-mono text-[11px] font-bold">
                  {round.points} POINTS
                </span>
              </div>

              {/* Round Title */}
              <h3 className="font-serif font-black text-xl text-[#F0FAF5] mb-2 group-hover:text-[#22B380] transition-colors">
                {round.name}
              </h3>

              {/* Sub-format */}
              <div className="text-[11px] font-mono text-[#009865] uppercase tracking-wider mb-3">
                {round.format}
              </div>

              {/* Exact Brochure Description */}
              <p className="text-xs sm:text-sm text-[#9EB3A8] leading-relaxed">
                {round.description}
              </p>
            </div>

            {/* Bottom accent hairline */}
            <div className="mt-6 pt-4 border-t border-[#9EB3A8]/15 flex items-center justify-between text-[11px] font-mono text-[#9EB3A8]">
              <span>Arena: {rolexData.venue}</span>
              <span className="text-[#009865]">All Teams Compete</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
