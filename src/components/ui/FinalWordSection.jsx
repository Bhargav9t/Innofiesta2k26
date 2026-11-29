import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, User, Trophy, Mic, CheckCircle2 } from 'lucide-react';
import { finalWordData } from '../../data/innofiestaData';

export default function FinalWordSection() {
  return (
    <section
      id="final-word"
      className="relative min-h-[75vh] py-20 px-4 sm:px-8 md:px-16 max-w-7xl mx-auto z-20 pointer-events-auto flex flex-col justify-center"
    >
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
            <span>{finalWordData.eventNumber} • {finalWordData.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-black text-[#F0FAF5] leading-tight">
            The Final <span className="text-[#009865]">Word</span>
            <span className="ml-3 text-sm sm:text-base font-mono font-normal text-[#9EB3A8] block sm:inline">
              // {finalWordData.tagline}
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#9EB3A8] leading-relaxed font-sans">
            {finalWordData.overview}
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
              <span>{finalWordData.venue}</span>
            </div>
          </div>

          <div className="clay-card !py-2.5 !px-4 border border-[#9EB3A8]/20">
            <div className="font-mono text-[9px] text-[#009865] uppercase tracking-wider font-bold">
              Participation
            </div>
            <div className="font-mono text-xs text-[#F0FAF5] flex items-center gap-1.5 pt-0.5">
              <User className="w-3.5 h-3.5 text-[#009865]" />
              <span>{finalWordData.participation}</span>
            </div>
          </div>

          <div className="clay-card !py-2.5 !px-4 border border-[#9EB3A8]/20">
            <div className="font-mono text-[9px] text-[#009865] uppercase tracking-wider font-bold">
              Total Score
            </div>
            <div className="font-mono text-xs text-[#F0FAF5] flex items-center gap-1.5 pt-0.5">
              <Trophy className="w-3.5 h-3.5 text-[#009865]" />
              <span>{finalWordData.scoreLabel}</span>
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
          <Mic className="w-5 h-5 text-[#009865] shrink-0" />
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#9EB3A8]">Format Arc</div>
            <div className="text-xs sm:text-sm font-semibold text-[#F0FAF5]">Speech → Solo Debate → Crisis Improv</div>
          </div>
        </div>

        <div className="clay-card !p-4 border border-[#9EB3A8]/20 flex items-center gap-3">
          <User className="w-5 h-5 text-[#009865] shrink-0" />
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#9EB3A8]">Entry Type</div>
            <div className="text-xs sm:text-sm font-semibold text-[#F0FAF5]">Individual Solo Orator</div>
          </div>
        </div>

        <div className="clay-card !p-4 border border-[#9EB3A8]/20 flex items-center gap-3 sm:col-span-2 lg:col-span-1">
          <CheckCircle2 className="w-5 h-5 text-[#009865] shrink-0" />
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#9EB3A8]">Non-Elimination</div>
            <div className="text-xs sm:text-sm font-semibold text-[#F0FAF5]">All Speakers Complete All 3 Rounds</div>
          </div>
        </div>
      </motion.div>

      {/* ------------------------------------------------------------- */}
      {/* 3. THREE-ROUND OVERVIEW CARDS                                 */}
      {/* ------------------------------------------------------------- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {finalWordData.rounds.map((round, idx) => (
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

              {/* Format subtitle */}
              <div className="text-[11px] font-mono text-[#009865] uppercase tracking-wider mb-2">
                {round.format}
              </div>

              {/* Timing / Duration if available */}
              {round.duration && (
                <div className="text-[11px] font-mono text-[#9EB3A8] bg-[#0A130E]/50 px-2 py-1 rounded mb-3 border border-[#9EB3A8]/10 w-fit">
                  {round.duration}
                </div>
              )}

              {/* Key Rule Callout */}
              <div className="inline-block px-2 py-0.5 rounded bg-[#009865]/10 border border-[#009865]/30 text-[#F0FAF5] text-[11px] font-mono font-medium mb-3">
                Rule: {round.keyRule}
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-[#9EB3A8] leading-relaxed">
                {round.description}
              </p>
            </div>

            {/* Bottom accent hairline */}
            <div className="mt-6 pt-4 border-t border-[#9EB3A8]/15 flex items-center justify-between text-[11px] font-mono text-[#9EB3A8]">
              <span>Arena: {finalWordData.venue}</span>
              <span className="text-[#009865]">Zero Eliminations</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
