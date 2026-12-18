import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  Trophy,
  Award,
  Layers,
} from 'lucide-react';
import {
  masterSchedule,
} from '../../data/innofiestaData';
import FaqAccordion from './faq-accordion';

const FAQS_DATA = [
  {
    q: 'What is the non-elimination policy at Innofiesta 2026?',
    a: 'In line with IUCEE-EWB principles, all three flagship tracks (The Final Word, Rolex, and SIM-CRASH) are 100% non-elimination. All participants complete all three rounds, ensuring complete learning, iterative feedback, and hands-on exposure from start to finish.',
  },
  {
    q: 'When and where is Innofiesta 2026 being held?',
    a: 'INNOFIESTA 2026 (originally scheduled for 18–19 December 2026) has been POSTPONED. New dates will be announced soon. The venue remains the campus of Hyderabad Institute of Technology and Management (HITAM), Medchal, Hyderabad (G04 for The Final Word, AB Ground for Rolex, and F09 for SIM-CRASH).',
  },
  {
    q: 'What are the three official events?',
    a: '1) Event 01: THE FINAL WORD (Venue: G04) — A three-round individual communication challenge covering prepared elocution, solo debate & rebuttal, and improvised crisis response. 2) Event 02: ROLEX (Venue: AB Ground) — A team-based innovation challenge solving real-world, SDG-based problems through creativity, collaboration and quick thinking. 3) Event 03: SIM-CRASH (Venue: F09) — An interdisciplinary safety engineering and simulation challenge across Mechanical, EEE, CSE, and ECE disciplines.',
  },
  {
    q: 'Do teams need physical hardware for SIM-CRASH?',
    a: 'No physical hardware is required for SIM-CRASH. It is a simulation-based challenge where teams design system architecture, state-machine logic, and test control logic under crash and fault scenarios in virtual simulation environments.',
  },
  {
    q: 'Who is eligible to participate and how are teams formed?',
    a: 'Students across engineering disciplines and beyond are welcome. The Final Word is an individual entry challenge (Venue G04). Rolex is a team-based challenge at AB Ground. SIM-CRASH is an interdisciplinary team challenge (3–4 members across Mechanical, EEE, CSE, and ECE) in F09.',
  },
  {
    q: 'What are the registration fees and deadline?',
    a: 'Fee details are displayed automatically during checkout on the registration portal (subject to the organising committee). Due to the event postponement, the revised registration deadline will be announced along with the new dates.',
  },
  {
    q: 'When and where are the Culturals held?',
    a: 'The Flagship Culturals and Closing will be held at the end of Day 2 (revised date TBA) from 04:30 PM to 06:30 PM at the HITAM Open Air Theatre, right after the Grand Award Ceremony.',
  },
];

