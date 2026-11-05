import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageSquare,
  Award,
  AlertTriangle,
  ChevronRight,
  Layers,
  Flame,
} from 'lucide-react';
import { finalWordData } from '../../data/innofiestaData';

export default function FinalWordSection() {
  const [activeTab, setActiveTab] = useState('rounds'); // 'rounds' | 'debate' | 'awards'
  const [selectedMotionIdx, setSelectedMotionIdx] = useState(0);
  const [motionStance, setMotionStance] = useState('FOR'); // 'FOR' | 'AGAINST'

  const activeMotionText =
    finalWordData.sampleDebateMotions[selectedMotionIdx] ||
    finalWordData.sampleDebateMotions[0];

  const tabs = [
    { id: 'rounds', label: '3-Round Progression', icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'debate', label: 'Debate Motions Arena', icon: <MessageSquare className="w-3.5 h-3.5" /> },
    { id: 'awards', label: 'Award Honors', icon: <Award className="w-3.5 h-3.5" /> },
  ];

  const getRoundCriteria = (roundNumber) => {
    if (roundNumber === 1) return finalWordData.judgingCriteria?.round1 || [];
    if (roundNumber === 2) return finalWordData.judgingCriteria?.round2 || [];
    return finalWordData.judgingCriteria?.round3 || [];
  };

  return (
    <section id="final-word" className="relative min-h-screen py-24 px-4 sm:px-8 md:px-16 max-w-7xl mx-auto z-20 pointer-events-auto flex flex-col justify-center">
      {/* ------------------------------------------------------------- */}
      {/* 1. SECTION HEADER BANNER                                      */}
      {/* ------------------------------------------------------------- */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14131B]/80 border border-[#C82038]/40 text-[#F04820] font-mono text-xs uppercase tracking-widest mb-3 shadow-[2px_2px_0px_#0B0C10] backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#F04820] lamp-filament-flicker" />
            <span>Act III // F04 / G04 Solo Parlor</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-black text-[#F8FAFC] leading-tight">
            The Final <span className="bg-gradient-to-r from-[#C82038] via-[#9F1239] to-[#881337] bg-clip-text text-transparent">Word</span>
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#94A3B8] max-w-xl font-sans">
            Speak. Challenge. Create. A rising individual rhetorical arc from prepared speeches, to solo debate cross-examinations, to improvised crisis narratives.
          </p>
        </div>

        {/* Solo Arena Policy Badges */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="diorama-card !py-2 !px-3.5 !bg-[#14131B]/80 border border-[#9F1239]/50 shadow-[3px_3px_0px_#0B0C10] backdrop-blur-md">
            <div className="font-mono text-[9px] text-[#F04820] uppercase tracking-wider font-bold">
              Individual Track
            </div>
            <div className="font-mono text-xs text-[#F8FAFC]">
              Solo Orator Arena (F04/G04)
            </div>
          </div>

          <div className="diorama-card !py-2 !px-3.5 !bg-[#14131B]/80 border border-[#0A9574]/40 shadow-[3px_3px_0px_#0B0C10] backdrop-blur-md">
            <div className="font-mono text-[9px] text-[#0A9574] uppercase tracking-wider font-bold">
              Non-Elimination
            </div>
            <div className="font-mono text-xs text-[#F8FAFC]">
              All Speakers in All 3 Rounds
            </div>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 2. INTERACTIVE SUB-NAVIGATION TABS                            */}
      {/* ------------------------------------------------------------- */}
      <div className="flex flex-wrap items-center gap-2 mb-6 p-1.5 rounded-2xl bg-[#0B0C10]/85 backdrop-blur-xl border border-white/10 w-fit shadow-[0_4px_20px_rgba(0,0,0,0.6)]">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-2 px-3.5 py-2 rounded-xl font-mono text-xs transition-all cursor-pointer ${
                isActive
                  ? 'text-[#FFF1F2] font-bold shadow-[2px_2px_0px_#0B0C10]'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="finalword-active-tab"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#C82038] to-[#9F1239] -z-10 shadow-[0_2px_12px_rgba(200,32,56,0.3)]"
                  transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                />
              )}
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 3. TAB CONTENT PANELS                                         */}
      {/* ------------------------------------------------------------- */}
      <AnimatePresence mode="wait">
        {/* TAB 1: 3-ROUND PROGRESSION ARC */}
        {activeTab === 'rounds' && (
          <motion.div
            key="tab-rounds"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {finalWordData.rounds.map((rnd) => {
                const criteriaList = getRoundCriteria(rnd.roundNumber);
                const isRound3 = rnd.roundNumber === 3;

                return (
                  <div
                    key={rnd.roundNumber}
                    className="diorama-card !p-5 !bg-[#14131B]/80 backdrop-blur-md border border-white/10 hover:border-[#C82038]/70 shadow-[4px_4px_0px_#0B0C10] flex flex-col justify-between"
                  >
                    <div>
                      {/* Round Header Badge */}
                      <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3 mb-3">
                        <span className="font-mono text-xs font-bold text-[#F04820] uppercase tracking-wider">
                          Round 0{rnd.roundNumber} //
                        </span>
                        <span className="font-mono text-xs font-bold text-[#F04820] px-2 py-0.5 rounded-lg bg-[#0B0C10]/80 border border-[#C82038]/40">
                          {rnd.points} PTS
                        </span>
                      </div>

                      <h4 className="font-serif font-black text-xl text-[#F8FAFC]">
                        {rnd.name}
                      </h4>
                      <div className="font-mono text-[11px] text-[#94A3B8] uppercase mt-0.5 mb-3">
                        {rnd.formatType} • {rnd.duration}
                      </div>

                      <p className="text-xs text-[#94A3B8] leading-relaxed mb-4">
                        {rnd.description}
                      </p>

                      {/* Strict No-Aid Alert Callout for Round 3 */}
                      {isRound3 && (
                        <div className="p-3 rounded-lg bg-[#0B0C10]/80 border-l-2 border-[#F04820] text-[11px] text-[#F04820] flex items-start gap-2 mb-3">
                          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#F04820]" />
                          <span>
                            <strong>Strict Arena Rule:</strong> Strictly no PowerPoint, written notes, or internet access.
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Criteria Checklist */}
                    {criteriaList.length > 0 && (
                      <div className="pt-3 border-t border-dashed border-white/10 space-y-1">
                        <span className="font-mono text-[9px] uppercase tracking-wider text-[#C82038] block mb-1">
                          Scoring Focus:
                        </span>
                        {criteriaList.map((crit, cIdx) => (
                          <div key={cIdx} className="text-[11px] text-[#F8FAFC]/85 flex items-center gap-1.5">
                            <span className="text-[#C82038]">▸</span> {crit}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* TAB 2: DEBATE MOTIONS ARENA */}
        {activeTab === 'debate' && (
          <motion.div
            key="tab-debate"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="diorama-card !p-6 sm:!p-8 !bg-[#14131B]/85 backdrop-blur-md border border-[#C82038]/40 shadow-[6px_6px_0px_#0B0C10]"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4 mb-6">
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-[#F04820] mb-1">
                  Cross-Examination Motion Deck
                </div>
                <h3 className="font-serif font-black text-xl sm:text-2xl text-[#F8FAFC]">
                  Interactive Debate Stance Simulator
                </h3>
              </div>

              {/* Stance Selector Switch */}
              <div className="flex items-center gap-2 p-1 rounded-xl bg-[#0B0C10]/85 border border-white/10">
                <button
                  onClick={() => setMotionStance('FOR')}
                  className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                    motionStance === 'FOR'
                      ? 'bg-[#0A9574] text-[#FFF1F2] shadow-[2px_2px_0px_#0B0C10]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  Speaking FOR (Affirmative)
                </button>
                <button
                  onClick={() => setMotionStance('AGAINST')}
                  className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                    motionStance === 'AGAINST'
                      ? 'bg-[#C82038] text-[#FFF1F2] shadow-[2px_2px_0px_#0B0C10]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  Speaking AGAINST (Opposition)
                </button>
              </div>
            </div>

            {/* Motion Selector Pills */}
            <div className="flex flex-wrap gap-2 mb-6">
              {finalWordData.sampleDebateMotions.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedMotionIdx(idx)}
                  className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                    selectedMotionIdx === idx
                      ? 'bg-gradient-to-r from-[#C82038] to-[#9F1239] text-[#FFF1F2] font-bold shadow-[2px_2px_0px_#0B0C10]'
                      : 'bg-[#0B0C10]/70 text-[#94A3B8] hover:text-[#F8FAFC] border border-white/5'
                  }`}
                >
                  Motion 0{idx + 1}
                </button>
              ))}
            </div>

            {/* Selected Motion Card */}
            <div className="p-5 rounded-xl bg-[#0B0C10]/70 border border-white/10 space-y-4">
              <div className="flex items-start gap-3">
                <Flame className="w-5 h-5 text-[#F04820] shrink-0 mt-0.5" />
                <div>
                  <span className="font-mono text-xs text-[#F04820] uppercase tracking-wider block mb-1">
                    Official House Motion 0{selectedMotionIdx + 1} //
                  </span>
                  <h4 className="font-serif font-black text-lg sm:text-xl text-[#F8FAFC] leading-snug">
                    "{activeMotionText}"
                  </h4>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-[#14131B]/80 border-l-4 border-[#C82038] text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                <strong className="text-[#F8FAFC] font-mono text-xs uppercase block mb-1">
                  {motionStance === 'FOR' ? 'Affirmative Stance Key Thrust:' : 'Opposition Stance Counter-Challenge:'}
                </strong>
                {motionStance === 'FOR'
                  ? `Focus on systemic equity, practical precedents, long-term societal resilience, and factual evidence backing the affirmative position.`
                  : `Steel-man alternative frameworks, highlight unintended consequences, ethical tradeoffs, and expose hidden assumptions in the motion.`}
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 3: AWARD HONORS */}
        {activeTab === 'awards' && (
          <motion.div
            key="tab-awards"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="diorama-card !p-6 sm:!p-8 !bg-[#14131B]/85 backdrop-blur-md border border-white/10 shadow-[6px_6px_0px_#0B0C10]"
          >
            <div className="flex items-center gap-2 mb-6">
              <Award className="w-5 h-5 text-[#F04820]" />
              <h3 className="font-serif font-black text-xl sm:text-2xl text-[#F8FAFC]">
                Distinguished Rhetorical Citations
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {finalWordData.awards.map((awardTitle, aIdx) => (
                <div
                  key={aIdx}
                  className="p-4 rounded-xl bg-[#0B0C10]/70 border border-white/5 space-y-2"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#9F1239]/20 border border-[#9F1239]/40 flex items-center justify-center text-[#F04820]">
                    <Award className="w-4 h-4" />
                  </div>
                  <h4 className="font-serif font-black text-base text-[#F8FAFC]">
                    {awardTitle}
                  </h4>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">
                    Awarded by the jury panel based on cumulative round performance, rhetorical poise, and spontaneous critical reasoning.
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="font-mono text-xs text-[#C82038]">
                Solo track • No prior debate credentials required • Open to all college years
              </div>
              <a
                href="#register"
                className="craft-button !py-2.5 !px-5 text-xs uppercase tracking-wider inline-flex items-center gap-1.5"
              >
                <span>Register as Solo Orator</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
