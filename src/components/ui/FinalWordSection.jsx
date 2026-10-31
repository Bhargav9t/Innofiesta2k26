import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mic,
  MessageSquare,
  Sparkles,
  Award,
  AlertTriangle,
  ChevronRight,
  BookOpen,
  Volume2,
} from 'lucide-react';
import { finalWordData } from '../../data/innofiestaData';

export default function FinalWordSection() {
  const [selectedMotionIdx, setSelectedMotionIdx] = useState(0);
  const [motionStance, setMotionStance] = useState('FOR'); // 'FOR' | 'AGAINST'

  const activeMotion = finalWordData.sampleDebateMotions[selectedMotionIdx];

  return (
    <section id="final-word" className="relative py-28 px-6 md:px-16 lg:px-24 max-w-7xl mx-auto z-20 pointer-events-auto">
      {/* ------------------------------------------------------------- */}
      {/* 1. SECTION HEADER BANNER                                      */}
      {/* ------------------------------------------------------------- */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E2024] border border-[#D97706]/40 text-[#D97706] font-mono text-xs uppercase tracking-widest mb-3 shadow-[2px_2px_0px_#0D0E11]">
            <span className="w-2 h-2 rounded-full bg-[#D97706] lamp-filament-flicker" />
            <span>Act III // The Upper Attic Podium</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-black text-[#F4F1EA] leading-tight">
            The Final <span className="text-[#D97706]">Word</span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#A1A1AA] max-w-xl font-sans">
            Speak. Challenge. Create. A rising individual rhetorical arc from prepared speeches, to solo debate cross-examinations, to improvised crisis narratives.
          </p>
        </div>

        {/* Solo Arena Policy Badges */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="diorama-card !py-2.5 !px-4 !bg-[#121316] border border-[#D97706]/40 shadow-[3px_3px_0px_#0D0E11]">
            <div className="font-mono text-[10px] text-[#D97706] uppercase tracking-wider font-bold">
              Individual Track
            </div>
            <div className="font-mono text-xs text-[#F4F1EA]">
              Solo Orator Arena
            </div>
          </div>

          <div className="diorama-card !py-2.5 !px-4 !bg-[#121316] border border-[#EA580C]/40 shadow-[3px_3px_0px_#0D0E11]">
            <div className="font-mono text-[10px] text-[#EA580C] uppercase tracking-wider font-bold">
              Non-Elimination
            </div>
            <div className="font-mono text-xs text-[#F4F1EA]">
              All Speakers in All 3 Rounds
            </div>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 2. THREE-ROUND PROGRESSION ARC                                */}
      {/* ------------------------------------------------------------- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
        {finalWordData.rounds.map((rnd) => (
          <div
            key={rnd.roundNumber}
            className="diorama-card !p-6 !bg-[#1E2024]/95 border-2 border-[#27272A] hover:border-[#D97706]/70 shadow-[6px_6px_0px_#0D0E11] flex flex-col justify-between"
          >
            <div>
              {/* Round Header Badge */}
              <div className="flex items-center justify-between gap-2 border-b border-[#27272A] pb-3 mb-4">
                <span className="font-mono text-xs font-bold text-[#D97706] uppercase tracking-wider">
                  Round 0{rnd.roundNumber} //
                </span>
                <span className="font-mono text-xs font-bold text-[#EA580C] px-2 py-0.5 rounded bg-[#121316] border border-[#EA580C]/30">
                  {rnd.points} PTS
                </span>
              </div>

              {/* Icon & Title */}
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-lg bg-[#121316] border border-[#27272A]">
                  {rnd.roundNumber === 1 ? (
                    <Mic className="w-5 h-5 text-[#D97706]" />
                  ) : rnd.roundNumber === 2 ? (
                    <MessageSquare className="w-5 h-5 text-[#EA580C]" />
                  ) : (
                    <Sparkles className="w-5 h-5 text-[#48A842]" />
                  )}
                </div>
                <div>
                  <h3 className="font-serif font-black text-xl text-[#F4F1EA]">
                    {rnd.name}
                  </h3>
                  <span className="font-mono text-[10px] text-[#A1A1AA] uppercase">
                    {rnd.formatType}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed mb-4">
                {rnd.description}
              </p>
            </div>

            <div>
              {/* Special Rule for Round 3: No PPT, No Notes */}
              {rnd.roundNumber === 3 && (
                <div className="p-3 rounded-lg bg-[#0D0E11]/90 border border-dashed border-[#EF4444]/50 mb-3 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#EF4444] shrink-0 mt-0.5" />
                  <div className="text-[11px] text-[#EF4444] font-mono leading-tight">
                    <strong>Strict Attic Rule:</strong> Strictly NO PowerPoint, written notes, or internet access during prep or delivery.
                  </div>
                </div>
              )}

              {/* Round Duration Bar */}
              <div className="pt-3 border-t border-[#27272A] flex items-center justify-between font-mono text-[11px] text-[#D97706]">
                <span>Stage Duration:</span>
                <strong className="text-[#F4F1EA]">{rnd.duration}</strong>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 3. SAMPLE DEBATE MOTION FLIP-DECK                             */}
      {/* ------------------------------------------------------------- */}
      <div className="diorama-card !p-6 sm:!p-10 !bg-[#1E2024] border-2 border-dashed border-[#D97706]/60 shadow-[8px_8px_0px_#0D0E11] mb-20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#27272A]">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-[#D97706] mb-1 flex items-center gap-1.5">
              <Volume2 className="w-4 h-4 text-[#EA580C]" />
              <span>Round 2 Arena Dossier</span>
            </div>
            <h3 className="font-serif font-black text-2xl text-[#F4F1EA]">
              Sample Debate <span className="text-[#EA580C]">Motion Deck</span>
            </h3>
          </div>

          {/* Stance Selector */}
          <div className="flex items-center gap-2 p-1 rounded-lg bg-[#121316] border border-[#27272A]">
            <button
              onClick={() => setMotionStance('FOR')}
              className={`px-3 py-1 rounded font-mono text-xs transition-all ${
                motionStance === 'FOR'
                  ? 'bg-[#48A842] text-[#F4F1EA] font-bold shadow-[2px_2px_0px_#0D0E11]'
                  : 'text-[#A1A1AA] hover:text-[#F4F1EA]'
              }`}
            >
              Affirmative (FOR)
            </button>
            <button
              onClick={() => setMotionStance('AGAINST')}
              className={`px-3 py-1 rounded font-mono text-xs transition-all ${
                motionStance === 'AGAINST'
                  ? 'bg-[#DC2626] text-[#F4F1EA] font-bold shadow-[2px_2px_0px_#0D0E11]'
                  : 'text-[#A1A1AA] hover:text-[#F4F1EA]'
              }`}
            >
              Opposition (AGAINST)
            </button>
          </div>
        </div>

        {/* Motion Selector Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-6">
          {finalWordData.sampleDebateMotions.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedMotionIdx(idx)}
              className={`p-2.5 rounded-lg diorama-card text-center font-mono text-xs transition-all cursor-pointer ${
                selectedMotionIdx === idx
                  ? '!bg-[#27272A] border-2 border-[#D97706] text-[#F4F1EA] shadow-[3px_3px_0px_#0D0E11] -translate-y-0.5'
                  : '!bg-[#121316] text-[#A1A1AA] hover:text-[#F4F1EA] border border-[#27272A]'
              }`}
            >
              Motion 0{idx + 1}
            </button>
          ))}
        </div>

        {/* Selected Motion Card Display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedMotionIdx + motionStance}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="p-6 rounded-xl bg-[#121316] border border-[#27272A] relative"
          >
            <div className="font-mono text-xs text-[#EA580C] uppercase tracking-wider mb-2">
              Motion 0{selectedMotionIdx + 1} Under Deliberation //
            </div>

            <blockquote className="font-serif font-black text-xl sm:text-2xl text-[#F4F1EA] leading-relaxed italic border-l-4 border-[#D97706] pl-4 my-4">
              "{activeMotion}"
            </blockquote>

            {/* Strategic Stance Cue */}
            <div className="mt-4 pt-4 border-t border-[#27272A] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
              <div className="text-[#A1A1AA]">
                Assigned Stance: <strong className={motionStance === 'FOR' ? 'text-[#48A842]' : 'text-[#EF4444]'}>
                  {motionStance === 'FOR' ? 'Defend the Motion (Affirmative)' : 'Refute & Cross-Examine (Negative)'}
                </strong>
              </div>
              <span className="text-[#D97706]">
                3 min opening → 2 min rebuttal → 2 min judge cross-exam
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 4. ATTIC AWARDS & SCORING DOSSIER                             */}
      {/* ------------------------------------------------------------- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Scoring Criteria Breakdown */}
        <div className="diorama-card !p-6 sm:!p-8 !bg-[#1E2024]/90 border border-[#27272A] shadow-[6px_6px_0px_#0D0E11] space-y-4">
          <div className="flex items-center gap-2 border-b border-[#27272A] pb-3">
            <BookOpen className="w-5 h-5 text-[#D97706]" />
            <h4 className="font-serif font-black text-xl text-[#F4F1EA]">
              Evaluation Criteria Breakdown
            </h4>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div className="p-3 rounded bg-[#121316] border border-[#27272A] space-y-1">
              <strong className="text-[#D97706] block">Round 1 — Your Take (30 pts):</strong>
              <ul className="text-[11px] text-[#A1A1AA] list-disc list-inside space-y-0.5">
                {finalWordData.judgingCriteria.round1.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </div>
            <div className="p-3 rounded bg-[#121316] border border-[#27272A] space-y-1">
              <strong className="text-[#EA580C] block">Round 2 — The Other Side (40 pts):</strong>
              <ul className="text-[11px] text-[#A1A1AA] list-disc list-inside space-y-0.5">
                {finalWordData.judgingCriteria.round2.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </div>
            <div className="p-3 rounded bg-[#121316] border border-[#27272A] space-y-1">
              <strong className="text-[#48A842] block">Round 3 — The Unwritten (30 pts):</strong>
              <ul className="text-[11px] text-[#A1A1AA] list-disc list-inside space-y-0.5">
                {finalWordData.judgingCriteria.round3.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </div>
          </div>
        </div>

        {/* 4 Award Categories */}
        <div className="diorama-card !p-6 sm:!p-8 !bg-[#1E2024]/90 border border-[#27272A] shadow-[6px_6px_0px_#0D0E11] flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 border-b border-[#27272A] pb-3 mb-4">
              <Award className="w-5 h-5 text-[#EA580C]" />
              <h4 className="font-serif font-black text-xl text-[#F4F1EA]">
                The Attic Laurels // 4 Awards
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {finalWordData.awards.map((awardName, i) => (
                <div
                  key={i}
                  className="p-3 rounded-lg bg-[#121316] border border-[#D97706]/40 flex items-center gap-2.5 font-mono text-xs text-[#F4F1EA]"
                >
                  <span className="text-[#EA580C] font-bold">🏆</span>
                  <span>{awardName}</span>
                </div>
              ))}
            </div>

            <p className="text-xs text-[#A1A1AA] leading-relaxed">
              Every speaker is evaluated by experienced debate adjudicators and communication scholars across all three rounds. Non-elimination ensures equal time on the podium.
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-[#27272A] flex justify-end">
            <a
              href="#register"
              className="craft-button !py-2.5 !px-5 text-xs uppercase tracking-wider inline-flex items-center gap-1.5"
            >
              <span>Register as Solo Orator</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
