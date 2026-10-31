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
    { name: 'Simultaneous Hazards', icon: <Zap className="w-4 h-4 text-[#EF4444]" />, desc: 'Multiple concurrent failure states triggered across physical zones.' },
    { name: 'Sensor Telemetry Failure', icon: <Radio className="w-4 h-4 text-[#EA580C]" />, desc: 'Sensors dropping offline, open-circuit faults, or stuck high/low.' },
    { name: 'Sudden Power Grid Glitch', icon: <Activity className="w-4 h-4 text-[#D97706]" />, desc: 'Instantaneous drop to battery backup while actuators are under mechanical load.' },
    { name: 'Abnormal / Conflicting Inputs', icon: <Sliders className="w-4 h-4 text-[#48A842]" />, desc: 'Conflicting sensor readings (e.g. high thermal spike vs clean optical sensor).' },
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
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D1512]/80 border border-[#48A842]/40 text-[#48A842] font-mono text-xs uppercase tracking-widest mb-3 shadow-[2px_2px_0px_#0D0E11] backdrop-blur-md">
            <Terminal className="w-3.5 h-3.5 text-[#48A842]" />
            <span>Act IV // The Subterranean Lab Bunker</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-black text-[#F4F1EA] leading-tight">
            Sim-Crash <span className="text-[#48A842]">Safety Control</span>
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#A1A1AA] max-w-xl font-sans">
            Design. Simulate. Survive. Code state-machine logic for mission-critical safety automation and survive real-time disaster crash injections.
          </p>
        </div>

        {/* Simulator Policy Badges */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="diorama-card !py-2 !px-3.5 !bg-[#0D1512]/75 border border-[#48A842]/40 shadow-[3px_3px_0px_#0D0E11] backdrop-blur-md">
            <div className="font-mono text-[9px] text-[#48A842] uppercase tracking-wider font-bold">
              100% Simulation
            </div>
            <div className="font-mono text-xs text-[#F4F1EA]">
              Zero Hardware Required
            </div>
          </div>

          <div className="diorama-card !py-2 !px-3.5 !bg-[#0D1512]/75 border border-[#EA580C]/40 shadow-[3px_3px_0px_#0D0E11] backdrop-blur-md">
            <div className="font-mono text-[9px] text-[#EA580C] uppercase tracking-wider font-bold">
              Team Size
            </div>
            <div className="font-mono text-xs text-[#F4F1EA]">
              3–5 Systems Engineers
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
                  layoutId="simcrash-active-tab"
                  className="absolute inset-0 rounded-xl bg-[#2D7336] -z-10"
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
                        ? 'bg-[#48A842] text-[#0D0E11] font-bold shadow-[2px_2px_0px_#0D0E11]'
                        : 'bg-[#0D1512]/70 text-[#A1A1AA] hover:text-[#F4F1EA] border border-[#48A842]/20'
                    }`}
                  >
                    Sys 0{sIdx + 1}: {sys.title?.split(' ')[0] || `Sys ${sIdx + 1}`}
                  </button>
                );
              })}
            </div>

            {/* Selected System Blueprint Card */}
            {activeSystem && (
              <div className="diorama-card !p-6 sm:!p-8 !bg-[#0D1512]/80 backdrop-blur-md border border-[#48A842]/40 shadow-[6px_6px_0px_#0D0E11]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#48A842]/20 pb-4 mb-4">
                  <div>
                    <span className="font-mono text-xs text-[#48A842] uppercase tracking-wider block mb-1">
                      Mission Blueprint 0{selectedSystemIdx + 1} // {activeSystem.domain}
                    </span>
                    <h3 className="font-serif font-black text-xl sm:text-2xl text-[#F4F1EA]">
                      {activeSystem.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-[#EA580C] px-3 py-1 rounded bg-[#0D0E11]/70 border border-[#EA580C]/30 w-fit">
                    Simulation Platform: Wokwi / Tinkercad
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed mb-6">
                  {activeSystem.context}
                </p>

                {/* State Machine Transition Flow */}
                {activeSystem.stateMachineStates && activeSystem.stateMachineStates.length > 0 && (
                  <div className="p-4 rounded-xl bg-[#0D0E11]/70 border border-[#48A842]/20 mb-6">
                    <div className="font-mono text-xs text-[#48A842] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5 text-[#48A842]" />
                      <span>State Machine Transition Sequence:</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                      {activeSystem.stateMachineStates.map((st, i) => (
                        <React.Fragment key={st}>
                          <span className="px-2.5 py-1 rounded-md bg-[#141C16] border border-[#48A842]/40 text-[#48A842] font-bold">
                            {st}
                          </span>
                          {i < activeSystem.stateMachineStates.length - 1 && (
                            <span className="text-[#A1A1AA]">→</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                )}

                {/* Sensors & Actuators Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeSystem.sensors && activeSystem.sensors.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-[#0D0E11]/60 border border-white/5 space-y-1.5">
                      <strong className="font-mono text-xs uppercase text-[#D97706] block">
                        Required Sensor Inputs:
                      </strong>
                      <div className="flex flex-wrap gap-1.5">
                        {activeSystem.sensors.map((sn) => (
                          <span key={sn} className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#14161B] text-[#F4F1EA] border border-white/10">
                            {sn}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeSystem.actuators && activeSystem.actuators.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-[#0D0E11]/60 border border-white/5 space-y-1.5">
                      <strong className="font-mono text-xs uppercase text-[#EA580C] block">
                        Target Actuators & Indicators:
                      </strong>
                      <div className="flex flex-wrap gap-1.5">
                        {activeSystem.actuators.map((ac) => (
                          <span key={ac} className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#14161B] text-[#F4F1EA] border border-white/10">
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
              {simCrashData.rounds.map((rnd) => (
                <div
                  key={rnd.roundNumber}
                  className="diorama-card !p-5 !bg-[#0D1512]/75 backdrop-blur-md border border-white/10 hover:border-[#48A842]/70 shadow-[4px_4px_0px_#0D0E11] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3 mb-3">
                      <span className="font-mono text-xs font-bold text-[#48A842] uppercase tracking-wider">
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
                      {rnd.focus} • {rnd.duration}
                    </div>

                    <p className="text-xs text-[#A1A1AA] leading-relaxed mb-4">
                      {rnd.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-dashed border-white/10 space-y-1">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-[#48A842] block mb-1">
                      Milestone Focus:
                    </span>
                    <div className="font-mono text-xs text-[#F4F1EA]">
                      {rnd.focus}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 4 Injected Hazard Scenarios Strip */}
            <div className="diorama-card !p-5 !bg-[#0D1512]/75 backdrop-blur-md border border-[#EA580C]/30 shadow-[4px_4px_0px_#0D0E11]">
              <div className="font-mono text-xs uppercase tracking-widest text-[#EA580C] font-bold mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-[#EA580C]" />
                <span>Round 03 Judge-Injected Crash Scenarios</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {crashScenarios.map((cs) => (
                  <div key={cs.name} className="p-3 rounded-lg bg-[#0D0E11]/60 border border-white/5 space-y-1">
                    <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#F4F1EA]">
                      {cs.icon}
                      <span>{cs.name}</span>
                    </div>
                    <p className="text-[11px] text-[#A1A1AA] leading-snug">
                      {cs.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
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
            className="diorama-card !p-6 sm:!p-8 !bg-[#0D1512]/80 backdrop-blur-md border border-white/10 shadow-[6px_6px_0px_#0D0E11]"
          >
            <div className="flex items-center gap-2 mb-6">
              <Award className="w-5 h-5 text-[#48A842]" />
              <h3 className="font-serif font-black text-xl sm:text-2xl text-[#F4F1EA]">
                SimCrash Hackathon Guidelines
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="p-4 rounded-xl bg-[#0D0E11]/60 border border-white/5 space-y-2">
                <div className="font-mono text-xs uppercase text-[#48A842] font-bold">
                  01 // Simulation Environments
                </div>
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  Teams may utilize Wokwi, Tinkercad Circuits, Proteus, or Python SimPy. No physical microcontroller or soldering iron is needed.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#0D0E11]/60 border border-white/5 space-y-2">
                <div className="font-mono text-xs uppercase text-[#EA580C] font-bold">
                  02 // Judge Crash Injection
                </div>
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  In Round 3, evaluators inject real-time edge faults into the simulated inputs. Points are awarded for fail-safe fallback and recovery.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#0D0E11]/60 border border-white/5 space-y-2">
                <div className="font-mono text-xs uppercase text-[#D97706] font-bold">
                  03 // Team Structure
                </div>
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  Teams of 3–5 undergraduate or postgraduate engineers. Interdisciplinary collaboration (Embedded, Software, Safety) is strongly recommended.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="font-mono text-xs text-[#48A842]">
                100% Non-Elimination • Full mentoring and cloud compute sandbox access included
              </div>
              <a
                href="#register"
                className="craft-button !py-2.5 !px-5 text-xs uppercase tracking-wider inline-flex items-center gap-1.5"
              >
                <span>Register for SimCrash</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