export default function MasterSchedule() {
  const [activeDay, setActiveDay] = useState(1);

  const scheduleData = activeDay === 1 ? masterSchedule.day1 : masterSchedule.day2;

  return (
    <div className="relative z-20 w-full pointer-events-auto">
      {/* ------------------------------------------------------------- */}
      {/* 1. SCHEDULE & TIMELINE SECTION                                */}
      {/* ------------------------------------------------------------- */}
      <section id="schedule" className="py-28 px-6 md:px-16 lg:px-24 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full clay-pill text-[#9EB3A8] font-mono text-xs uppercase tracking-widest mb-3 border border-[#9EB3A8]/20">
              <Calendar className="w-3.5 h-3.5 text-[#009865]" />
              <span>Act V // The Master Timeline</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif font-black text-[#F0FAF5]">
              Two-Day <span className="text-[#009865]">Master Schedule</span>
            </h2>
            <p className="mt-2 text-sm text-[#9EB3A8] max-w-md">
              <strong className="text-amber-300">Event Postponed (New Dates TBA).</strong> Planned two-day parallel track flow — revised dates will be announced soon.
            </p>
          </motion.div>

          {/* Day Toggle Buttons */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center p-1.5 rounded-2xl clay-inset bg-[#0A130E]/60 border border-[#9EB3A8]/20"
          >
            <button
              onClick={() => setActiveDay(1)}
              data-cursor-label="Day 1"
              className={`px-4 py-2 rounded-xl font-mono text-xs transition-all cursor-pointer ${activeDay === 1
                  ? 'bg-[#009865] text-[#F0FAF5] font-bold shadow-[2px_2px_0px_#0A130E]'
                  : 'text-[#9EB3A8] hover:text-[#F0FAF5]'
                }`}
            >
              Day 01 (Date TBA)
            </button>
            <button
              onClick={() => setActiveDay(2)}
              data-cursor-label="Day 2"
              className={`px-4 py-2 rounded-xl font-mono text-xs transition-all cursor-pointer ${activeDay === 2
                  ? 'bg-[#009865] text-[#F0FAF5] font-bold shadow-[2px_2px_0px_#0A130E]'
                  : 'text-[#9EB3A8] hover:text-[#F0FAF5]'
                }`}
            >
              Day 02 (Date TBA)
            </button>
          </motion.div>
        </div>

        {/* Day Theme Banner */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 p-4 sm:p-5 rounded-2xl clay-card flex items-center justify-between gap-4 max-w-4xl mx-auto border border-[#9EB3A8]/20"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#009865] lamp-filament-flicker" />
            <span className="font-mono text-xs uppercase tracking-wider text-[#F0FAF5] font-bold">
              {scheduleData.dayLabel}: {scheduleData.date}
            </span>
          </div>
          <span className="font-mono text-xs text-[#9EB3A8] hidden sm:inline-block">
            Theme: {scheduleData.theme}
          </span>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 md:pl-10 border-l-2 border-dashed border-[#009865]/40 space-y-8 max-w-4xl mx-auto">
          {scheduleData.events.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.4 }}
              className="relative clay-card !p-5 border border-[#9EB3A8]/20"
            >
              {/* Timeline Node Rivet */}
              <div className="absolute -left-[31px] md:-left-[47px] top-6 w-4 h-4 rounded-full bg-[#0A130E] border-2 border-[#009865] shadow-[0_0_8px_rgba(0,152,101,0.6)] flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-[#009865]" />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-xs text-[#F0FAF5] font-semibold">
                  <Clock className="w-3.5 h-3.5 text-[#009865]" />
                  <span>{item.time}{item.duration ? ` (${item.duration})` : ''}</span>
                </div>
                <span className="font-mono text-[10px] text-[#9EB3A8] uppercase">
                  {item.venue}
                </span>
              </div>

              <h4 className="font-serif font-black text-lg sm:text-xl text-[#F0FAF5] mt-1.5">
                {item.title}
              </h4>
              <p className="text-xs sm:text-sm text-[#9EB3A8] mt-1">
                {item.description}
              </p>

              {/* Parallel Tracks Sub-Card */}
              {item.parallelTracks && (
                <div className="mt-4 pt-3 border-t border-[#9EB3A8]/15 space-y-2">
                  <div className="font-mono text-[11px] text-[#F0FAF5] uppercase tracking-wider font-semibold flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[#009865]" />
                    <span>Parallel Arenas (All Running Simultaneously):</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-[#0A130E]/70 border border-[#9EB3A8]/20">
                      <strong className="text-[#F0FAF5] block font-mono text-[11px]">
                        Rolex (AB Ground):
                      </strong>
                      <span className="text-[#9EB3A8] text-[11px] leading-tight block mt-0.5">
                        {item.parallelTracks.rolex || item.parallelTracks.innoQuest || item.parallelTracks.innovationMonopoly}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#0A130E]/70 border border-[#9EB3A8]/20">
                      <strong className="text-[#F0FAF5] block font-mono text-[11px]">
                        The Final Word (F04/G04):
                      </strong>
                      <span className="text-[#9EB3A8] text-[11px] leading-tight block mt-0.5">
                        {item.parallelTracks.finalWord}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#0A130E]/70 border border-[#9EB3A8]/20">
                      <strong className="text-[#F0FAF5] block font-mono text-[11px]">
                        SIM-CRASH (F09):
                      </strong>
                      <span className="text-[#9EB3A8] text-[11px] leading-tight block mt-0.5">
                        {item.parallelTracks.simCrash}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 2. PRIZE SPOTLIGHT SECTION                                    */}
      {/* ------------------------------------------------------------- */}
      <section id="prizes" className="py-24 px-6 md:px-16 lg:px-24 max-w-7xl mx-auto border-t border-[#9EB3A8]/20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full clay-pill text-[#9EB3A8] font-mono text-xs uppercase tracking-widest mb-3 border border-[#9EB3A8]/20">
            <Trophy className="w-3.5 h-3.5 text-[#009865]" />
            <span>Honors & Recognition</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-black text-[#F0FAF5]">
            Awards <span className="text-[#009865]">& Rewards Pool</span>
          </h2>
          <p className="mt-2 text-sm text-[#9EB3A8]">
            Up to ₹1,00,000 (1 Lakh) total prize pool. Recognizing practical impact, rhetorical excellence, and resilient systems design.
          </p>
        </motion.div>

        {/* 3 Track Award Cards in Wine Surface & Terracotta Accents */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Rolex */}
          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="clay-card !p-8 border border-[#9EB3A8]/20 border-t-2 border-t-[#009865] relative md:-translate-y-3 shadow-[4px_4px_0px_#0A130E]"
          >
            <div className="absolute top-4 right-4 px-2.5 py-0.5 rounded bg-[#009865] text-[#F0FAF5] font-mono text-[10px] font-bold shadow-[2px_2px_0px_#0A130E]">
              AB GROUND
            </div>
            <Trophy className="w-12 h-12 text-[#009865] mb-4" />
            <h3 className="font-serif font-black text-2xl text-[#F0FAF5]">
              Rolex
            </h3>
            <div className="font-mono text-xs text-[#9EB3A8] mt-1 mb-4 font-semibold">
              ROLL. LEARN. EXPLORE. • SDG-Based Problem Solving
            </div>
            <ul className="space-y-2 text-xs font-mono text-[#9EB3A8] pt-4 border-t border-[#9EB3A8]/15">
              <li className="flex items-center gap-2">
                <span className="text-[#009865]">✓</span> <strong className="text-[#F0FAF5]">Overall Winner</strong>, First & Second Runners-up
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#009865]">★</span> <strong className="text-[#F0FAF5]">Best SDG Discovery & Research</strong>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#009865]">✓</span> <strong className="text-[#F0FAF5]">Best Constraint Adaptation</strong>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#009865]">✓</span> <strong className="text-[#F0FAF5]">Most Creative Final Pitch</strong>
              </li>
            </ul>
          </motion.div>

          {/* Card 2: The Final Word */}
          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="clay-card !p-8 border border-[#9EB3A8]/20 border-t-2 border-t-[#009865] relative shadow-[4px_4px_0px_#0A130E]"
          >
            <div className="absolute top-4 right-4 px-2.5 py-0.5 rounded bg-[#12231A] border border-[#9EB3A8]/30 text-[#F0FAF5] font-mono text-[10px] font-bold shadow-[2px_2px_0px_#0A130E]">
              VENUE: G04
            </div>
            <Award className="w-10 h-10 text-[#009865] mb-4" />
            <h3 className="font-serif font-black text-xl text-[#F0FAF5]">
              The Final Word
            </h3>
            <div className="font-mono text-xs text-[#9EB3A8] mt-1 mb-4">
              Solo Rhetoric, Debate & Crisis Improvisation
            </div>
            <ul className="space-y-2 text-xs font-mono text-[#9EB3A8] pt-4 border-t border-[#9EB3A8]/15">
              <li><span className="text-[#009865]">✓</span> <strong className="text-[#F0FAF5]">Overall Winner & Runner-up</strong></li>
              <li><span className="text-[#009865]">✓</span> <strong className="text-[#F0FAF5]">Best Speaker</strong> (Round 1 Elocution)</li>
              <li><span className="text-[#009865]">✓</span> <strong className="text-[#F0FAF5]">Best Debater</strong> (Round 2 Cross-Exam)</li>
              <li><span className="text-[#009865]">✓</span> <strong className="text-[#F0FAF5]">Most Creative Crisis Response</strong> (Round 3 Improv)</li>
              <li><span className="text-[#009865]">✓</span> Citation of Distinguished Rhetoric & Trophies</li>
            </ul>
          </motion.div>

          {/* Card 3: SIM-CRASH */}
          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="clay-card !p-8 border border-[#9EB3A8]/20 border-t-2 border-t-[#009865] relative shadow-[4px_4px_0px_#0A130E]"
          >
            <div className="absolute top-4 right-4 px-2.5 py-0.5 rounded bg-[#12231A] border border-[#9EB3A8]/30 text-[#F0FAF5] font-mono text-[10px] font-bold shadow-[2px_2px_0px_#0A130E]">
              VENUE: F09
            </div>
            <Award className="w-10 h-10 text-[#009865] mb-4" />
            <h3 className="font-serif font-black text-xl text-[#F0FAF5]">
              SIM-CRASH
            </h3>
            <div className="font-mono text-xs text-[#9EB3A8] mt-1 mb-4">
              Interdisciplinary Safety State-Machine Hackathon
            </div>
            <ul className="space-y-2 text-xs font-mono text-[#9EB3A8] pt-4 border-t border-[#9EB3A8]/15">
              <li><span className="text-[#009865]">✓</span> <strong className="text-[#F0FAF5]">Overall Winner & Runner-up</strong></li>
              <li><span className="text-[#009865]">✓</span> <strong className="text-[#F0FAF5]">Best System Architecture</strong> (Round 1)</li>
              <li><span className="text-[#009865]">✓</span> <strong className="text-[#F0FAF5]">Best Simulation Build</strong> (Round 2)</li>
              <li><span className="text-[#009865]">✓</span> <strong className="text-[#F0FAF5]">Most Resilient System</strong> (R3 Crash Injections)</li>
              <li><span className="text-[#009865]">✓</span> Cloud Compute Credits & Lab Subscriptions</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 3. FAQS ACCORDION SECTION                                     */}
      {/* ------------------------------------------------------------- */}
      <section id="faqs" className="py-24 px-6 md:px-16 lg:px-24 max-w-4xl mx-auto border-t border-[#9EB3A8]/20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <FaqAccordion
            items={FAQS_DATA}
            title={
              <>
                Frequently Asked <span className="text-[#009865]">Questions</span>
              </>
            }
            subtitle="Everything you need to know about the non-elimination format, arenas, eligibility, and fees."
          />
        </motion.div>
      </section>
    </div>
  );
}
