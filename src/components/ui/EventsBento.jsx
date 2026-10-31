import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  X,
  CheckCircle2,
  FileText,
  Pin,
} from 'lucide-react';
import { useStage } from '../../context/StageContext';

const TRACKS_DATA = [
  {
    id: 'eco-ai',
    category: 'Flagship Eco-AI',
    isFlagship: true,
    title: 'Bio-Circular Intelligence & Moss AI',
    tagline: 'Living organic computing nodes grown on HITAM botanical moss.',
    shortDesc: 'Deploy lightweight neural models interfacing with biological mycelium and moss substrate impedance sensors.',
    prize: '$10,000',
    teamSize: '2 - 4 Makers',
    color: '#48A842',
    colSpan: 'md:col-span-2 md:row-span-2',
    rules: [
      'Models must run on low-power edge devices (Raspberry Pi, ESP32, or Jetson).',
      'At least 30% of sensor telemetry must originate from organic bio-substrates.',
      'Code and neural network weights must be open-sourced with zero-waste documentation.',
    ],
    deliverables: 'Functional prototype demonstration + 5-minute technical stop-motion pitch video.',
  },
  {
    id: 'hardware-armature',
    category: 'Hardware & Armature',
    isFlagship: false,
    title: 'Kinematic Armatures & Stop-Motion Lab',
    tagline: 'Claymation puppet mechanics fused with kinetic gearboxes.',
    shortDesc: 'Fabricate physical gear reduction systems, copper-riveted linkages, and stop-motion robotic armatures.',
    prize: '$6,000',
    teamSize: '2 - 4 Makers',
    color: '#EA580C',
    colSpan: 'md:col-span-1 md:row-span-2',
    rules: [
      'Chassis and linkages must utilize upcycled cardboard, brass wire, or scrap metal.',
      'Mechanisms must demonstrate functional gear reduction and kinetic articulation.',
      'Must withstand a 100-cycle continuous load test without joint failure.',
    ],
    deliverables: 'Physical mechanical armature + CAD blueprint and kinematics stress report.',
  },
  {
    id: 'clean-energy',
    category: 'Clean Energy & Circular',
    isFlagship: false,
    title: 'Origami Wind Turbines & Clean Grids',
    tagline: 'Aerodynamic folded paper blades generating micro-power.',
    shortDesc: 'Design folded-paper aerodynamic rotors and solar flower concentrators feeding into decentralized capacitors.',
    prize: '$5,000',
    teamSize: '2 - 4 Makers',
    color: '#D97706',
    colSpan: 'md:col-span-1 md:row-span-1',
    rules: [
      'Rotor assemblies must be constructed from treated waterproof origami cardstock.',
      'Must output steady 5V regulated DC into an energy storage bank.',
      'Tested inside the HITAM wind-tunnel test rig during Day 2 evaluation.',
    ],
    deliverables: 'Working turbine module + power output multimeter log curves.',
  },
  {
    id: 'ewaste-iot',
    category: 'Bio-Hackathon',
    isFlagship: false,
    title: 'Zero-Waste Silicon & E-Waste Refactoring',
    tagline: 'Salvaging discarded microchips into decentralized sensor nodes.',
    shortDesc: 'De-solder, reclaim, and refactor discarded consumer electronics into long-range environmental alert nodes.',
    prize: '$4,000',
    teamSize: '1 - 3 Makers',
    color: '#C2410C',
    colSpan: 'md:col-span-2 md:row-span-1',
    rules: [
      'Minimum of 60% recovered silicon and passives from provided e-waste bins.',
      'Must achieve a minimum 500-meter LoRa or mesh transmission radius.',
      'Ultra-low quiescent standby current (< 15 microamps).',
    ],
    deliverables: 'Refactored circuit board + RF signal reception map on soundstage screen.',
  },
];

const CATEGORIES = [
  'All Tracks',
  'Flagship Eco-AI',
  'Hardware & Armature',
  'Clean Energy & Circular',
  'Bio-Hackathon',
];

