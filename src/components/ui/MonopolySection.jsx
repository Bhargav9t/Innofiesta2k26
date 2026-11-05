import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Users,
  Award,
  ChevronRight,
  Globe,
  Scale,
  Layers,
  Flame,
} from 'lucide-react';
import { innoQuestData } from '../../data/innofiestaData';

export default function MonopolySection() {
  const [activeTab, setActiveTab] = useState('rounds'); // 'rounds' | 'sdgs' | 'chaos' | 'rubric'
  const [selectedSdg, setSelectedSdg] = useState(innoQuestData.sdgProblemStatements[0].id);
  const [activeStakeholderTab, setActiveStakeholderTab] = useState('A'); // 'A' | 'B'
  const [selectedConstraintIdx, setSelectedConstraintIdx] = useState(0);

  const activeSdgData = innoQuestData.sdgProblemStatements.find((s) => s.id === selectedSdg);
  const activeConstraint = innoQuestData.wheelOfChaosConstraints[selectedConstraintIdx];

  const tabs = [
    { id: 'rounds', label: '3-Round Sprint Arc', icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'sdgs', label: '10 UN SDG Squares & Stakeholders', icon: <Globe className="w-3.5 h-3.5" /> },
    { id: 'chaos', label: 'Wheel of Chaos (10 Constraints)', icon: <Flame className="w-3.5 h-3.5" /> },
    { id: 'rubric', label: '100-Pt Evaluation Rubric', icon: <Scale className="w-3.5 h-3.5" /> },
  ];

  return (
    <section id="monopoly" className="relative min-h-screen py-24 px-4 sm:px-8 md:px-16 max-w-7xl mx-auto z-20 pointer-events-auto flex flex-col justify-center">
      {/* Invisible anchor target for #innoquest */}
      <div id="innoquest" className="absolute -top-24 left-0" />

      {/* ------------------------------------------------------------- */}
      {/* 1. SECTION HEADER BANNER (Glassmorphic)                       */}
      {/* ------------------------------------------------------------- */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14161B]/80 border border-[#C2410C]/40 text-[#D97706] font-mono text-xs uppercase tracking-widest mb-3 shadow-[2px_2px_0px_#0D0E11] backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#EA580C] lamp-filament-flicker" />
            <span>Act I & II // AB Ground 6m×6m Canvas</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-black text-[#F4F1EA] leading-tight">
            Inno<span className="text-[#EA580C]">Quest</span>
            <span className="ml-3 text-sm sm:text-base font-mono font-normal text-[#A1A1AA] block sm:inline">
              (formerly Innovation Monopoly)
            </span>
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#A1A1AA] max-w-2xl font-sans">
            Strategy, Product Refinement & Ideathon. Teams of 3–4 roll jumbo foam dice on a 6m×6m UN SDG canvas, adapt to the central spinning Wheel of Chaos, and deliver an ad pitch showcase with zero eliminations.
          </p>
        </div>

        {/* Venue & Non-Elimination Callout Badges */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="diorama-card !py-2 !px-3.5 !bg-[#14161B]/75 border border-[#EA580C]/40 shadow-[3px_3px_0px_#0D0E11] backdrop-blur-md">
            <div className="font-mono text-[9px] text-[#EA580C] uppercase tracking-wider font-bold">
              Venue
            </div>
            <div className="font-mono text-xs text-[#F4F1EA]">
              AB Ground (Floor Canvas)
            </div>
          </div>

          <div className="diorama-card !py-2 !px-3.5 !bg-[#14161B]/75 border border-[#48A842]/40 shadow-[3px_3px_0px_#0D0E11] backdrop-blur-md">
            <div className="font-mono text-[9px] text-[#48A842] uppercase tracking-wider font-bold">
              Cohort Model
            </div>
            <div className="font-mono text-xs text-[#F4F1EA]">
              Teams of 3–4 • Non-Elimination
            </div>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 2. INTERACTIVE SUB-NAVIGATION TABS                            */}
      {/* ------------------------------------------------------------- */}
      <div className="flex flex-wrap items-center gap-2 mb-6 p-1.5 rounded-2xl bg-[#0D0E11]/80 backdrop-blur-xl border border-white/10 w-fit shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-2 px-3.5 py-2 rounded-xl font-mono text-xs transition-all cursor-pointer ${
                isActive
                  ? 'text-[#F4F1EA] font-bold shadow-[2px_2px_0px_#0D0E11]'
                  : 'text-[#A1A1AA] hover:text-[#F4F1EA]'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="innoquest-active-tab"
                  className="absolute inset-0 rounded-xl bg-[#C2410C] -z-10"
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
        {/* TAB 1: 3-ROUND SPRINT ARC */}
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
              {innoQuestData.rounds.map((rnd) => (
                <div
                  key={rnd.roundNumber}
                  className="diorama-card !p-5 !bg-[#14161B]/75 backdrop-blur-md border border-white/10 hover:border-[#EA580C] shadow-[4px_4px_0px_#0D0E11] flex flex-col justify-between"
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3 mb-3">
                      <span className="font-mono text-xs font-bold text-[#D97706] uppercase tracking-wider">
                        Round 0{rnd.roundNumber} //
                      </span>
                      <span className="font-mono text-xs font-bold text-[#EA580C] px-2 py-0.5 rounded-lg bg-[#0D0E11]/70 border border-[#EA580C]/30">
                        {rnd.points} PTS
                      </span>
                    </div>

                    <h4 className="font-serif font-black text-xl text-[#F4F1EA]">
                      {rnd.name}
                    </h4>
                    <div className="font-mono text-[11px] text-[#A1A1AA] uppercase mt-0.5 mb-3">
                      {rnd.timing}
                    </div>

                    <p className="text-xs text-[#A1A1AA] leading-relaxed mb-4">
                      {rnd.description}
                    </p>
                  </div>

                  {/* Rubric Points */}
                  <div className="pt-3 border-t border-dashed border-white/10 space-y-1">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-[#EA580C] block mb-1">
                      Deliverable & Scoring Breakdown:
                    </span>
                    {rnd.rubric.map((r, rIdx) => (
                      <div key={rIdx} className="text-[11px] text-[#F4F1EA]/80 flex items-center gap-1.5">
                        <span className="text-[#EA580C]">▸</span> {r}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Core Values / Objectives Strip */}
            <div className="diorama-card !p-5 !bg-[#14161B]/75 backdrop-blur-md border border-[#C2410C]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-[#EA580C] shrink-0" />
                <div className="text-xs text-[#F4F1EA]/90 leading-relaxed font-sans">
                  <strong className="text-[#EA580C] uppercase font-mono block">Zero Virtual Money & 100% Non-Elimination:</strong>
                  Points are awarded for stakeholder empathy, verified real-world data proof, Wheel of Chaos adaptation, and technical architecture defense.
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 2: 10 UN SDG SQUARES & STAKEHOLDERS */}
        {activeTab === 'sdgs' && (
          <motion.div
            key="tab-sdgs"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {/* 10 SDG Buttons Scroller */}
            <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2">
              {innoQuestData.sdgProblemStatements.map((sdg) => {
                const isSelected = selectedSdg === sdg.id;
                return (
                  <button
                    key={sdg.id}
                    onClick={() => setSelectedSdg(sdg.id)}
                    className={`p-2.5 rounded-xl diorama-card text-center transition-all cursor-pointer ${
                      isSelected
                        ? '!bg-[#1E212B]/90 border-2 border-[#EA580C] shadow-[3px_3px_0px_#0D0E11] -translate-y-0.5'
                        : '!bg-[#14161B]/70 border border-white/10 hover:border-[#C2410C]/60'
                    }`}
                  >
                    <div className="font-mono text-xs font-bold text-[#EA580C]">
                      SDG {sdg.sdgNumber}
                    </div>
                    <div className="font-serif text-[10px] font-black text-[#F4F1EA] truncate mt-0.5">
                      {sdg.sdgName}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected SDG Detail with Dual Stakeholders */}
            {activeSdgData && (
              <div className="diorama-card !p-6 sm:!p-8 !bg-[#14161B]/80 backdrop-blur-md border border-[#C2410C]/50 shadow-[6px_6px_0px_#0D0E11]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded bg-[#C2410C] text-[#F4F1EA] font-mono text-xs font-bold shadow-[2px_2px_0px_#0D0E11]">
                      UN SDG {activeSdgData.sdgNumber}: {activeSdgData.sdgName}
                    </span>
                    <span className="font-serif font-black text-lg text-[#F4F1EA]">
                      {activeSdgData.title}
                    </span>
                  </div>

                  {/* Stakeholder A / B Toggle */}
                  <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#0D0E11]/80 border border-white/10">
                    <button
                      onClick={() => setActiveStakeholderTab('A')}
                      className={`px-3 py-1 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                        activeStakeholderTab === 'A'
                          ? 'bg-[#EA580C] text-[#F4F1EA] font-bold shadow-[2px_2px_0px_#0D0E11]'
                          : 'text-[#A1A1AA] hover:text-[#F4F1EA]'
                      }`}
                    >
                      Stakeholder A: {activeSdgData.stakeholderA.name}
                    </button>
                    <button
                      onClick={() => setActiveStakeholderTab('B')}
                      className={`px-3 py-1 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                        activeStakeholderTab === 'B'
                          ? 'bg-[#EA580C] text-[#F4F1EA] font-bold shadow-[2px_2px_0px_#0D0E11]'
                          : 'text-[#A1A1AA] hover:text-[#F4F1EA]'
                      }`}
                    >
                      Stakeholder B: {activeSdgData.stakeholderB.name}
                    </button>
                  </div>
                </div>

                {/* Selected Stakeholder Detail */}
                <div className="p-5 rounded-xl bg-[#0D0E11]/60 border border-white/10 space-y-3">
                  {activeStakeholderTab === 'A' ? (
                    <div>
                      <div className="flex items-center gap-2 font-mono text-xs text-[#D97706] mb-1">
                        <Users className="w-4 h-4 text-[#EA580C]" />
                        <span className="font-bold">{activeSdgData.stakeholderA.role} — {activeSdgData.stakeholderA.name}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#F4F1EA]/90 leading-relaxed font-sans">
                        "{activeSdgData.stakeholderA.scenario}"
                      </p>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-center gap-2 font-mono text-xs text-[#D97706] mb-1">
                        <Users className="w-4 h-4 text-[#EA580C]" />
                        <span className="font-bold">{activeSdgData.stakeholderB.role} — {activeSdgData.stakeholderB.name}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#F4F1EA]/90 leading-relaxed font-sans">
                        "{activeSdgData.stakeholderB.scenario}"
                      </p>
                    </div>
                  )}

                  <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs text-[#A1A1AA] font-mono">
                    <span>Deliverable: Project Passport Section 1 Verification</span>
                    <span className="text-[#48A842]">● Validated Real-World Case Study</span>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* TAB 3: WHEEL OF CHAOS (10 CONSTRAINTS) */}
        {activeTab === 'chaos' && (
          <motion.div
            key="tab-chaos"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {/* 10 Constraint Pills */}
            <div className="flex flex-wrap gap-2">
              {innoQuestData.wheelOfChaosConstraints.map((c, idx) => (
                <button
                  key={c.number}
                  onClick={() => setSelectedConstraintIdx(idx)}
                  className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                    selectedConstraintIdx === idx
                      ? 'bg-[#EA580C] text-[#F4F1EA] font-bold shadow-[2px_2px_0px_#0D0E11]'
                      : 'bg-[#14161B]/70 text-[#A1A1AA] hover:text-[#F4F1EA] border border-white/5'
                  }`}
                >
                  Spin #{c.number}: {c.title.split('/')[0].trim()}
                </button>
              ))}
            </div>

            {/* Selected Constraint Card */}
            {activeConstraint && (
              <div className="diorama-card !p-6 sm:!p-8 !bg-[#14161B]/80 backdrop-blur-md border border-[#EA580C]/40 shadow-[6px_6px_0px_#0D0E11]">
                <div className="flex items-center gap-3 border-b border-white/10 pb-4 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#EA580C]/20 border border-[#EA580C]/40 flex items-center justify-center text-[#EA580C] font-mono font-bold text-sm">
                    #{activeConstraint.number}
                  </div>
                  <div>
                    <span className="font-mono text-xs text-[#D97706] uppercase tracking-wider block">
                      Wheel of Chaos Constraint // Round 2 Compounding Injection
                    </span>
                    <h4 className="font-serif font-black text-xl text-[#F4F1EA]">
                      {activeConstraint.title}
                    </h4>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#F4F1EA]/90 leading-relaxed font-sans mb-6">
                  {activeConstraint.desc}
                </p>

                <div className="p-4 rounded-xl bg-[#0D0E11]/60 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-[#A1A1AA]">
                  <div>
                    <strong className="text-[#EA580C]">Round 2 Protocol:</strong> Spin #1 occurs in Hour 1; Spin #2 occurs in Hour 2.
                  </div>
                  <div className="text-[#48A842]">
                    Includes 90-Second Bazaar Speed Trades
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* TAB 4: 100-POINT OFFICIAL RUBRIC */}
        {activeTab === 'rubric' && (
          <motion.div
            key="tab-rubric"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="diorama-card !p-6 sm:!p-8 !bg-[#14161B]/80 backdrop-blur-md border border-white/10 shadow-[6px_6px_0px_#0D0E11]"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4 mb-6">
              <div>
                <h4 className="font-serif font-black text-xl sm:text-2xl text-[#F4F1EA]">
                  InnoQuest 100-Point Evaluation Rubric
                </h4>
                <span className="font-mono text-xs text-[#A1A1AA]">
                  Structured transparent scoring: Round 1 (20 Pts) + Round 2 (40 Pts) + Round 3 (40 Pts)
                </span>
              </div>
              <div className="font-mono font-bold text-sm text-[#EA580C] px-3 py-1 rounded-lg bg-[#0D0E11]/70 border border-[#C2410C]/40">
                TOTAL: 100 POINTS
              </div>
            </div>

            <div className="space-y-3">
              {innoQuestData.judgingRubric.map((rubric, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-[#0D0E11]/60 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-[#D97706] font-bold">
                        {rubric.phase}
                      </span>
                    </div>
                    <strong className="text-sm font-serif text-[#F4F1EA] block">{rubric.criterion}</strong>
                    <p className="text-[11px] text-[#A1A1AA]">{rubric.description}</p>
                  </div>

                  <div className="font-mono font-black text-xl text-[#EA580C] shrink-0 self-end sm:self-center">
                    {rubric.points} <span className="text-xs text-[#A1A1AA] font-normal">pts</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Awards Callout */}
            <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 font-mono text-xs text-[#D97706]">
                <Award className="w-4 h-4 text-[#EA580C]" />
                <span>Honors: Overall Winner & Runner-up, Best Chaos Wheel Adaptation, Best Bazaar Collaborator</span>
              </div>

              <a
                href="#register"
                className="craft-button !py-2.5 !px-5 text-xs uppercase tracking-wider inline-flex items-center gap-1.5"
              >
                <span>Register for InnoQuest</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
