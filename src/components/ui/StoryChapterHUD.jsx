import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Eye } from 'lucide-react';
import { useStage } from '../../context/StageContext';

const CHAPTERS = [
  {
    id: 0,
    number: '01',
    name: 'The Board',
    subtitle: 'Hero Stage & Perimeter Overview',
    targetScroll: 0.0,
    room: 'Overhead Soundstage',
    color: '#EA580C',
  },
  {
    id: 1,
    number: '02',
    name: 'Monopoly Vault',
    subtitle: 'Ground Floor Drafting Lab & SDGs',
    targetScroll: 0.42,
    room: 'Ground Floor Room',
    color: '#C2410C',
  },
  {
    id: 2,
    number: '03',
    name: 'Attic Podium',
    subtitle: 'The Final Word Debate Arena',
    targetScroll: 0.68,
    room: 'Upper Attic Loft',
    color: '#D97706',
  },
  {
    id: 3,
    number: '04',
    name: 'Crash Bunker',
    subtitle: 'Sim-Crash State Machines & Hazards',
    targetScroll: 0.84,
    room: 'Subterranean Bunker',
    color: '#48A842',
  },
  {
    id: 4,
    number: '05',
    name: 'Master Timeline',
    subtitle: 'Two-Day Schedule & Grand Rewards',
    targetScroll: 0.98,
    room: 'Theatrical Pull-Back',
    color: '#EA580C',
  },
];

export default function StoryChapterHUD() {
  const { isCameraSettled, activeSection } = useStage();
  const [isExpanded, setIsExpanded] = useState(false);

  if (!isCameraSettled) return null;

  const handleChapterClick = (targetT) => {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollHeight > 0) {
      window.scrollTo({
        top: scrollHeight * targetT,
        behavior: 'smooth',
      });
    }
  };

  const currentChapter = CHAPTERS[activeSection] || CHAPTERS[0];

  return (
    <aside
      aria-label="Story Chapter & Diorama Progress Navigation"
      className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-40 pointer-events-auto select-none"
    >
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="diorama-card !p-3 sm:!p-4 !bg-[#1E2024]/90 backdrop-blur-md border border-dashed border-[#C2410C]/50 shadow-[5px_5px_0px_#0D0E11] max-w-[260px]"
      >
        {/* Top Header Plaque */}
        <div className="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-[#27272A]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#EA580C] lamp-filament-flicker" />
            <div className="flex flex-col">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#D97706] font-bold">
                Story Chapter
              </span>
              <span className="font-serif font-black text-xs text-[#F4F1EA]">
                {currentChapter.name}
              </span>
            </div>
          </div>

          {/* Mobile Collapse/Expand Toggle */}
          <button
            onClick={() => setIsExpanded((prev) => !prev)}
            title="Toggle Chapter Strip"
            className="sm:hidden p-1 rounded bg-[#121316] text-[#A1A1AA] hover:text-[#F4F1EA] border border-[#27272A]"
          >
            <Compass className="w-3.5 h-3.5 text-[#EA580C]" />
          </button>
        </div>

        {/* Vertical Stepped Chapter Nodes */}
        <div className={`flex flex-col space-y-3 relative ${isExpanded ? 'block' : 'hidden sm:flex'}`}>
          {/* Vertical dashed thread connecting nodes */}
          <div className="absolute left-[11px] top-2 bottom-2 w-[1px] border-l border-dashed border-[#EA580C]/40 z-0" />

          {CHAPTERS.map((chap) => {
            const isActive = activeSection === chap.id;

            return (
              <button
                key={chap.id}
                onClick={() => handleChapterClick(chap.targetScroll)}
                className={`relative z-10 flex items-center gap-3 text-left group transition-all cursor-pointer p-1 rounded-md ${
                  isActive
                    ? 'bg-[#121316]/90 border border-[#EA580C]/40 shadow-[2px_2px_0px_#0D0E11]'
                    : 'hover:bg-[#121316]/50'
                }`}
              >
                {/* Stepped Node Rivet */}
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                    isActive
                      ? 'bg-[#EA580C] border-[#F4F1EA] shadow-[0_0_10px_rgba(234,88,12,0.8)]'
                      : 'bg-[#121316] border-[#3F3F46] group-hover:border-[#EA580C]/60'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isActive ? 'bg-[#F4F1EA]' : 'bg-[#52525B]'
                    }`}
                  />
                </div>

                {/* Chapter Label & Room Name */}
                <div className="flex flex-col min-w-0 pr-1">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`font-mono text-[10px] font-bold ${
                        isActive ? 'text-[#EA580C]' : 'text-[#71717A] group-hover:text-[#A1A1AA]'
                      }`}
                    >
                      {chap.number}
                    </span>
                    <span
                      className={`font-serif text-xs font-bold leading-tight truncate ${
                        isActive ? 'text-[#F4F1EA]' : 'text-[#A1A1AA] group-hover:text-[#F4F1EA]'
                      }`}
                    >
                      {chap.name}
                    </span>
                  </div>
                  <span className="font-mono text-[9px] text-[#71717A] truncate">
                    {chap.room}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom Quick Look Tip */}
        <div className="mt-3 pt-2 border-t border-[#27272A] hidden sm:flex items-center justify-between text-[9px] font-mono text-[#71717A]">
          <span className="flex items-center gap-1">
            <Eye className="w-3 h-3 text-[#EA580C]" />
            <span>Scrolls Inside House</span>
          </span>
          <span className="text-[#EA580C] font-bold">12 FPS</span>
        </div>
      </motion.div>
    </aside>
  );
}
