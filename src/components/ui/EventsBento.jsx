import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  X,
  CheckCircle2,
  FileText,
  Pin,
  AlertTriangle,
  Award,
} from 'lucide-react';
import { useStage } from '../../context/StageContext';
import {
  allFlagshipTracks,
  rolexData,
  innovationMonopolyData,
  finalWordData,
  simCrashData,
  festMeta,
} from '../../data/innofiestaData';

const CATEGORIES = [
  'All Tracks',
  'Innovation & SDGs',
  'Communication Arena',
  'Systems & Safety',
];

export default function EventsBento() {
  const { isCameraSettled } = useStage();
  const [selectedCategory, setSelectedCategory] = useState('All Tracks');
  const [activeModalTrack, setActiveModalTrack] = useState(null);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'rounds' | 'problems' | 'rubric'

  const filteredTracks =
    selectedCategory === 'All Tracks'
      ? allFlagshipTracks
      : allFlagshipTracks.filter((t) => t.category === selectedCategory);

  const openTrackModal = (track) => {
    setActiveModalTrack(track);
    setActiveTab('overview');
  };

  if (!isCameraSettled) return null;

  return (
    <section id="tracks" className="relative min-h-screen py-24 px-6 md:px-16 lg:px-24 max-w-7xl mx-auto z-20 pointer-events-auto">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#12231A] border border-[#009865]/40 text-[#009865] font-mono text-xs uppercase tracking-widest mb-3 shadow-[2px_2px_0px_#0A130E]">
            <Pin className="w-3.5 h-3.5 text-[#009865]" />
            <span>Official Flagship Tracks // {festMeta.dates}</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-black text-[#F0FAF5]">
            Flagship Arenas <span className="text-[#009865]">Bento Grid</span>
          </h2>
          <p className="mt-2 text-sm text-[#9EB3A8] max-w-xl">
            {festMeta.policy} Explore our three premier tracks designed for practical innovation, rhetoric, and systems safety.
          </p>
        </div>

        {/* Pinned Cardstock Filter Tags */}
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            const isFlagshipCategory = cat === 'Innovation & SDGs';

            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-3 py-1.5 rounded-md font-mono text-xs transition-all flex items-center gap-1.5 cursor-pointer select-none ${
                  isSelected
                    ? 'bg-[#009865] text-[#F0FAF5] shadow-[3px_3px_0px_#0A130E] font-semibold -translate-y-0.5'
                    : 'bg-[#12231A]/90 text-[#9EB3A8] hover:text-[#F0FAF5] border border-[#12231A] shadow-[2px_2px_0px_#0A130E]'
                }`}
              >
                {/* Brass Pushpin Dot */}
                <span className="w-1.5 h-1.5 rounded-full bg-[#009865]" />
                <span>{cat}</span>

                {/* +1 Badge on Flagship Track */}
                {isFlagshipCategory && (
                  <span className="ml-1 px-1.5 py-0.2 rounded-full bg-[#009865] text-[#F0FAF5] text-[10px] font-bold font-mono animate-pulse shadow-[0_0_8px_rgba(234,88,12,0.8)]">
                    Board
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Asymmetric Bento Grid (semi-transparent backdrop so 3D scene shows behind) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredTracks.map((track) => {
          return (
            <motion.div
              layout
              key={track.id}
              onClick={() => openTrackModal(track)}
              className={`diorama-card !bg-[#12231A]/85 backdrop-blur-md cursor-pointer group flex flex-col justify-between hover:border-[#009865]/80 ${track.colSpan}`}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
            >
              {/* Card Header */}
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: track.color }}
                    />
                    <span
                      className="font-mono text-xs uppercase tracking-wider font-semibold"
                      style={{ color: track.color }}
                    >
                      {track.category}
                    </span>
                  </div>

                  <span className="px-2 py-0.5 rounded-full bg-[#12231A] border border-[#009865]/40 text-[#009865] font-mono text-[10px] font-bold">
                    {track.badge}
                  </span>
                </div>

                <div className="font-mono text-[11px] text-[#009865] mb-1 font-semibold">
                  // {track.tagline}
                </div>

                <h3 className="font-serif font-black text-xl sm:text-2xl text-[#F0FAF5] group-hover:text-[#009865] transition-colors leading-snug">
                  {track.title}
                </h3>

                <p className="mt-3 text-xs sm:text-sm text-[#9EB3A8] leading-relaxed">
                  {track.shortDesc}
                </p>

                {/* Quick Track Highlight Badges */}
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="px-2 py-1 rounded bg-[#12231A]/90 border border-[#12231A] font-mono text-[10px] text-[#F0FAF5]">
                    Format: {track.formatSummary}
                  </span>
                  <span className="px-2 py-1 rounded bg-[#12231A]/90 border border-[#48A842]/30 font-mono text-[10px] text-[#48A842]">
                    {track.policy}
                  </span>
                </div>
              </div>

              {/* Card Footer Info */}
              <div className="mt-6 pt-4 border-t border-[#009865]/20 flex items-center justify-between">
                <div className="flex items-center gap-4 text-xs font-mono">
                  <div className="text-[#F0FAF5]">
                    <span className="text-[#9EB3A8]">Team:</span>{' '}
                    <strong className="text-[#009865]">{track.teamSize}</strong>
                  </div>
                  <div className="hidden sm:inline-block text-[#9EB3A8]">
                    {track.roundsCount} Rounds
                  </div>
                </div>

                <div className="flex items-center gap-1 font-mono text-xs text-[#009865] group-hover:translate-x-1 transition-transform">
                  <span>View Details</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Unfolded Technical Blueprint Detail Modal */}
      <AnimatePresence>
        {activeModalTrack && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0A130E]/85 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-3xl diorama-card !p-6 sm:!p-8 !bg-[#12231A] border-2 border-dashed border-[#009865] shadow-[8px_8px_0px_#0A130E] max-h-[90vh] overflow-y-auto"
            >
              {/* Technical Blueprint Header Stamp */}
              <div className="flex items-center justify-between border-b border-dashed border-[#009865]/40 pb-4 mb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#009865]" />
                    <span className="font-mono text-xs uppercase tracking-widest text-[#009865]">
                      Technical Blueprint // {activeModalTrack.id.toUpperCase()}
                    </span>
                  </div>
                  <h3 className="font-serif font-black text-2xl text-[#F0FAF5] mt-1">
                    {activeModalTrack.title}
                  </h3>
                  <div className="font-mono text-xs text-[#009865] mt-0.5">
                    {activeModalTrack.tagline}
                  </div>
                </div>

                <button
                  onClick={() => setActiveModalTrack(null)}
                  className="p-2 rounded-lg bg-[#12231A] text-[#9EB3A8] hover:text-[#F0FAF5] border border-[#12231A] shadow-[2px_2px_0px_#0A130E]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tagline & Specs Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3 rounded-lg bg-[#12231A] border border-[#12231A] mb-5 font-mono text-xs">
                <div>
                  <span className="text-[#9EB3A8] block text-[10px]">TEAM SIZE</span>
                  <strong className="text-[#F0FAF5] text-xs">{activeModalTrack.teamSize}</strong>
                </div>
                <div>
                  <span className="text-[#9EB3A8] block text-[10px]">TOTAL ROUNDS</span>
                  <strong className="text-[#009865] text-xs">{activeModalTrack.roundsCount} Rounds</strong>
                </div>
                <div>
                  <span className="text-[#9EB3A8] block text-[10px]">POLICY</span>
                  <strong className="text-[#48A842] text-xs">Non-Elimination</strong>
                </div>
                <div>
                  <span className="text-[#9EB3A8] block text-[10px]">CATEGORY</span>
                  <strong className="text-[#009865] text-xs">{activeModalTrack.category}</strong>
                </div>
              </div>

              {/* Interactive Modal Sub-Navigation Tabs */}
              <div className="flex items-center gap-2 border-b border-[#12231A] pb-3 mb-5 overflow-x-auto">
                {[
                  { id: 'overview', label: 'Overview & Objectives' },
                  { id: 'rounds', label: 'Rounds & Structure' },
                  (activeModalTrack.id === 'rolex' || activeModalTrack.id === 'innoquest' || activeModalTrack.id === 'innovation-monopoly')
                    ? { id: 'problems', label: 'UN SDG Challenges' }
                    : activeModalTrack.id === 'simcrash'
                    ? { id: 'problems', label: '8 Safety Domains' }
                    : { id: 'problems', label: 'Debate Motions' },
                  { id: 'awards', label: 'Rubric & Awards' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-1.5 rounded font-mono text-xs whitespace-nowrap transition-all ${
                      activeTab === tab.id
                        ? 'bg-[#009865] text-[#F0FAF5] font-bold shadow-[2px_2px_0px_#0A130E]'
                        : 'bg-[#12231A] text-[#9EB3A8] hover:text-[#F0FAF5] border border-[#12231A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* TAB 1: OVERVIEW & OBJECTIVES */}
              {activeTab === 'overview' && (
                <div className="space-y-4">
                  <div>
                    <h4 className="font-mono text-xs uppercase text-[#009865] font-semibold mb-2">
                      // Track Overview
                    </h4>
                    <p className="text-xs sm:text-sm text-[#9EB3A8] leading-relaxed bg-[#12231A]/60 p-3.5 rounded-lg border border-[#12231A]">
                      {activeModalTrack.details.overview}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs uppercase text-[#009865] font-semibold mb-2">
                      // Core Learning Objectives
                    </h4>
                    <ul className="space-y-2">
                      {activeModalTrack.details.objectives.map((obj, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-[#F0FAF5]/90">
                          <CheckCircle2 className="w-4 h-4 text-[#48A842] shrink-0 mt-0.5" />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Monopoly Specific: Resources */}
                  {(activeModalTrack.id === 'rolex' || activeModalTrack.id === 'innoquest' || activeModalTrack.id === 'innovation-monopoly') && (
                    <div className="mt-4 pt-4 border-t border-[#12231A]">
                      <h4 className="font-mono text-xs uppercase text-[#48A842] font-semibold mb-2.5">
                        // Board Setup & Cohort Format
                      </h4>
                      <div className="p-2.5 rounded bg-[#12231A] border border-[#12231A] text-xs">
                        <strong className="text-[#009865] block font-mono">6m × 6m Arena Canvas</strong>
                        <span className="text-[#9EB3A8] text-[11px]">Non-elimination innovation sprint with central Wheel of Chaos and live commercial showcase.</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 2: ROUNDS & STAGES */}
              {activeTab === 'rounds' && (
                <div className="space-y-4">
                  {/* Innovation Monopoly / Rolex Stages */}
                  {(activeModalTrack.id === 'rolex' || activeModalTrack.id === 'innoquest' || activeModalTrack.id === 'innovation-monopoly') && (
                    <div className="space-y-3">
                      {(innovationMonopolyData.rounds || []).map((rnd) => (
                        <div
                          key={rnd.roundNumber}
                          className="p-3.5 rounded-lg bg-[#12231A] border border-[#12231A] space-y-1.5"
                        >
                          <div className="flex items-center justify-between font-mono text-xs">
                            <span className="text-[#009865] font-bold">
                              Round {rnd.roundNumber} // {rnd.name}
                            </span>
                            <span className="text-[#009865]">{rnd.points} PTS</span>
                          </div>
                          <div className="font-mono text-[10px] text-[#48A842]">
                            Deliverable: {rnd.deliverable}
                          </div>
                          <p className="text-xs text-[#9EB3A8]">{rnd.description}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* The Final Word Rounds */}
                  {activeModalTrack.id === 'final-word' && (
                    <div className="space-y-3">
                      {finalWordData.rounds.map((rnd) => (
                        <div
                          key={rnd.roundNumber}
                          className="p-3.5 rounded-lg bg-[#12231A] border border-[#12231A] space-y-1.5"
                        >
                          <div className="flex items-center justify-between font-mono text-xs">
                            <span className="text-[#009865] font-bold">
                              Round {rnd.roundNumber}: {rnd.name} ({rnd.points} pts)
                            </span>
                            <span className="text-[#009865]">{rnd.duration}</span>
                          </div>
                          <div className="font-mono text-[10px] text-[#48A842]">
                            Format: {rnd.formatType}
                          </div>
                          <p className="text-xs text-[#9EB3A8]">{rnd.description}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* SimCrash Rounds */}
                  {activeModalTrack.id === 'simcrash' && (
                    <div className="space-y-3">
                      {simCrashData.rounds.map((rnd) => (
                        <div
                          key={rnd.roundNumber}
                          className="p-3.5 rounded-lg bg-[#12231A] border border-[#12231A] space-y-1.5"
                        >
                          <div className="flex items-center justify-between font-mono text-xs">
                            <span className="text-[#009865] font-bold">
                              Round {rnd.roundNumber}: {rnd.name} ({rnd.points} pts)
                            </span>
                            <span className="text-[#009865]">{rnd.focus}</span>
                          </div>
                          <p className="text-xs text-[#9EB3A8]">{rnd.description}</p>
                          {rnd.scoreBreakdown && (
                            <div className="flex flex-wrap gap-2 pt-1 font-mono text-[10px] text-[#48A842]">
                              <span>Hazard: {rnd.scoreBreakdown.hazardResilience} pts</span>
                              <span>• Conflicting Sensors: {rnd.scoreBreakdown.conflictingSensorsHandling} pts</span>
                              <span>• Fail-safe: {rnd.scoreBreakdown.failSafeExecution} pts</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: PROBLEMS / MOTIONS */}
              {activeTab === 'problems' && (
                <div className="space-y-4">
                  {/* Monopoly / Rolex SDG Problem Statements */}
                  {(activeModalTrack.id === 'rolex' || activeModalTrack.id === 'innoquest' || activeModalTrack.id === 'innovation-monopoly') && (
                    <div className="space-y-3">
                      {(rolexData.sdgProblemStatements || []).map((sdg) => (
                        <div
                          key={sdg.id}
                          className="p-3.5 rounded-lg bg-[#12231A] border border-[#12231A] space-y-1.5"
                        >
                          <div className="flex items-center gap-2 font-mono text-xs">
                            <span className="px-2 py-0.5 rounded bg-[#009865]/30 text-[#009865] font-bold">
                              SDG {sdg.sdgNumber}
                            </span>
                            <span className="text-[#F0FAF5] font-semibold">{sdg.sdgName}: {sdg.title}</span>
                          </div>
                          <p className="text-xs text-[#9EB3A8]">
                            <strong className="text-[#009865]">Stakeholder A:</strong> {sdg.stakeholderA.role} — {sdg.stakeholderA.name} ({sdg.stakeholderA.scenario})
                          </p>
                          <p className="text-xs text-[#9EB3A8]">
                            <strong className="text-[#48A842]">Stakeholder B:</strong> {sdg.stakeholderB.role} — {sdg.stakeholderB.name} ({sdg.stakeholderB.scenario})
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* The Final Word Debate Motions */}
                  {activeModalTrack.id === 'final-word' && (
                    <div className="space-y-3">
                      <div className="font-mono text-xs text-[#009865] mb-2">
                        // Sample Live Debate Motions (Round 2 Cross-Examination)
                      </div>
                      {finalWordData.sampleDebateMotions.map((motionText, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-lg bg-[#12231A] border border-[#12231A] flex items-start gap-3"
                        >
                          <span className="font-mono text-xs text-[#009865] font-bold">M{idx + 1}.</span>
                          <span className="text-xs sm:text-sm text-[#F0FAF5]">"{motionText}"</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* SimCrash 8 Safety Domains */}
                  {activeModalTrack.id === 'simcrash' && (
                    <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-1">
                      {simCrashData.problemStatements.map((prob) => (
                        <div
                          key={prob.id}
                          className="p-3.5 rounded-lg bg-[#12231A] border border-[#12231A] space-y-2"
                        >
                          <div className="flex items-center gap-2 font-mono text-xs">
                            <span className="px-2 py-0.5 rounded bg-[#48A842]/20 text-[#48A842] font-bold">
                              SYS {prob.number}
                            </span>
                            <strong className="text-[#F0FAF5]">{prob.title}</strong>
                          </div>
                          <div className="font-mono text-[10px] text-[#009865]">
                            Domain: {prob.domain}
                          </div>
                          <p className="text-xs text-[#9EB3A8]">{prob.context}</p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1">
                            <div className="bg-[#0A130E]/80 p-2 rounded border border-[#12231A]">
                              <strong className="text-[#009865] block font-mono">Sensors / Inputs:</strong>
                              <ul className="list-disc list-inside text-[#9EB3A8] space-y-0.5 mt-1">
                                {prob.sensors.slice(0, 3).map((s, si) => (
                                  <li key={si}>{s}</li>
                                ))}
                              </ul>
                            </div>
                            <div className="bg-[#0A130E]/80 p-2 rounded border border-[#12231A]">
                              <strong className="text-[#48A842] block font-mono">Actuators / Outputs:</strong>
                              <ul className="list-disc list-inside text-[#9EB3A8] space-y-0.5 mt-1">
                                {prob.actuators.slice(0, 3).map((a, ai) => (
                                  <li key={ai}>{a}</li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="bg-[#009865]/10 border border-dashed border-[#009865]/40 p-2 rounded">
                            <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#009865] font-semibold">
                              <AlertTriangle className="w-3 h-3" />
                              <span>Sample Live Crash Challenge:</span>
                            </div>
                            <div className="text-[11px] text-[#F0FAF5] mt-0.5">
                              {prob.crashChallenges[0]}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 4: RUBRIC & AWARDS */}
              {activeTab === 'awards' && (
                <div className="space-y-4">
                  {/* Rubric Breakdown for Rolex / Monopoly */}
                  {(activeModalTrack.id === 'rolex' || activeModalTrack.id === 'innoquest' || activeModalTrack.id === 'innovation-monopoly') && (
                    <div>
                      <h4 className="font-mono text-xs uppercase text-[#009865] font-semibold mb-2">
                        // 100-Point Evaluation Rubric
                      </h4>
                      <div className="space-y-2">
                        {(rolexData.judgingRubric || []).map((rubric, rIdx) => (
                          <div
                            key={rIdx}
                            className="p-2.5 rounded bg-[#12231A] border border-[#12231A] flex items-center justify-between gap-3 text-xs"
                          >
                            <div>
                              <strong className="text-[#F0FAF5] block">{rubric.criterion}</strong>
                              <span className="text-[#9EB3A8] text-[10px]">{rubric.phase}</span>
                            </div>
                            <span className="font-mono font-bold text-[#009865] text-sm shrink-0">
                              {rubric.points} pts
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Criteria for Final Word */}
                  {activeModalTrack.id === 'final-word' && (
                    <div className="space-y-3">
                      <h4 className="font-mono text-xs uppercase text-[#009865] font-semibold mb-2">
                        // Scoring Criteria (100 Points Total)
                      </h4>
                      <div className="p-3 rounded-lg bg-[#12231A] border border-[#12231A] space-y-1">
                        <strong className="text-[#009865] font-mono text-xs block">Round 1 — Your Take (30 pts):</strong>
                        <ul className="text-xs text-[#9EB3A8] list-disc list-inside">
                          {finalWordData.judgingCriteria.round1.map((c, i) => <li key={i}>{c}</li>)}
                        </ul>
                      </div>
                      <div className="p-3 rounded-lg bg-[#12231A] border border-[#12231A] space-y-1">
                        <strong className="text-[#009865] font-mono text-xs block">Round 2 — The Other Side (40 pts):</strong>
                        <ul className="text-xs text-[#9EB3A8] list-disc list-inside">
                          {finalWordData.judgingCriteria.round2.map((c, i) => <li key={i}>{c}</li>)}
                        </ul>
                      </div>
                      <div className="p-3 rounded-lg bg-[#12231A] border border-[#12231A] space-y-1">
                        <strong className="text-[#48A842] font-mono text-xs block">Round 3 — The Unwritten (30 pts):</strong>
                        <ul className="text-xs text-[#9EB3A8] list-disc list-inside">
                          {finalWordData.judgingCriteria.round3.map((c, i) => <li key={i}>{c}</li>)}
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* Rubric for SimCrash */}
                  {activeModalTrack.id === 'simcrash' && (
                    <div className="space-y-3">
                      <h4 className="font-mono text-xs uppercase text-[#009865] font-semibold mb-2">
                        // 100-Point Scoring Rubric
                      </h4>
                      <div className="p-3 rounded-lg bg-[#12231A] border border-[#12231A] flex justify-between items-center text-xs">
                        <span>Round 1: System Architecture & State Machine Design</span>
                        <strong className="font-mono text-[#009865]">25 pts</strong>
                      </div>
                      <div className="p-3 rounded-lg bg-[#12231A] border border-[#12231A] flex justify-between items-center text-xs">
                        <span>Round 2: Decision Logic Build & Baseline Simulator Run</span>
                        <strong className="font-mono text-[#009865]">25 pts</strong>
                      </div>
                      <div className="p-3 rounded-lg bg-[#12231A] border border-[#12231A] flex justify-between items-center text-xs">
                        <div>
                          <span>Round 3: Live Disaster & Edge Crash Scenarios</span>
                          <div className="text-[10px] text-[#9EB3A8]">Hazard 20 pts • Conflicting Sensors 15 pts • Fail-safe 15 pts</div>
                        </div>
                        <strong className="font-mono text-[#009865]">50 pts</strong>
                      </div>
                    </div>
                  )}

                  {/* Official Awards List */}
                  <div className="mt-4 pt-4 border-t border-[#12231A]">
                    <h4 className="font-mono text-xs uppercase text-[#009865] font-semibold mb-2 flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-[#009865]" />
                      <span>Official Track Awards</span>
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {activeModalTrack.details.awards.map((awd, ai) => (
                        <span
                          key={ai}
                          className="px-2.5 py-1 rounded bg-[#12231A] border border-[#009865]/40 font-mono text-xs text-[#F0FAF5]"
                        >
                          🏆 {awd}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Modal CTA */}
              <div className="mt-8 pt-4 border-t border-[#009865]/30 flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-xs text-[#9EB3A8]">
                  {festMeta.policy}
                </span>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setActiveModalTrack(null)}
                    className="craft-button-secondary !py-2 !px-4 text-xs font-mono"
                  >
                    Close Sheet
                  </button>
                  <a
                    href="#register"
                    onClick={() => setActiveModalTrack(null)}
                    className="craft-button !py-2.5 !px-5 text-xs uppercase tracking-wider"
                  >
                    Register for {activeModalTrack.title}
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