export default function EventsBento() {
  const { isCameraSettled } = useStage();
  const [selectedCategory, setSelectedCategory] = useState('All Tracks');
  const [activeModalTrack, setActiveModalTrack] = useState(null);

  const filteredTracks =
    selectedCategory === 'All Tracks'
      ? TRACKS_DATA
      : TRACKS_DATA.filter((t) => t.category === selectedCategory);

  if (!isCameraSettled) return null;

  return (
    <section id="tracks" className="relative min-h-screen py-24 px-6 md:px-16 lg:px-24 max-w-7xl mx-auto z-20 pointer-events-auto">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E2024] border border-[#C2410C]/40 text-[#D97706] font-mono text-xs uppercase tracking-widest mb-3 shadow-[2px_2px_0px_#0D0E11]">
            <Pin className="w-3.5 h-3.5 text-[#EA580C]" />
            <span>Soundstage Challenge Tracks</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-black text-[#F4F1EA]">
            Event Tracks <span className="text-[#EA580C]">Bento Grid</span>
          </h2>
          <p className="mt-2 text-sm text-[#A1A1AA] max-w-lg">
            Choose your arena. Asymmetric engineering challenges blending physical 
            craftsmanship with biological intelligence.
          </p>
        </div>

        {/* Pinned Cardstock Filter Tags */}
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            const isFlagshipCategory = cat === 'Flagship Eco-AI';

            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-3 py-1.5 rounded-md font-mono text-xs transition-all flex items-center gap-1.5 cursor-pointer select-none ${
                  isSelected
                    ? 'bg-[#C2410C] text-[#F4F1EA] shadow-[3px_3px_0px_#0D0E11] font-semibold -translate-y-0.5'
                    : 'bg-[#1E2024]/90 text-[#A1A1AA] hover:text-[#F4F1EA] border border-[#27272A] shadow-[2px_2px_0px_#0D0E11]'
                }`}
              >
                {/* Brass Pushpin Dot */}
                <span className="w-1.5 h-1.5 rounded-full bg-[#D97706]" />
                <span>{cat}</span>

                {/* +1 Badge on Flagship Track */}
                {isFlagshipCategory && (
                  <span className="ml-1 px-1.5 py-0.2 rounded-full bg-[#EA580C] text-[#F4F1EA] text-[10px] font-bold font-mono animate-pulse shadow-[0_0_8px_rgba(234,88,12,0.8)]">
                    +1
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
              onClick={() => setActiveModalTrack(track)}
              className={`diorama-card !bg-[#1E2024]/85 backdrop-blur-md cursor-pointer group flex flex-col justify-between hover:border-[#EA580C]/80 ${track.colSpan}`}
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

                  {track.isFlagship && (
                    <span className="px-2 py-0.5 rounded-full bg-[#EA580C]/20 border border-[#EA580C]/50 text-[#EA580C] font-mono text-[10px] font-bold">
                      FLAGSHIP (+1)
                    </span>
                  )}
                </div>

                <h3 className="font-serif font-black text-xl sm:text-2xl text-[#F4F1EA] group-hover:text-[#EA580C] transition-colors leading-snug">
                  {track.title}
                </h3>

                <p className="mt-2 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                  {track.shortDesc}
                </p>
              </div>

              {/* Card Footer Info */}
              <div className="mt-6 pt-4 border-t border-[#C2410C]/20 flex items-center justify-between">
                <div className="flex items-center gap-4 text-xs font-mono">
                  <div className="text-[#F4F1EA]">
                    <span className="text-[#A1A1AA]">Prize:</span>{' '}
                    <strong className="text-[#D97706]">{track.prize}</strong>
                  </div>
                  <div className="hidden sm:inline-block text-[#A1A1AA]">
                    {track.teamSize}
                  </div>
                </div>

                <div className="flex items-center gap-1 font-mono text-xs text-[#EA580C] group-hover:translate-x-1 transition-transform">
                  <span>Blueprint</span>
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
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0D0E11]/85 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl diorama-card !p-6 sm:!p-8 !bg-[#1E2024] border-2 border-dashed border-[#C2410C] shadow-[8px_8px_0px_#0D0E11] max-h-[90vh] overflow-y-auto"
            >
              {/* Technical Blueprint Header Stamp */}
              <div className="flex items-center justify-between border-b border-dashed border-[#C2410C]/40 pb-4 mb-6">
                <div>
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#EA580C]" />
                    <span className="font-mono text-xs uppercase tracking-widest text-[#D97706]">
                      Technical Blueprint // {activeModalTrack.id.toUpperCase()}
                    </span>
                  </div>
                  <h3 className="font-serif font-black text-2xl text-[#F4F1EA] mt-1">
                    {activeModalTrack.title}
                  </h3>
                </div>

                <button
                  onClick={() => setActiveModalTrack(null)}
                  className="p-2 rounded-lg bg-[#121316] text-[#A1A1AA] hover:text-[#F4F1EA] border border-[#27272A] shadow-[2px_2px_0px_#0D0E11]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tagline & Specs Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3 rounded-lg bg-[#121316] border border-[#27272A] mb-6 font-mono text-xs">
                <div>
                  <span className="text-[#A1A1AA] block text-[10px]">TOTAL POOL</span>
                  <strong className="text-[#D97706] text-sm">{activeModalTrack.prize}</strong>
                </div>
                <div>
                  <span className="text-[#A1A1AA] block text-[10px]">TEAM SIZE</span>
                  <strong className="text-[#F4F1EA] text-sm">{activeModalTrack.teamSize}</strong>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <span className="text-[#A1A1AA] block text-[10px]">EVALUATION</span>
                  <strong className="text-[#48A842] text-sm">Hardware + Code</strong>
                </div>
              </div>

              {/* Blueprint Guidelines */}
              <div className="space-y-4">
                <div>
                  <h4 className="font-mono text-xs uppercase text-[#EA580C] font-semibold mb-2">
                    // Operational Mandates & Rules
                  </h4>
                  <ul className="space-y-2">
                    {activeModalTrack.rules.map((rule, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-[#A1A1AA]">
                        <CheckCircle2 className="w-4 h-4 text-[#48A842] shrink-0 mt-0.5" />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-3.5 rounded-lg bg-[#121316]/70 border border-dashed border-[#D97706]/40">
                  <h4 className="font-mono text-[11px] uppercase text-[#D97706] font-semibold">
                    Expected Jury Deliverable:
                  </h4>
                  <p className="mt-1 text-xs text-[#F4F1EA]">
                    {activeModalTrack.deliverables}
                  </p>
                </div>
              </div>

              {/* Modal CTA */}
              <div className="mt-8 pt-4 border-t border-[#C2410C]/30 flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-xs text-[#A1A1AA]">
                  Registration closes March 20, 2026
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
                    Enter This Track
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
