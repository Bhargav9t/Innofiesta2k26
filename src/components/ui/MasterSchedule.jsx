import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  Trophy,
  Award,
  Ticket,
  Layers,
  ArrowRight,
} from 'lucide-react';
import {
  masterSchedule,
  festMeta,
} from '../../data/innofiestaData';
import FaqAccordion from './faq-accordion';

const FAQS_DATA = [
  {
    q: 'What is the non-elimination policy at Innofiesta 2026?',
    a: 'In line with IUCEE-EWB educational principles, all three flagship tracks (Rolex, The Final Word, and SIM-CRASH) are 100% non-elimination. Every registered team and participant competes across all three rounds, ensuring complete learning, iterative feedback, and hands-on exposure from start to finish.',
  },
  {
    q: 'When and where is Innofiesta 2026 being held?',
    a: 'Innofiesta 2026 takes place on 18–19 December 2026 at the green campus of Hyderabad Institute of Technology and Management (HITAM), Medchal, Hyderabad (India’s first green campus with LEED/IGBC Gold certification). Competition arenas are assigned to AB Ground (Rolex 6m×6m canvas), F04/G04 (The Final Word), and F09 (SIM-CRASH).',
  },
  {
    q: 'What are the three flagship competition tracks?',
    a: '1) Rolex (formerly Innovation Monopoly): A high-energy sprint on a 6m×6m floor canvas at AB Ground where teams roll jumbo foam dice for 10 UN SDGs, adapt to the spinning Wheel of Chaos, and pitch a live commercial ad. 2) The Final Word: An individual 3-round speech, solo debate, and improvised crisis rhetoric arena in F04/G04. 3) SIM-CRASH: An interdisciplinary hackathon in F09 across Mech, EEE, ECE & CSE where teams architect safety state machines and survive real-time disaster injections.',
  },
  {
    q: 'Do teams need to bring physical hardware for SIM-CRASH?',
    a: 'No physical hardware is required for SIM-CRASH. The entire track is simulation-based; teams build decision logic, state machines, and sensor-actuator control loops in virtual environments (such as Wokwi, Tinkercad, Python SimPy, or Proteus). Judges inject live virtual crash scenarios during Round 3.',
  },
  {
    q: 'Who is eligible to participate and how are teams formed?',
    a: 'Undergraduate and postgraduate students across all disciplines and universities are welcome. Rolex teams consist of 3–4 members, SIM-CRASH teams consist of 3–4 members (interdisciplinary teams across Mech, EEE, ECE & CSE recommended), and The Final Word is a solo/individual track.',
  },
  {
    q: 'What are the registration fees and prize pools?',
    a: 'Registration fees are: ₹800 for External participants (including food and kits), ₹300 (without lunch) or ₹400 (with lunch) for Internal HITAM students, and ₹200 for Organizing Committee members. The festival features an awards pool of up to ₹1,00,000 (1 Lakh poster target / ₹60,000 base cash pool) plus IUCEE incubation and trophies.',
  },
  {
    q: 'When and where are the Culturals held?',
    a: 'The Flagship Culturals are held exclusively at the end of Day 2 (19 December 2026) from 04:30 PM to 06:30 PM at the HITAM Open Air Theatre, celebrating right after the Grand Award Ceremony.',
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
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full clay-pill text-[#F04820] font-mono text-xs uppercase tracking-widest mb-3">
              <Calendar className="w-3.5 h-3.5 text-[#F04820]" />
              <span>Act V // The Master Timeline</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif font-black text-[#F8FAFC]">
              Two-Day <span className="bg-gradient-to-r from-[#F04820] via-[#C82038] to-[#9F1239] bg-clip-text text-transparent">Master Schedule</span>
            </h2>
            <p className="mt-2 text-sm text-[#94A3B8] max-w-md">
              Synchronized parallel track execution across 18–19 December 2026. Every participant competes in all rounds.
            </p>
          </motion.div>

          {/* Day Toggle Buttons (Claymorphic) */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center p-1.5 rounded-2xl clay-inset"
          >
            <button
              onClick={() => setActiveDay(1)}
              className={`px-4 py-2 rounded-xl font-mono text-xs transition-all ${
                activeDay === 1
                  ? 'bg-gradient-to-r from-[#F04820] to-[#C82038] text-[#FFF1F2] font-semibold shadow-[0_2px_10px_rgba(240,72,32,0.4)]'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              Day 01 (18 Dec 2026)
            </button>
            <button
              onClick={() => setActiveDay(2)}
              className={`px-4 py-2 rounded-xl font-mono text-xs transition-all ${
                activeDay === 2
                  ? 'bg-gradient-to-r from-[#F04820] to-[#C82038] text-[#FFF1F2] font-semibold shadow-[0_2px_10px_rgba(240,72,32,0.4)]'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              Day 02 (19 Dec 2026)
            </button>
          </motion.div>
        </div>

        {/* Day Theme Banner in Claymorphic Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 p-4 sm:p-5 rounded-2xl clay-card flex items-center justify-between gap-4 max-w-4xl mx-auto"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F04820] lamp-filament-flicker" />
            <span className="font-mono text-xs uppercase tracking-wider text-[#F04820] font-bold">
              {scheduleData.dayLabel}: {scheduleData.date}
            </span>
          </div>
          <span className="font-mono text-xs text-[#94A3B8] hidden sm:inline-block">
            Theme: {scheduleData.theme}
          </span>
        </motion.div>

        {/* Vertical Copper-Stitched Timeline */}
        <div className="relative pl-6 md:pl-10 border-l-2 border-dashed border-[#C82038]/40 space-y-8 max-w-4xl mx-auto">
          {scheduleData.events.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.4 }}
              className="relative clay-card !p-5"
            >
              {/* Timeline Copper Node Rivet */}
              <div className="absolute -left-[31px] md:-left-[47px] top-6 w-4 h-4 rounded-full bg-[#0B0C10] border-2 border-[#F04820] shadow-[0_0_8px_rgba(240,72,32,0.7)] flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C82038]" />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-xs text-[#F04820] font-semibold">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{item.time} ({item.duration})</span>
                </div>
                <span className="font-mono text-[10px] text-[#94A3B8] uppercase">
                  {item.venue}
                </span>
              </div>

              <h4 className="font-serif font-black text-lg sm:text-xl text-[#F8FAFC] mt-1.5">
                {item.title}
              </h4>
              <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
                {item.description}
              </p>

              {/* Parallel Tracks Sub-Card (if applicable) */}
              {item.parallelTracks && (
                <div className="mt-4 pt-3 border-t border-[#25202B] space-y-2">
                  <div className="font-mono text-[11px] text-[#F04820] uppercase tracking-wider font-semibold flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[#F04820]" />
                    <span>Parallel Arenas (All Running Simultaneously):</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-[#0B0C10]/70 border border-[#F04820]/35">
                      <strong className="text-[#F04820] block font-mono text-[11px]">
                        Rolex (AB Ground):
                      </strong>
                      <span className="text-[#94A3B8] text-[11px] leading-tight block mt-0.5">
                        {item.parallelTracks.rolex || item.parallelTracks.innoQuest || item.parallelTracks.innovationMonopoly}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#0B0C10]/70 border border-[#C82038]/35">
                      <strong className="text-[#C82038] block font-mono text-[11px]">
                        The Final Word (F04/G04):
                      </strong>
                      <span className="text-[#94A3B8] text-[11px] leading-tight block mt-0.5">
                        {item.parallelTracks.finalWord}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#0B0C10]/70 border border-[#0A9574]/35">
                      <strong className="text-[#0A9574] block font-mono text-[11px]">
                        SIM-CRASH (F09):
                      </strong>
                      <span className="text-[#94A3B8] text-[11px] leading-tight block mt-0.5">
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
      <section id="prizes" className="py-24 px-6 md:px-16 lg:px-24 max-w-7xl mx-auto border-t border-[#C82038]/20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full clay-pill text-[#F04820] font-mono text-xs uppercase tracking-widest mb-3">
            <Trophy className="w-3.5 h-3.5 text-[#F04820]" />
            <span>Honors & Recognition</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-black text-[#F8FAFC]">
            Awards <span className="bg-gradient-to-r from-[#F04820] via-[#C82038] to-[#9F1239] bg-clip-text text-transparent">& Rewards Pool</span>
          </h2>
          <p className="mt-2 text-sm text-[#94A3B8]">
            {festMeta.stats.awardsCashPool} with {festMeta.stats.baseCashPool} cash pool. Recognizing practical impact, rhetorical excellence, and resilient systems design.
          </p>
        </motion.div>

        {/* 3 Track Award Cards in Dark Brutalism */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Rolex */}
          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="clay-card !p-8 border-2 border-[#F04820] relative md:-translate-y-3 shadow-[6px_6px_0px_#F04820]"
          >
            <div className="absolute top-4 right-4 px-2.5 py-0.5 rounded bg-[#F04820] text-[#FFF1F2] font-mono text-[10px] font-bold shadow-[2px_2px_0px_#000000]">
              AB GROUND 6M×6M CANVAS
            </div>
            <Trophy className="w-12 h-12 text-[#F04820] mb-4" />
            <h3 className="font-serif font-black text-2xl text-[#F8FAFC]">
              Rolex
            </h3>
            <div className="font-mono text-xs text-[#F04820] mt-1 mb-4">
              (Formerly Innovation Monopoly) • UN SDGs & Wheel of Chaos
            </div>
            <ul className="space-y-2 text-xs font-mono text-[#F8FAFC]/90 pt-4 border-t border-[#F04820]/30">
              <li className="flex items-center gap-2">
                <span className="text-[#0A9574]">✓</span> <strong>Overall Winner</strong>, First & Second Runners-up
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#F04820]">★</span> <strong>Best Collaborators Award</strong> (Bazaar Trades)
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#0A9574]">✓</span> <strong>Most Creative Commercial Skit</strong>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#0A9574]">✓</span> <strong>Best Chaos Wheel Adaptation Award</strong>
              </li>
            </ul>
          </motion.div>

          {/* Card 2: The Final Word */}
          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="clay-card !p-8 border-2 border-[#9F1239] relative shadow-[4px_4px_0px_#000000]"
          >
            <div className="absolute top-4 right-4 px-2.5 py-0.5 rounded bg-[#9F1239]/20 border border-[#9F1239] text-[#C82038] font-mono text-[10px] font-bold shadow-[2px_2px_0px_#000000]">
              VENUE: F04 / G04
            </div>
            <Award className="w-10 h-10 text-[#C82038] mb-4" />
            <h3 className="font-serif font-black text-xl text-[#F8FAFC]">
              The Final Word
            </h3>
            <div className="font-mono text-xs text-[#C82038] mt-1 mb-4">
              Solo Rhetoric, Debate & Crisis Improvisation
            </div>
            <ul className="space-y-2 text-xs font-mono text-[#94A3B8] pt-4 border-t border-white/10">
              <li>✓ <strong>Overall Winner & Runner-up</strong></li>
              <li>✓ <strong>Best Speaker</strong> (Round 1 Elocution)</li>
              <li>✓ <strong>Best Debater</strong> (Round 2 Cross-Exam)</li>
              <li>✓ <strong>Most Creative Crisis Response</strong> (Round 3 Improv)</li>
              <li>✓ Citation of Distinguished Rhetoric & Trophies</li>
            </ul>
          </motion.div>

          {/* Card 3: SIM-CRASH */}
          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="clay-card-teal !p-8 border-2 border-[#0A9574] relative shadow-[4px_4px_0px_#000000]"
          >
            <div className="absolute top-4 right-4 px-2.5 py-0.5 rounded bg-[#0A9574]/20 border border-[#0A9574] text-[#0A9574] font-mono text-[10px] font-bold shadow-[2px_2px_0px_#000000]">
              VENUE: F09
            </div>
            <Award className="w-10 h-10 text-[#0A9574] mb-4" />
            <h3 className="font-serif font-black text-xl text-[#F8FAFC]">
              SIM-CRASH
            </h3>
            <div className="font-mono text-xs text-[#0A9574] mt-1 mb-4">
              Interdisciplinary Safety State-Machine Hackathon
            </div>
            <ul className="space-y-2 text-xs font-mono text-[#94A3B8] pt-4 border-t border-white/10">
              <li>✓ <strong>Overall Winner & Runner-up</strong></li>
              <li>✓ <strong>Best System Architecture</strong> (Round 1)</li>
              <li>✓ <strong>Best Simulation Build</strong> (Round 2)</li>
              <li>✓ <strong>Most Resilient System</strong> (R3 Crash Injections)</li>
              <li>✓ Cloud Compute Credits & Lab Subscriptions</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 3. REGISTRATION PORTAL GATEWAY (Formal & Accredited)          */}
      {/* ------------------------------------------------------------- */}
      <section id="register" className="py-24 px-6 md:px-16 lg:px-24 max-w-5xl mx-auto border-t border-[#C82038]/20">
        <motion.div
          initial={{ opacity: 0, y: 35, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="clay-card !p-8 sm:!p-10 border-2 border-[#C82038] relative overflow-hidden shadow-[6px_6px_0px_#000000]"
        >
          {/* Institutional Header Banner */}
          <div className="flex items-center gap-2 mb-3">
            <Ticket className="w-5 h-5 text-[#F04820]" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#F04820] font-bold">
              Official Delegate Registration Portal // Innofiesta 2026
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-serif font-black text-[#F8FAFC]">
            Claim Your Spot
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#94A3B8] max-w-2xl leading-relaxed mb-6">
            Official bonafide registration is hosted on our dedicated accreditation portal. Separate formal dossiers are recorded for each individual teammate with roll number verification, campus residency allocation, and institutional admit passes.
          </p>

          {/* Direct CTA to Official Portal */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-[#0B0D14] border border-[#0A9574]/40">
            <div>
              <div className="font-mono text-xs text-[#0A9574] font-bold uppercase tracking-wider">
                Official Institutional Letterhead & Multi-Teammate Dossiers
              </div>
              <div className="text-xs text-[#94A3B8] mt-0.5">
                Separate roll numbers, individual department passes, and bank remittance UTR audit.
              </div>
            </div>

            <a
              href="/register"
              className="craft-button !py-3.5 !px-8 text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 whitespace-nowrap shadow-[0_4px_20px_rgba(240,72,32,0.4)]"
            >
              <span>Open Official Registration Portal</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 4. FAQS ACCORDION SECTION (VengeanceUI Animated Accordion)     */}
      {/* ------------------------------------------------------------- */}
      <section id="faqs" className="py-24 px-6 md:px-16 lg:px-24 max-w-4xl mx-auto border-t border-[#C82038]/20">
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
                Frequently Asked <span className="bg-gradient-to-r from-[#F04820] via-[#C82038] to-[#9F1239] bg-clip-text text-transparent">Questions</span>
              </>
            }
            subtitle="Everything you need to know about the non-elimination format, arenas, eligibility, and fees."
          />
        </motion.div>
      </section>
    </div>
  );
}

