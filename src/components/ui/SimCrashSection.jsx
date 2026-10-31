import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Terminal,
  Cpu,
  AlertTriangle,
  Zap,
  Activity,
  Award,
  ChevronRight,
  Radio,
  Sliders,
} from 'lucide-react';
import { simCrashData } from '../../data/innofiestaData';

export default function SimCrashSection() {
  const [selectedSystemIdx, setSelectedSystemIdx] = useState(0);

  const activeSystem = simCrashData.problemStatements[selectedSystemIdx];

  const crashScenarios = [
    { name: 'Simultaneous Hazards', icon: <Zap className="w-4 h-4 text-[#EF4444]" />, desc: 'Multiple concurrent failure states triggered across physical zones.' },
    { name: 'Sensor Telemetry Failure', icon: <Radio className="w-4 h-4 text-[#EA580C]" />, desc: 'Sensors dropping offline, open-circuit faults, or stuck high/low.' },
    { name: 'Sudden Power Grid Glitch', icon: <Activity className="w-4 h-4 text-[#D97706]" />, desc: 'Instantaneous drop to battery backup while actuators are under mechanical load.' },
    { name: 'Abnormal / Conflicting Inputs', icon: <Sliders className="w-4 h-4 text-[#48A842]" />, desc: 'Conflicting sensor readings (e.g. high thermal spike vs clean optical sensor).' },
  ];

  return (
    <section id="simcrash" className="relative py-28 px-6 md:px-16 lg:px-24 max-w-7xl mx-auto z-20 pointer-events-auto">
      {/* ------------------------------------------------------------- */}
      {/* 1. SECTION HEADER BANNER                                      */}
      {/* ------------------------------------------------------------- */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E2024] border border-[#48A842]/40 text-[#48A842] font-mono text-xs uppercase tracking-widest mb-3 shadow-[2px_2px_0px_#0D0E11]">
            <Terminal className="w-3.5 h-3.5 text-[#48A842]" />
            <span>Act IV // The Subterranean Lab Bunker</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-black text-[#F4F1EA] leading-tight">
            Sim-Crash <span className="text-[#48A842]">Safety Control</span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#A1A1AA] max-w-xl font-sans">
            Design. Simulate. Survive. Code state-machine logic for mission-critical safety automation and survive real-time disaster crash injections.
          </p>
        </div>

        {/* Simulator Policy Badges */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="diorama-card !py-2.5 !px-4 !bg-[#121316] border border-[#48A842]/40 shadow-[3px_3px_0px_#0D0E11]">
            <div className="font-mono text-[10px] text-[#48A842] uppercase tracking-wider font-bold">
              100% Simulation
            </div>
            <div className="font-mono text-xs text-[#F4F1EA]">
              Zero Hardware Required
            </div>
          </div>

          <div className="diorama-card !py-2.5 !px-4 !bg-[#121316] border border-[#EA580C]/40 shadow-[3px_3px_0px_#0D0E11]">
            <div className="font-mono text-[10px] text-[#EA580C] uppercase tracking-wider font-bold">
              Team Size
            </div>
            <div className="font-mono text-xs text-[#F4F1EA]">
              3–5 Systems Engineers
            </div>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 2. THREE-ROUND HACKATHON GAUNTLET                            */}
      {/* ------------------------------------------------------------- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {simCrashData.rounds.map((rnd) => (
          <div
            key={rnd.roundNumber}
            className="diorama-card !p-6 !bg-[#1E2024]/95 border-2 border-[#27272A] hover:border-[#48A842]/70 shadow-[6px_6px_0px_#0D0E11] flex flex-col justify-between"
          >
            <div>
              {/* Round Header Badge */}
              <div className="flex items-center justify-between gap-2 border-b border-[#27272A] pb-3 mb-4">
                <span className="font-mono text-xs font-bold text-[#48A842] uppercase tracking-wider">
                  Round 0{rnd.roundNumber} //
                </span>
                <span className="font-mono text-xs font-bold text-[#EA580C] px-2 py-0.5 rounded bg-[#121316] border border-[#EA580C]/30">
                  {rnd.points} PTS
                </span>
              </div>

              {/* Title & Focus */}
              <div className="mb-3">
                <h3 className="font-serif font-black text-xl text-[#F4F1EA]">
                  {rnd.name}
                </h3>
                <span className="font-mono text-[11px] text-[#D97706] font-semibold mt-0.5 block">
                  // {rnd.focus}
                </span>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed mb-4">
                {rnd.description}
              </p>
            </div>

            {/* Score Sub-Breakdown for Round 3 */}
            {rnd.scoreBreakdown ? (
              <div className="pt-3 border-t border-[#27272A] space-y-1 font-mono text-[10px] text-[#48A842]">
                <div className="flex justify-between">
                  <span>Hazard Resilience:</span>
                  <strong>{rnd.scoreBreakdown.hazardResilience} pts</strong>
                </div>
                <div className="flex justify-between">
                  <span>Conflicting Sensors:</span>
                  <strong>{rnd.scoreBreakdown.conflictingSensorsHandling} pts</strong>
                </div>
                <div className="flex justify-between">
                  <span>Fail-safe Execution:</span>
                  <strong>{rnd.scoreBreakdown.failSafeExecution} pts</strong>
                </div>
              </div>
            ) : (
              <div className="pt-3 border-t border-[#27272A] flex items-center justify-between font-mono text-[11px] text-[#A1A1AA]">
                <span>Evaluation Type:</span>
                <strong className="text-[#F4F1EA]">Baseline Verification</strong>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 3. FOUR JUDGE-INJECTED CRASH SCENARIOS                        */}
      {/* ------------------------------------------------------------- */}
      <div className="diorama-card !p-6 sm:!p-8 !bg-[#1E2024]/90 border border-[#27272A] shadow-[6px_6px_0px_#0D0E11] mb-20">
        <div className="flex items-center gap-2 border-b border-[#27272A] pb-3 mb-6">
          <AlertTriangle className="w-5 h-5 text-[#EF4444]" />
          <h3 className="font-serif font-black text-xl sm:text-2xl text-[#F4F1EA]">
            Round 3 Live Crash Injections // 4 Adversarial Vectors
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {crashScenarios.map((cs) => (
            <div
              key={cs.name}
              className="p-4 rounded-xl bg-[#121316] border border-[#27272A] space-y-2"
            >
              <div className="flex items-center gap-2">
                {cs.icon}
                <strong className="font-serif text-sm text-[#F4F1EA]">{cs.name}</strong>
              </div>
              <p className="text-[11px] text-[#A1A1AA] leading-relaxed">
                {cs.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 4. INTERACTIVE 8-TAB SAFETY SYSTEM BLUEPRINT SELECTOR         */}
      {/* ------------------------------------------------------------- */}
      <div className="diorama-card !p-6 sm:!p-10 !bg-[#1E2024] border-2 border-dashed border-[#48A842]/60 shadow-[8px_8px_0px_#0D0E11] mb-20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#27272A]">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-[#48A842] mb-1 flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-[#48A842]" />
              <span>Engineering Systems Catalog</span>
            </div>
            <h3 className="font-serif font-black text-2xl text-[#F4F1EA]">
              8 Mission-Critical <span className="text-[#48A842]">Safety Blueprints</span>
            </h3>
          </div>

          <span className="font-mono text-xs text-[#D97706]">
            Select domain to view I/O matrix & state transitions
          </span>
        </div>

        {/* 8 System Selector Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 mb-8">
          {simCrashData.problemStatements.map((prob, idx) => (
            <button
              key={prob.id}
              onClick={() => setSelectedSystemIdx(idx)}
              className={`p-2.5 rounded-lg diorama-card text-center transition-all cursor-pointer ${
                selectedSystemIdx === idx
                  ? '!bg-[#27272A] border-2 border-[#48A842] text-[#F4F1EA] shadow-[3px_3px_0px_#0D0E11] -translate-y-0.5'
                  : '!bg-[#121316] text-[#A1A1AA] hover:text-[#F4F1EA] border border-[#27272A]'
              }`}
            >
              <div className="font-mono text-[10px] text-[#48A842] font-bold">SYS 0{prob.number}</div>
              <div className="font-mono text-[10px] truncate mt-0.5 text-[#F4F1EA]">
                {prob.title.split(' ')[1] || 'System'}
              </div>
            </button>
          ))}
        </div>

        {/* Active System Blueprint Display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSystem.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* System Header Card */}
            <div className="p-5 rounded-xl bg-[#121316] border border-[#27272A] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="px-2.5 py-0.5 rounded bg-[#48A842]/20 border border-[#48A842]/40 text-[#48A842] font-mono text-xs font-bold">
                  SYSTEM 0{activeSystem.number} // {activeSystem.domain}
                </span>
                <h4 className="font-serif font-black text-2xl text-[#F4F1EA] mt-2">
                  {activeSystem.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1.5 leading-relaxed max-w-3xl">
                  {activeSystem.context}
                </p>
              </div>
            </div>

            {/* Inputs & Outputs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Sensors / Inputs */}
              <div className="p-4 rounded-xl bg-[#121316] border border-[#EA580C]/30 space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs text-[#EA580C] font-bold uppercase">
                  <Radio className="w-4 h-4" />
                  <span>Input Sensors & Signals ({activeSystem.sensors.length})</span>
                </div>
                <ul className="space-y-1.5 font-mono text-xs text-[#F4F1EA]/90">
                  {activeSystem.sensors.map((sensor, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-2 bg-[#1E2024]/60 p-2 rounded border border-[#27272A]">
                      <span className="text-[#EA580C] font-bold">▸</span>
                      <span>{sensor}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actuators / Outputs */}
              <div className="p-4 rounded-xl bg-[#121316] border border-[#48A842]/30 space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs text-[#48A842] font-bold uppercase">
                  <Cpu className="w-4 h-4" />
                  <span>Safety Output Actuators ({activeSystem.actuators.length})</span>
                </div>
                <ul className="space-y-1.5 font-mono text-xs text-[#F4F1EA]/90">
                  {activeSystem.actuators.map((actuator, aIdx) => (
                    <li key={aIdx} className="flex items-start gap-2 bg-[#1E2024]/60 p-2 rounded border border-[#27272A]">
                      <span className="text-[#48A842] font-bold">▸</span>
                      <span>{actuator}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* State Machine Transition Pipeline */}
            <div className="p-4 rounded-xl bg-[#121316] border border-[#27272A] space-y-3">
              <strong className="font-mono text-xs uppercase text-[#D97706] block">
                State Machine Transition Sequence:
              </strong>
              <div className="flex flex-wrap items-center gap-2">
                {activeSystem.stateMachineStates.map((stateName, stIdx) => (
                  <React.Fragment key={stIdx}>
                    <span className="px-3 py-1.5 rounded-lg bg-[#1E2024] border border-[#48A842]/40 font-mono text-xs text-[#F4F1EA] shadow-[2px_2px_0px_#0D0E11]">
                      {stateName}
                    </span>
                    {stIdx < activeSystem.stateMachineStates.length - 1 && (
                      <span className="text-[#EA580C] font-mono font-bold text-xs">→</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Live Crash Injection Challenges */}
            <div className="p-4 rounded-xl bg-[#C2410C]/10 border border-dashed border-[#C2410C]/60 space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs text-[#EA580C] font-bold uppercase">
                <AlertTriangle className="w-4 h-4" />
                <span>Round 3 Injected Crash Scenarios (Jury Stress Tests):</span>
              </div>
              <ul className="space-y-1.5 text-xs text-[#F4F1EA] font-sans">
                {activeSystem.crashChallenges.map((challenge, cIdx) => (
                  <li key={cIdx} className="flex items-start gap-2">
                    <span className="text-[#EA580C] font-bold">✕</span>
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 5. AWARDS SPOTLIGHT                                           */}
      {/* ------------------------------------------------------------- */}
      <div className="diorama-card !p-6 sm:!p-8 !bg-[#1E2024]/90 border border-[#27272A] shadow-[6px_6px_0px_#0D0E11] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2 font-mono text-xs text-[#D97706]">
            <Award className="w-4 h-4 text-[#48A842]" />
            <span>Sim-Crash Recognitions // 4 Honors</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {simCrashData.awards.map((awardName, i) => (
              <span
                key={i}
                className="px-3 py-1 rounded bg-[#121316] border border-[#48A842]/40 font-mono text-xs text-[#F4F1EA]"
              >
                🏆 {awardName}
              </span>
            ))}
          </div>
        </div>

        <a
          href="#register"
          className="craft-button !py-2.5 !px-5 text-xs uppercase tracking-wider inline-flex items-center gap-1.5 shrink-0"
        >
          <span>Register for Sim-Crash</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </section>
  );
}
