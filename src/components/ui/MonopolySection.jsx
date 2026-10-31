import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  Cpu,
  Hammer,
  ShieldCheck,
  Users,
  Award,
  CheckCircle2,
  AlertCircle,
  FileText,
  ChevronRight,
  Globe,
  Scale,
  Layers,
} from 'lucide-react';
import { innovationMonopolyData } from '../../data/innofiestaData';

export default function MonopolySection() {
  const [activeTab, setActiveTab] = useState('stages'); // 'rulebook' | 'stages' | 'sdgs' | 'rubric'
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [selectedSdg, setSelectedSdg] = useState(innovationMonopolyData.sdgProblemStatements[0].id);

  const activeStage = innovationMonopolyData.stages[activeStageIdx];
  const activeSdgData = innovationMonopolyData.sdgProblemStatements.find((s) => s.id === selectedSdg);

  const tabs = [
    { id: 'stages', label: 'Title Deed Resources', icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'sdgs', label: 'UN SDG Passports', icon: <Globe className="w-3.5 h-3.5" /> },
    { id: 'rulebook', label: 'Rulebook & Objectives', icon: <FileText className="w-3.5 h-3.5" /> },
    { id: 'rubric', label: 'Judging Rubric', icon: <Scale className="w-3.5 h-3.5" /> },
  ];

  // Resource Icon Resolver
  const getResourceIcon = (name) => {
    switch (name) {
      case 'Design':
        return <Compass className="w-5 h-5 text-[#C2410C]" />;
      case 'Technology':
        return <Cpu className="w-5 h-5 text-[#D97706]" />;
      case 'Prototyping':
        return <Hammer className="w-5 h-5 text-[#EA580C]" />;
      case 'Testing':
        return <ShieldCheck className="w-5 h-5 text-[#48A842]" />;
      case 'Community Insight':
        return <Users className="w-5 h-5 text-[#F59E0B]" />;
      default:
        return <FileText className="w-5 h-5 text-[#A1A1AA]" />;
    }
  };

  const getResourceHeaderColor = (name) => {
    switch (name) {
      case 'Design':
        return 'bg-[#C2410C] text-[#F4F1EA]';
      case 'Technology':
        return 'bg-[#D97706] text-[#F4F1EA]';
      case 'Prototyping':
        return 'bg-[#EA580C] text-[#F4F1EA]';
      case 'Testing':
        return 'bg-[#48A842] text-[#F4F1EA]';
      case 'Community Insight':
        return 'bg-[#B45309] text-[#F4F1EA]';
      default:
        return 'bg-[#27272A] text-[#F4F1EA]';
    }
  };

  return (
    <section id="monopoly" className="relative min-h-screen py-24 px-4 sm:px-8 md:px-16 max-w-7xl mx-auto z-20 pointer-events-auto flex flex-col justify-center">
      {/* ------------------------------------------------------------- */}
      {/* 1. SECTION HEADER BANNER (Glassmorphic)                       */}
      {/* ------------------------------------------------------------- */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14161B]/80 border border-[#C2410C]/40 text-[#D97706] font-mono text-xs uppercase tracking-widest mb-3 shadow-[2px_2px_0px_#0D0E11] backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#EA580C] lamp-filament-flicker" />
            <span>Act I & II // The Ground Floor Vault</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-black text-[#F4F1EA] leading-tight">
            Innovation <span className="text-[#EA580C]">Monopoly</span>
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#A1A1AA] max-w-xl font-sans">
            Research → Acquire → Collaborate → Build. An interactive engineering board where money is replaced by UN SDG impact and collaborative resource unlock.
          </p>
        </div>

        {/* Non-Elimination & Zero Money Callout Badges */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="diorama-card !py-2 !px-3.5 !bg-[#14161B]/75 border border-[#48A842]/40 shadow-[3px_3px_0px_#0D0E11] backdrop-blur-md">
            <div className="font-mono text-[9px] text-[#48A842] uppercase tracking-wider font-bold">
              100% Non-Elimination
            </div>
            <div className="font-mono text-xs text-[#F4F1EA]">
              All 6 Teams in All 3 Rounds
            </div>
          </div>

          <div className="diorama-card !py-2 !px-3.5 !bg-[#14161B]/75 border border-[#EA580C]/40 shadow-[3px_3px_0px_#0D0E11] backdrop-blur-md">
            <div className="font-mono text-[9px] text-[#EA580C] uppercase tracking-wider font-bold">
              Core Board Rule
            </div>
            <div className="font-mono text-xs text-[#F4F1EA]">
              0 Points for Board Position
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
                  layoutId="monopoly-active-tab"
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
      {/* 3. TAB CONTENT PANELS (Translucent Glassmorphism)             */}
      {/* ------------------------------------------------------------- */}
      <AnimatePresence mode="wait">
        {/* TAB 1: TITLE DEED RESOURCES & STAGES */}
        {activeTab === 'stages' && (
          <motion.div
            key="tab-stages"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {/* Stepped Stage Selector Bar */}
            <div className="diorama-card !p-4 !bg-[#14161B]/75 backdrop-blur-md border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-[#D97706] mb-1">
                  Active Milestone // {activeStage.stage}
                </div>
                <h3 className="font-serif font-black text-xl sm:text-2xl text-[#F4F1EA]">
                  {activeStage.title} <span className="font-mono text-xs font-normal text-[#A1A1AA]">({activeStage.duration})</span>
                </h3>
                <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1 max-w-2xl">
                  {activeStage.description}
                </p>
              </div>

              {/* Stepped Buttons */}
              <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#0D0E11]/80 border border-white/10 shrink-0">
                {innovationMonopolyData.stages.map((stg, sIdx) => (
                  <button
                    key={stg.stage}
                    onClick={() => setActiveStageIdx(sIdx)}
                    className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                      activeStageIdx === sIdx
                        ? 'bg-[#C2410C] text-[#F4F1EA] font-bold shadow-[2px_2px_0px_#0D0E11]'
                        : 'text-[#A1A1AA] hover:text-[#F4F1EA]'
                    }`}
                  >
                    {stg.stage}
                  </button>
                ))}
              </div>
            </div>

            {/* 5 Classic Monopoly Title Deed Resource Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {innovationMonopolyData.boardResources.map((res) => (
                <motion.div
                  key={res.name}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="diorama-card !p-0 !bg-[#14161B]/75 backdrop-blur-md border border-white/10 hover:border-[#EA580C] shadow-[4px_4px_0px_#0D0E11] flex flex-col justify-between overflow-hidden"
                >
                  {/* Title Deed Colored Header Band */}
                  <div className={`p-2.5 text-center border-b border-[#0D0E11] ${getResourceHeaderColor(res.name)}`}>
                    <div className="font-mono text-[8px] uppercase tracking-widest opacity-80">
                      RESOURCE DEED
                    </div>
                    <h4 className="font-serif font-black text-sm uppercase tracking-wider mt-0.5">
                      {res.name}
                    </h4>
                  </div>

                  {/* Title Deed Body Content */}
                  <div className="p-3.5 flex-1 flex flex-col justify-between space-y-2.5">
                    <div className="flex items-center justify-center p-2.5 rounded-lg bg-[#0D0E11]/60 border border-white/5">
                      {getResourceIcon(res.name)}
                    </div>

                    <p className="text-[11px] text-[#A1A1AA] leading-relaxed text-center">
                      {res.description}
                    </p>

                    <div className="pt-2 border-t border-dashed border-white/10 text-center font-mono text-[9px] text-[#D97706] uppercase tracking-wider">
                      ★ IUCEE-EWB ASSET
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* TAB 2: UN SDG MISSION PASSPORTS */}
        {activeTab === 'sdgs' && (
          <motion.div
            key="tab-sdgs"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {/* SDG Selector Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {innovationMonopolyData.sdgProblemStatements.map((sdg) => {
                const isSelected = selectedSdg === sdg.id;
                return (
                  <button
                    key={sdg.id}
                    onClick={() => setSelectedSdg(sdg.id)}
                    className={`p-3 rounded-xl diorama-card text-left transition-all cursor-pointer ${
                      isSelected
                        ? '!bg-[#1E212B]/90 border-2 border-[#EA580C] shadow-[4px_4px_0px_#0D0E11] -translate-y-1'
                        : '!bg-[#14161B]/70 border border-white/10 hover:border-[#C2410C]/60'
                    }`}
                  >
                    <div className="font-mono text-xs font-bold text-[#EA580C]">
                      SDG {sdg.sdgNumber}
                    </div>
                    <div className="font-serif text-xs font-black text-[#F4F1EA] truncate mt-0.5">
                      {sdg.sdgName}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected SDG Passport Dossier */}
            {activeSdgData && (
              <motion.div
                key={activeSdgData.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="diorama-card !p-6 sm:!p-8 !bg-[#14161B]/80 backdrop-blur-md border border-[#C2410C]/50 shadow-[6px_6px_0px_#0D0E11]"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded bg-[#C2410C] text-[#F4F1EA] font-mono text-xs font-bold shadow-[2px_2px_0px_#0D0E11]">
                      UN SDG {activeSdgData.sdgNumber}: {activeSdgData.sdgName}
                    </span>
                    <span className="font-mono text-xs text-[#D97706] uppercase tracking-wider">
                      Mission Passport
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#48A842]">
                    ● Validated for HITAM Soundstage
                  </span>
                </div>

                <h4 className="font-serif font-black text-xl sm:text-2xl text-[#F4F1EA] mb-4">
                  {activeSdgData.title}
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[#0D0E11]/60 border border-white/5">
                    <strong className="font-mono text-xs uppercase text-[#D97706] block mb-1.5">
                      The Real-World Problem:
                    </strong>
                    <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                      {activeSdgData.targetProblem}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#0D0E11]/60 border border-[#48A842]/30">
                    <strong className="font-mono text-xs uppercase text-[#48A842] block mb-1.5">
                      Engineering Challenge Prompt:
                    </strong>
                    <p className="text-xs sm:text-sm text-[#F4F1EA] leading-relaxed">
                      {activeSdgData.challengePrompt}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* TAB 3: RULEBOOK & OBJECTIVES */}
        {activeTab === 'rulebook' && (
          <motion.div
            key="tab-rulebook"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="diorama-card !p-6 sm:!p-8 !bg-[#14161B]/80 backdrop-blur-md border border-[#C2410C]/50 shadow-[6px_6px_0px_#0D0E11]"
          >
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5 text-[#EA580C]" />
              <h3 className="font-mono text-xs sm:text-sm uppercase tracking-widest text-[#D97706] font-bold">
                Official IUCEE-EWB Game Rulebook // Code of Conduct
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-[#F4F1EA]/90 leading-relaxed font-sans mb-6">
              {innovationMonopolyData.overview}
            </p>

            {/* Callout Alert: No Virtual Money */}
            <div className="p-4 rounded-xl bg-[#0D0E11]/70 border-l-4 border-[#C2410C] mb-6 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-[#EA580C] shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-[#A1A1AA]">
                <strong className="text-[#F4F1EA] block font-mono text-xs uppercase mb-1">
                  Zero Virtual Currency & No Auction Trading:
                </strong>
                Unlike commercial Monopoly, this challenge prohibits virtual cash or predatory auctions. Points are awarded exclusively for engineering reasoning, multi-disciplinary resource sharing, user testing, and real community value.
              </div>
            </div>

            {/* 5 Objectives Grid */}
            <h4 className="font-mono text-xs uppercase text-[#EA580C] font-semibold mb-3">
              // 5 Core Engineering Objectives
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {innovationMonopolyData.objectives.map((obj, i) => (
                <div
                  key={i}
                  className="p-3 rounded-xl bg-[#0D0E11]/60 border border-white/5 flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#48A842] shrink-0 mt-0.5" />
                  <span className="text-xs text-[#F4F1EA]/90 leading-snug">{obj}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* TAB 4: JUDGING RUBRIC */}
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
                  100-Point Evaluation Rubric
                </h4>
                <span className="font-mono text-xs text-[#A1A1AA]">
                  Rigorous transparent scoring across all 4 stages of the diorama
                </span>
              </div>
              <div className="font-mono font-bold text-sm text-[#EA580C] px-3 py-1 rounded-lg bg-[#0D0E11]/70 border border-[#C2410C]/40">
                TOTAL: 100 POINTS
              </div>
            </div>

            <div className="space-y-3">
              {innovationMonopolyData.judgingRubric.map((rubric, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-[#0D0E11]/60 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-[#D97706] font-bold">
                        Criterion {idx + 1} //
                      </span>
                      <strong className="text-sm font-serif text-[#F4F1EA]">{rubric.criterion}</strong>
                    </div>
                    <p className="text-[11px] text-[#A1A1AA]">{rubric.description}</p>
                    <div className="font-mono text-[10px] text-[#48A842] pt-0.5">
                      Stage: {rubric.stageEvaluated}
                    </div>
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
                <span>Honors: Overall Winner, Runner-up & Best Collaborator Award</span>
              </div>

              <a
                href="#register"
                className="craft-button !py-2.5 !px-5 text-xs uppercase tracking-wider inline-flex items-center gap-1.5"
              >
                <span>Register for Monopoly</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
