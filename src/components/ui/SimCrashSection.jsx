import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Terminal,
  AlertTriangle,
  Zap,
  Activity,
  Award,
  ChevronRight,
  Radio,
  Sliders,
  Layers,
  ShieldAlert,
} from 'lucide-react';
import { simCrashData } from '../../data/innofiestaData';

export default function SimCrashSection() {
  const [activeTab, setActiveTab] = useState('blueprints'); // 'blueprints' | 'gauntlet' | 'specs'
  const [selectedSystemIdx, setSelectedSystemIdx] = useState(0);

  const activeSystem = simCrashData.problemStatements[selectedSystemIdx];

  const crashScenarios = [
    { name: 'Simultaneous Hazards', icon: <Zap className="w-4 h-4 text-[#D4FF00]" />, desc: 'Multiple concurrent failure states triggered across physical zones.' },
    { name: 'Sensor Telemetry Failure', icon: <Radio className="w-4 h-4 text-[#D4FF00]" />, desc: 'Sensors dropping offline, open-circuit faults, or stuck high/low.' },
    { name: 'Sudden Power Grid Glitch', icon: <Activity className="w-4 h-4 text-[#D4FF00]" />, desc: 'Instantaneous drop to battery backup while actuators are under mechanical load.' },
    { name: 'Abnormal / Conflicting Inputs', icon: <Sliders className="w-4 h-4 text-[#D4FF00]" />, desc: 'Conflicting sensor readings (e.g. high thermal spike vs clean optical sensor).' },
  ];

  const tabs = [
    { id: 'blueprints', label: '8 Safety Blueprints', icon: <Terminal className="w-3.5 h-3.5" /> },
    { id: 'gauntlet', label: '3-Round Gauntlet & Hazards', icon: <ShieldAlert className="w-3.5 h-3.5" /> },
    { id: 'specs', label: 'Track Specifications', icon: <Layers className="w-3.5 h-3.5" /> },
  ];

  return (
    <section id="simcrash" className="relative min-h-screen py-24 px-4 sm:px-8 md:px-16 max-w-7xl mx-auto z-20 pointer-events-auto flex flex-col justify-center">
      {/* ------------------------------------------------------------- */}
      {/* 1. SECTION HEADER BANNER                                      */}
      {/* ------------------------------------------------------------- */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full clay-pill text-[#D4FF00] font-mono text-xs uppercase tracking-widest mb-3 border border-[#D4FF00]/30">
            <Terminal className="w-3.5 h-3.5 text-[#D4FF00]" />
            <span>Act IV // F09 Subterranean Engineering Bunker</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-black text-[#F8FAFC] leading-tight">
            SIM-CRASH <span className="text-[#D4FF00]">Safety Control</span>
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#94A3B8] max-w-xl font-sans">
            Design. Simulate. Survive. Code state-machine logic for mission-critical safety automation across Mech, EEE, ECE & CSE, and survive real-time disaster crash injections.
          </p>
        </motion.div>

        {/* Simulator Policy Badges */}
        <motion.div
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center gap-3"
        >
          <div className="clay-card !py-2.5 !px-4 border border-[#D4FF00]/20">
            <div className="font-mono text-[9px] text-[#D4FF00] uppercase tracking-wider font-bold">
              100% Simulation
            </div>
            <div className="font-mono text-xs text-[#F8FAFC]">
              Zero Hardware Required (F09)
            </div>
          </div>

          <div className="clay-card !py-2.5 !px-4 border border-[#D4FF00]/20">
            <div className="font-mono text-[9px] text-[#D4FF00] uppercase tracking-wider font-bold">
              Team Size
            </div>
            <div className="font-mono text-xs text-[#F8FAFC]">
              Teams of 3–4 • Non-Elimination
            </div>
          </div>
        </motion.div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 2. INTERACTIVE SUB-NAVIGATION TABS (Claymorphic)              */}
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
                  ? 'text-[#0B0C10] font-bold shadow-[2px_2px_0px_#0B0C10]'
                  : 'text-[#94A3B8] hover:text-[#FFFFFF]'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="simcrash-active-tab"
                  className="absolute inset-0 rounded-xl bg-[#D4FF00] -z-10 shadow-[0_2px_12px_rgba(212,255,0,0.35)]"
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
        {/* TAB 1: 8 SAFETY SYSTEM BLUEPRINTS */}
        {activeTab === 'blueprints' && (
          <motion.div
            key="tab-blueprints"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {/* 8 Systems Horizontal Scroller / Tabs */}
            <div className="flex flex-wrap gap-2">
              {simCrashData.problemStatements.map((sys, sIdx) => {
                const isSelected = selectedSystemIdx === sIdx;
                return (
                  <button
                    key={sys.id || sIdx}
                    onClick={() => setSelectedSystemIdx(sIdx)}
                    className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#D4FF00] text-[#0B0C10] font-bold shadow-[2px_2px_0px_#0B0C10]'
                        : 'bg-[#141A10]/80 text-[#94A3B8] hover:text-[#FFFFFF] border border-[#D4FF00]/20'
                    }`}
                  >
                    Sys 0{sIdx + 1}: {sys.title?.split(' ')[0] || `Sys ${sIdx + 1}`}
                  </button>
                );
              })}
            </div>

            {/* Selected System Blueprint Card */}
            {activeSystem && (
              <div className="clay-card !p-6 sm:!p-8 border border-[#D4FF00]/25">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4 mb-4">
                  <div>
                    <span className="font-mono text-xs text-[#D4FF00] uppercase tracking-wider block mb-1 font-bold">
                      Mission Blueprint 0{selectedSystemIdx + 1} // {activeSystem.domain}
                    </span>
                    <h3 className="font-serif font-black text-xl sm:text-2xl text-[#F8FAFC]">
                      {activeSystem.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-[#D4FF00] px-3 py-1 rounded bg-[#0B0C10]/80 border border-[#D4FF00]/30 w-fit">
                    Simulation Platform: Wokwi / Tinkercad
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed mb-6">
                  {activeSystem.context}
                </p>

                {/* State Machine Transition Flow */}
                {activeSystem.stateMachineStates && activeSystem.stateMachineStates.length > 0 && (
                  <div className="p-4 rounded-xl bg-[#0B0C10]/80 border border-[#D4FF00]/25 mb-6">
                    <div className="font-mono text-xs text-[#D4FF00] uppercase tracking-wider mb-2 flex items-center gap-1.5 font-bold">
                      <Activity className="w-3.5 h-3.5 text-[#D4FF00]" />
                      <span>State Machine Transition Sequence:</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                      {activeSystem.stateMachineStates.map((st, i) => (
                        <React.Fragment key={st}>
                          <span className="px-2.5 py-1 rounded-md bg-[#16200F] border border-[#D4FF00]/40 text-[#D4FF00] font-bold">
                            {st}
                          </span>
                          {i < activeSystem.stateMachineStates.length - 1 && (
                            <span className="text-[#94A3B8]">→</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                )}

                {/* Sensors & Actuators Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeSystem.sensors && activeSystem.sensors.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-[#0B0C10]/70 border border-white/5 space-y-1.5">
                      <strong className="font-mono text-xs uppercase text-[#D4FF00] block">
                        Required Sensor Inputs:
                      </strong>
                      <div className="flex flex-wrap gap-1.5">
                        {activeSystem.sensors.map((sn) => (
                          <span key={sn} className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#14131B] text-[#F8FAFC] border border-white/10">
                            {sn}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeSystem.actuators && activeSystem.actuators.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-[#0B0C10]/70 border border-white/5 space-y-1.5">
                      <strong className="font-mono text-xs uppercase text-[#D4FF00] block">
                        Target Actuators & Indicators:
                      </strong>
                      <div className="flex flex-wrap gap-1.5">
                        {activeSystem.actuators.map((ac) => (
                          <span key={ac} className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#14131B] text-[#F8FAFC] border border-white/10">
                            {ac}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* TAB 2: 3-ROUND GAUNTLET & CRASH SCENARIOS */}
        {activeTab === 'gauntlet' && (
          <motion.div
            key="tab-gauntlet"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {/* 3 Rounds */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {simCrashData.rounds.map((rnd, rIdx) => (
                <motion.div
                  key={rnd.roundNumber}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: rIdx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="clay-card !p-5 flex flex-col justify-between border border-[#D4FF00]/20"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3 mb-3">
                      <span className="font-mono text-xs font-bold text-[#D4FF00] uppercase tracking-wider">
                        Round 0{rnd.roundNumber} //
                      </span>
                      <span className="font-mono text-xs font-bold text-[#D4FF00] px-2 py-0.5 rounded-lg bg-[#0B0C10]/80 border border-[#D4FF00]/30">
                        {rnd.points} PTS
                      </span>
                    </div>

                    <h4 className="font-serif font-black text-xl text-[#F8FAFC]">
                      {rnd.name}
                    </h4>
                    <div className="font-mono text-[11px] text-[#94A3B8] uppercase mt-0.5 mb-3">
                      {rnd.focus} • {rnd.duration}
                    </div>

                    <p className="text-xs text-[#94A3B8] leading-relaxed mb-4">
                      {rnd.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-dashed border-white/10 space-y-1">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-[#D4FF00] block mb-1">
                      Milestone Focus:
                    </span>
                    <div className="font-mono text-xs text-[#F8FAFC]">
                      {rnd.focus}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* 4 Injected Hazard Scenarios Strip */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="clay-card !p-5"
            >
              <div className="font-mono text-xs uppercase tracking-widest text-[#D4FF00] font-bold mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-[#D4FF00]" />
                <span>Round 03 Judge-Injected Crash Scenarios</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {crashScenarios.map((cs, cIdx) => (
                  <motion.div
                    key={cs.name}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: 0.35 + cIdx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="p-3 rounded-lg bg-[#0B0C10]/70 border border-white/5 space-y-1"
                  >
                    <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#F8FAFC]">
                      {cs.icon}
                      <span>{cs.name}</span>
                    </div>
                    <p className="text-[11px] text-[#94A3B8] leading-snug">
                      {cs.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* TAB 3: TRACK SPECIFICATIONS */}
        {activeTab === 'specs' && (
          <motion.div
            key="tab-specs"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="clay-card !p-6 sm:!p-8 border border-[#D4FF00]/25"
          >
            <div className="flex items-center gap-2 mb-6">
              <Award className="w-5 h-5 text-[#D4FF00]" />
              <h3 className="font-serif font-black text-xl sm:text-2xl text-[#F8FAFC]">
                SIM-CRASH Hackathon Guidelines
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="p-4 rounded-xl bg-[#0B0C10]/70 border border-white/5 space-y-2">
                <div className="font-mono text-xs uppercase text-[#D4FF00] font-bold">
                  01 // Simulation Environments
                </div>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  Teams may utilize Wokwi, Tinkercad Circuits, Proteus, or Python SimPy. No physical microcontroller or soldering iron is needed.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#0B0C10]/70 border border-white/5 space-y-2">
                <div className="font-mono text-xs uppercase text-[#D4FF00] font-bold">
                  02 // Judge Crash Injection
                </div>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  In Round 3, evaluators inject real-time edge faults into the simulated inputs. Points are awarded for fail-safe fallback and recovery.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#0B0C10]/70 border border-white/5 space-y-2">
                <div className="font-mono text-xs uppercase text-[#D4FF00] font-bold">
                  03 // Team Structure
                </div>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  Teams of 3–4 participants (maximum 4 per team) across Mech, EEE, ECE, and CSE streams. 100% non-elimination.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="font-mono text-xs text-[#D4FF00]">
                100% Non-Elimination • Full mentoring and cloud compute sandbox access included
              </div>
              <a
                href="#register"
                className="craft-button !py-2.5 !px-5 text-xs uppercase tracking-wider inline-flex items-center gap-1.5"
              >
                <span>Register for SIM-CRASH</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
