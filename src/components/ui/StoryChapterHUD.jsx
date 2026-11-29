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
    sectionId: 'hero',
    room: 'Overhead Soundstage',
    color: '#009865',
  },
  {
    id: 1,
    number: '02',
    name: 'Rolex Canvas',
    subtitle: 'AB Ground 6m×6m Canvas & SDGs',
    sectionId: 'rolex',
    room: 'AB Ground Arena',
    color: '#009865',
  },
  {
    id: 2,
    number: '03',
    name: 'Attic Podium',
    subtitle: 'The Final Word Debate Arena',
    sectionId: 'final-word',
    room: 'F04 / G04 Parlor',
    color: '#F0FAF5',
  },
  {
    id: 3,
    number: '04',
    name: 'Crash Bunker',
    subtitle: 'SIM-CRASH State Machines & Hazards',
    sectionId: 'simcrash',
    room: 'F09 Subterranean Bunker',
    color: '#009865',
  },
  {
    id: 4,
    number: '05',
    name: 'Master Timeline',
    subtitle: 'Two-Day Schedule & Grand Rewards',
    sectionId: 'schedule',
    room: 'Theatrical Pull-Back',
    color: '#009865',
  },
];

export default function StoryChapterHUD() {
  const { isCameraSettled, activeSection } = useStage();
  const [isExpanded, setIsExpanded] = useState(false);

  if (!isCameraSettled) return null;

  const handleChapterClick = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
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
        className="diorama-card !p-3 sm:!p-4 !bg-[#12231A]/90 backdrop-blur-md border border-dashed border-[#009865]/50 shadow-[5px_5px_0px_#0A130E] max-w-[260px]"
      >
        {/* Top Header Plaque */}
        <div className="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-[#9EB3A8]/20]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#009865] lamp-filament-flicker" />
            <div className="flex flex-col">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#009865] font-bold">
                Story Chapter
              </span>
              <span className="font-serif font-black text-xs text-[#F0FAF5]">
                {currentChapter.name}
              </span>
            </div>
          </div>

          {/* Mobile Collapse/Expand Toggle */}
          <button
            onClick={() => setIsExpanded((prev) => !prev)}
            title="Toggle Chapter Strip"
            className="sm:hidden p-1 rounded bg-[#0A130E] text-[#9EB3A8] hover:text-[#F0FAF5] border border-[#9EB3A8]/20]"
          >
            <Compass className="w-3.5 h-3.5 text-[#009865]" />
          </button>
        </div>

        {/* Vertical Stepped Chapter Nodes */}
        <div className={`flex flex-col space-y-3 relative ${isExpanded ? 'block' : 'hidden sm:flex'}`}>
          {/* Vertical dashed thread connecting nodes */}
          <div className="absolute left-[11px] top-2 bottom-2 w-[1px] border-l border-dashed border-[#009865]/40 z-0" />

          {CHAPTERS.map((chap) => {
            const isActive = activeSection === chap.id;

            return (
              <button
                key={chap.id}
                onClick={() => handleChapterClick(chap.sectionId)}
                className={`relative z-10 flex items-center gap-3 text-left group transition-all cursor-pointer p-1 rounded-md ${
                  isActive
                    ? 'bg-[#12231A]/95 border border-[#009865]/50 shadow-[2px_2px_0px_#0A130E]'
                    : 'hover:bg-[#12231A]/60'
                }`}
              >
                {/* Stepped Node Rivet */}
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                    isActive
                      ? 'bg-[#009865] border-[#0A130E] shadow-[0_0_10px_rgba(0,152,101,0.5)]'
                      : 'bg-[#0A130E] border-[#3F3F46] group-hover:border-[#009865]/60'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isActive ? 'bg-[#0A130E]' : 'bg-[#52525B]'
                    }`}
                  />
                </div>

                {/* Chapter Label & Room Name */}
                <div className="flex flex-col min-w-0 pr-1">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`font-mono text-[10px] font-bold ${
                        isActive ? 'text-[#009865]' : 'text-[#9EB3A8] group-hover:text-[#9EB3A8]'
                      }`}
                    >
                      {chap.number}
                    </span>
                    <span
                      className={`font-serif text-xs font-bold leading-tight truncate ${
                        isActive ? 'text-[#F0FAF5]' : 'text-[#9EB3A8] group-hover:text-[#F0FAF5]'
                      }`}
                    >
                      {chap.name}
                    </span>
                  </div>
                  <span className="font-mono text-[9px] text-[#9EB3A8] truncate">
                    {chap.room}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom Quick Look Tip */}
        <div className="mt-3 pt-2 border-t border-[#9EB3A8]/20] hidden sm:flex items-center justify-between text-[9px] font-mono text-[#9EB3A8]">
          <span className="flex items-center gap-1">
            <Eye className="w-3 h-3 text-[#009865]" />
            <span>Scrolls Inside House</span>
          </span>
          <span className="text-[#009865] font-bold">12 FPS</span>
        </div>
      </motion.div>
    </aside>
  );
}
