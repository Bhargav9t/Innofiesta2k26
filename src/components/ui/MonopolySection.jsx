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
import { rolexData } from '../../data/innofiestaData';

export default function MonopolySection() {
  const [activeTab, setActiveTab] = useState('rounds'); // 'rounds' | 'sdgs' | 'chaos' | 'rubric'
  const [selectedSdg, setSelectedSdg] = useState(rolexData.sdgProblemStatements[0].id);
  const [activeStakeholderTab, setActiveStakeholderTab] = useState('A'); // 'A' | 'B'
  const [selectedConstraintIdx, setSelectedConstraintIdx] = useState(0);

  const activeSdgData = rolexData.sdgProblemStatements.find((s) => s.id === selectedSdg);
  const activeConstraint = rolexData.wheelOfChaosConstraints[selectedConstraintIdx];

  const tabs = [
    { id: 'rounds', label: '3-Round Sprint Arc', icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'sdgs', label: '10 UN SDG Squares & Stakeholders', icon: <Globe className="w-3.5 h-3.5" /> },
    { id: 'chaos', label: 'Wheel of Chaos (10 Constraints)', icon: <Flame className="w-3.5 h-3.5" /> },
    { id: 'rubric', label: '100-Pt Evaluation Rubric', icon: <Scale className="w-3.5 h-3.5" /> },
  ];

  return (
    <section id="monopoly" className="relative min-h-screen py-24 px-4 sm:px-8 md:px-16 max-w-7xl mx-auto z-20 pointer-events-auto flex flex-col justify-center">
      {/* Invisible anchor targets for #rolex, #innoquest, #monopoly */}
      <div id="rolex" className="absolute -top-24 left-0" />
      <div id="innoquest" className="absolute -top-24 left-0" />

      {/* ------------------------------------------------------------- */}
      {/* 1. SECTION HEADER BANNER (Glassmorphic)                       */}
      {/* ------------------------------------------------------------- */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full clay-pill text-[#F04820] font-mono text-xs uppercase tracking-widest mb-3">
            <span className="w-2 h-2 rounded-full bg-[#F04820] lamp-filament-flicker" />
            <span>Act I & II // AB Ground 6m×6m Canvas</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-black text-[#F8FAFC] leading-tight">
            RO<span className="bg-gradient-to-r from-[#F04820] via-[#C82038] to-[#9F1239] bg-clip-text text-transparent">LEX</span>
            <span className="ml-3 text-sm sm:text-base font-mono font-normal text-[#94A3B8] block sm:inline">
              (Roll. Learn. Explore. — formerly Innovation Monopoly)
            </span>
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#94A3B8] max-w-2xl font-sans">
            Draft. Spin. Pitch. Teams of 3–4 roll jumbo foam dice on a 6m×6m UN SDG canvas, adapt to the central spinning Wheel of Chaos, and deliver an ad pitch showcase with zero eliminations.
          </p>
        </motion.div>

        {/* Venue & Non-Elimination Callout Badges */}
        <motion.div
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center gap-3"
        >
          <div className="clay-card !py-2.5 !px-4">
            <div className="font-mono text-[9px] text-[#F04820] uppercase tracking-wider font-bold">
              Venue
            </div>
            <div className="font-mono text-xs text-[#F8FAFC]">
              AB Ground (Floor Canvas)
            </div>
          </div>

          <div className="clay-card-teal !py-2.5 !px-4">
            <div className="font-mono text-[9px] text-[#0A9574] uppercase tracking-wider font-bold">
              Cohort Model
            </div>
            <div className="font-mono text-xs text-[#F8FAFC]">
              Teams of 3–4 • Non-Elimination
            </div>
          </div>
        </motion.div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 2. INTERACTIVE SUB-NAVIGATION TABS (Claymorphic)            */}
      {/* ------------------------------------------------------------- */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-wrap items-center gap-2 mb-6 p-2 rounded-2xl clay-inset w-fit"
      >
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
                  layoutId="rolex-active-tab"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#F04820] to-[#C82038] -z-10 shadow-[0_2px_12px_rgba(240,72,32,0.3)]"
                  transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                />
              )}
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </motion.div>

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
              {rolexData.rounds.map((rnd, rIdx) => (
                <motion.div
                  key={rnd.roundNumber}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: rIdx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="clay-card !p-5 flex flex-col justify-between"
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3 mb-3">
                      <span className="font-mono text-xs font-bold text-[#F04820] uppercase tracking-wider">
                        Round 0{rnd.roundNumber} //
                      </span>
                      <span className="font-mono text-xs font-bold text-[#F04820] px-2 py-0.5 rounded-lg bg-[#0B0C10]/80 border border-[#F04820]/40">
                        {rnd.points} PTS
                      </span>
                    </div>

                    <h4 className="font-serif font-black text-xl text-[#F8FAFC]">
                      {rnd.name}
                    </h4>
                    <div className="font-mono text-[11px] text-[#94A3B8] uppercase mt-0.5 mb-3">
                      {rnd.timing}
                    </div>

                    <p className="text-xs text-[#94A3B8] leading-relaxed mb-4">
                      {rnd.description}
                    </p>
                  </div>

                  {/* Rubric Points */}
                  <div className="pt-3 border-t border-dashed border-white/10 space-y-1">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-[#F04820] block mb-1">
                      Deliverable & Scoring Breakdown:
                    </span>
                    {rnd.rubric.map((r, subIdx) => (
                      <div key={subIdx} className="text-[11px] text-[#F8FAFC]/85 flex items-center gap-1.5">
                        <span className="text-[#C82038]">▸</span> {r}
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Core Values / Objectives Strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="clay-card !p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-[#F04820] shrink-0" />
                <div className="text-xs text-[#F8FAFC]/90 leading-relaxed font-sans">
                  <strong className="text-[#F04820] uppercase font-mono block">Zero Virtual Money & 100% Non-Elimination:</strong>
                  Points are awarded for stakeholder empathy, verified real-world data proof, Wheel of Chaos adaptation, and technical architecture defense.
                </div>
              </div>
            </motion.div>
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
              {rolexData.sdgProblemStatements.map((sdg) => {
                const isSelected = selectedSdg === sdg.id;
                return (
                  <button
                    key={sdg.id}
                    onClick={() => setSelectedSdg(sdg.id)}
                    className={`p-2.5 rounded-xl diorama-card text-center transition-all cursor-pointer ${
                      isSelected
                        ? '!bg-[#1E1724]/90 border-2 border-[#F04820] shadow-[3px_3px_0px_#0B0C10] -translate-y-0.5'
                        : '!bg-[#14131B]/70 border border-white/10 hover:border-[#C82038]/60'
                    }`}
                  >
                    <div className="font-mono text-xs font-bold text-[#F04820]">
                      SDG {sdg.sdgNumber}
                    </div>
                    <div className="font-serif text-[10px] font-black text-[#F8FAFC] truncate mt-0.5">
                      {sdg.sdgName}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected SDG Detail with Dual Stakeholders */}
            {activeSdgData && (
              <div className="clay-card !p-6 sm:!p-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded bg-[#C82038] text-[#FFF1F2] font-mono text-xs font-bold shadow-[2px_2px_0px_#0B0C10]">
                      UN SDG {activeSdgData.sdgNumber}: {activeSdgData.sdgName}
                    </span>
                    <span className="font-serif font-black text-lg text-[#F8FAFC]">
                      {activeSdgData.title}
                    </span>
                  </div>

                  {/* Stakeholder A / B Toggle */}
                  <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#0B0C10]/85 border border-white/10">
                    <button
                      onClick={() => setActiveStakeholderTab('A')}
                      className={`px-3 py-1 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                        activeStakeholderTab === 'A'
                          ? 'bg-[#F04820] text-[#FFF1F2] font-bold shadow-[2px_2px_0px_#0B0C10]'
                          : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                      }`}
                    >
                      Stakeholder A: {activeSdgData.stakeholderA.name}
                    </button>
                    <button
                      onClick={() => setActiveStakeholderTab('B')}
                      className={`px-3 py-1 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                        activeStakeholderTab === 'B'
                          ? 'bg-[#F04820] text-[#FFF1F2] font-bold shadow-[2px_2px_0px_#0B0C10]'
                          : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                      }`}
                    >
                      Stakeholder B: {activeSdgData.stakeholderB.name}
                    </button>
                  </div>
                </div>

                {/* Selected Stakeholder Detail */}
                <div className="p-5 rounded-xl bg-[#0B0C10]/70 border border-white/10 space-y-3">
                  {activeStakeholderTab === 'A' ? (
                    <div>
                      <div className="flex items-center gap-2 font-mono text-xs text-[#F04820] mb-1">
                        <Users className="w-4 h-4 text-[#F04820]" />
                        <span className="font-bold">{activeSdgData.stakeholderA.role} — {activeSdgData.stakeholderA.name}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#F8FAFC]/90 leading-relaxed font-sans">
                        "{activeSdgData.stakeholderA.scenario}"
                      </p>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-center gap-2 font-mono text-xs text-[#F04820] mb-1">
                        <Users className="w-4 h-4 text-[#F04820]" />
                        <span className="font-bold">{activeSdgData.stakeholderB.role} — {activeSdgData.stakeholderB.name}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#F8FAFC]/90 leading-relaxed font-sans">
                        "{activeSdgData.stakeholderB.scenario}"
                      </p>
                    </div>
                  )}

                  <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs text-[#94A3B8] font-mono">
                    <span>Deliverable: Project Passport Section 1 Verification</span>
                    <span className="text-[#0A9574] font-semibold">● Validated Real-World Case Study</span>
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
              {rolexData.wheelOfChaosConstraints.map((c, idx) => (
                <button
                  key={c.number}
                  onClick={() => setSelectedConstraintIdx(idx)}
                  className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                    selectedConstraintIdx === idx
                      ? 'bg-gradient-to-r from-[#F04820] to-[#C82038] text-[#FFF1F2] font-bold shadow-[2px_2px_0px_#0B0C10]'
                      : 'bg-[#14131B]/70 text-[#94A3B8] hover:text-[#F8FAFC] border border-white/5'
                  }`}
                >
                  Spin #{c.number}: {c.title.split('/')[0].trim()}
                </button>
              ))}
            </div>

            {/* Selected Constraint Card */}
            {activeConstraint && (
              <div className="clay-card !p-6 sm:!p-8">
                <div className="flex items-center gap-3 border-b border-white/10 pb-4 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#F04820]/15 border border-[#F04820]/40 flex items-center justify-center text-[#F04820] font-mono font-bold text-sm">
                    #{activeConstraint.number}
                  </div>
                  <div>
                    <span className="font-mono text-xs text-[#F04820] uppercase tracking-wider block font-semibold">
                      Wheel of Chaos Constraint // Round 2 Compounding Injection
                    </span>
                    <h4 className="font-serif font-black text-xl text-[#F8FAFC]">
                      {activeConstraint.title}
                    </h4>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#F8FAFC]/90 leading-relaxed font-sans mb-6">
                  {activeConstraint.desc}
                </p>

                <div className="p-4 rounded-xl bg-[#0B0C10]/70 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-[#94A3B8]">
                  <div>
                    <strong className="text-[#F04820]">Round 2 Protocol:</strong> Spin #1 occurs in Hour 1; Spin #2 occurs in Hour 2.
                  </div>
                  <div className="text-[#0A9574] font-semibold">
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
            className="clay-card !p-6 sm:!p-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4 mb-6">
              <div>
                <h4 className="font-serif font-black text-xl sm:text-2xl text-[#F8FAFC]">
                  Rolex 100-Point Evaluation Rubric
                </h4>
                <span className="font-mono text-xs text-[#94A3B8]">
                  Structured transparent scoring: Round 1 (20 Pts) + Round 2 (40 Pts) + Round 3 (40 Pts)
                </span>
              </div>
              <div className="font-mono font-bold text-sm text-[#F04820] px-3 py-1 rounded-lg bg-[#0B0C10]/80 border border-[#C82038]/40">
                TOTAL: 100 POINTS
              </div>
            </div>

            <div className="space-y-3">
              {rolexData.judgingRubric.map((rubric, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-[#0B0C10]/70 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-[#F04820] font-bold">
                        {rubric.phase}
                      </span>
                    </div>
                    <strong className="text-sm font-serif text-[#F8FAFC] block">{rubric.criterion}</strong>
                    <p className="text-[11px] text-[#94A3B8]">{rubric.description}</p>
                  </div>

                  <div className="font-mono font-black text-xl text-[#F04820] shrink-0 self-end sm:self-center">
                    {rubric.points} <span className="text-xs text-[#94A3B8] font-normal">pts</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Awards Callout */}
            <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 font-mono text-xs text-[#F04820]">
                <Award className="w-4 h-4 text-[#F04820]" />
                <span>Honors: Overall Winner & Runners-up, Best Chaos Wheel Adaptation, Best Collaborators, Most Creative Commercial Skit</span>
              </div>

              <a
                href="/register"
                className="craft-button !py-2.5 !px-5 text-xs uppercase tracking-wider inline-flex items-center gap-1.5"
              >
                <span>Register for Rolex</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
