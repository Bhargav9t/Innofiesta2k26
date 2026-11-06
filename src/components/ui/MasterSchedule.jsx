import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Clock,
  Trophy,
  Award,
  ChevronDown,
  CheckCircle,
  Ticket,
  Layers,
} from 'lucide-react';
import {
  masterSchedule,
  festMeta,
} from '../../data/innofiestaData';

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
  const [openFaq, setOpenFaq] = useState(null);

  // Quick Register Form State
  const [registered, setRegistered] = useState(false);
  const [teamName, setTeamName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [chosenTrack, setChosenTrack] = useState('rolex');
  const [chosenTier, setChosenTier] = useState('external');
  const [credentialId, setCredentialId] = useState('');

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (!teamName.trim() || !leadEmail.trim()) return;
    setCredentialId(`IF26-PASS-${Math.floor(1000 + Math.random() * 9000)}`);
    setRegistered(true);
  };

  const scheduleData = activeDay === 1 ? masterSchedule.day1 : masterSchedule.day2;

  return (
    <div className="relative z-20 w-full pointer-events-auto">
      {/* ------------------------------------------------------------- */}
      {/* 1. SCHEDULE & TIMELINE SECTION                                */}
      {/* ------------------------------------------------------------- */}
      <section id="schedule" className="py-28 px-6 md:px-16 lg:px-24 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14131B] border border-[#C82038]/40 text-[#F04820] font-mono text-xs uppercase tracking-widest mb-3 shadow-[2px_2px_0px_#0B0C10]">
              <Calendar className="w-3.5 h-3.5 text-[#F04820]" />
              <span>Act V // The Master Timeline</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif font-black text-[#F8FAFC]">
              Two-Day <span className="bg-gradient-to-r from-[#F04820] via-[#C82038] to-[#9F1239] bg-clip-text text-transparent">Master Schedule</span>
            </h2>
            <p className="mt-2 text-sm text-[#94A3B8] max-w-md">
              Synchronized parallel track execution across 18–19 December 2026. Every participant competes in all rounds.
            </p>
          </div>

          {/* Day Toggle Buttons */}
          <div className="flex items-center p-1 rounded-xl bg-[#14131B]/85 backdrop-blur-md border border-white/10 shadow-[3px_3px_0px_#0B0C10]">
            <button
              onClick={() => setActiveDay(1)}
              className={`px-4 py-2 rounded-lg font-mono text-xs transition-all ${
                activeDay === 1
                  ? 'bg-gradient-to-r from-[#F04820] to-[#C82038] text-[#FFF1F2] font-semibold shadow-[2px_2px_0px_#0B0C10]'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              Day 01 (18 Dec 2026)
            </button>
            <button
              onClick={() => setActiveDay(2)}
              className={`px-4 py-2 rounded-lg font-mono text-xs transition-all ${
                activeDay === 2
                  ? 'bg-gradient-to-r from-[#F04820] to-[#C82038] text-[#FFF1F2] font-semibold shadow-[2px_2px_0px_#0B0C10]'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              Day 02 (19 Dec 2026)
            </button>
          </div>
        </div>

        {/* Day Theme Banner */}
        <div className="mb-8 p-4 rounded-xl bg-[#14131B]/75 backdrop-blur-md border border-dashed border-[#C82038]/40 flex items-center justify-between gap-4 max-w-4xl mx-auto">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F04820] lamp-filament-flicker" />
            <span className="font-mono text-xs uppercase tracking-wider text-[#F04820] font-bold">
              {scheduleData.dayLabel}: {scheduleData.date}
            </span>
          </div>
          <span className="font-mono text-xs text-[#94A3B8] hidden sm:inline-block">
            Theme: {scheduleData.theme}
          </span>
        </div>

        {/* Vertical Copper-Stitched Timeline */}
        <div className="relative pl-6 md:pl-10 border-l-2 border-dashed border-[#C82038]/40 space-y-8 max-w-4xl mx-auto">
          {scheduleData.events.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.4 }}
              className="relative diorama-card !p-5 !bg-[#14131B]/80 backdrop-blur-md border border-white/10"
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
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14131B] border border-[#C82038]/40 text-[#F04820] font-mono text-xs uppercase tracking-widest mb-3 shadow-[2px_2px_0px_#0B0C10]">
            <Trophy className="w-3.5 h-3.5 text-[#F04820]" />
            <span>Honors & Recognition</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-black text-[#F8FAFC]">
            Awards <span className="bg-gradient-to-r from-[#F04820] via-[#C82038] to-[#9F1239] bg-clip-text text-transparent">& Rewards Pool</span>
          </h2>
          <p className="mt-2 text-sm text-[#94A3B8]">
            {festMeta.stats.awardsCashPool} with {festMeta.stats.baseCashPool} cash pool. Recognizing practical impact, rhetorical excellence, and resilient systems design.
          </p>
        </div>

        {/* 3 Track Award Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Rolex */}
          <div className="diorama-card !p-8 !bg-[#14131B]/85 backdrop-blur-md border-2 border-[#F04820] shadow-[8px_8px_0px_#0B0C10] relative md:-translate-y-3">
            <div className="absolute top-4 right-4 px-2.5 py-0.5 rounded-full bg-[#F04820] text-[#FFF1F2] font-mono text-[10px] font-bold">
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
          </div>

          {/* Card 2: The Final Word */}
          <div className="diorama-card !p-8 !bg-[#14131B]/80 backdrop-blur-md border border-[#9F1239]/50 shadow-[6px_6px_0px_#0B0C10] relative">
            <div className="absolute top-4 right-4 px-2.5 py-0.5 rounded-full bg-[#9F1239]/20 border border-[#9F1239]/50 text-[#C82038] font-mono text-[10px] font-bold">
              VENUE: F04 / G04
            </div>
            <Award className="w-10 h-10 text-[#C82038] mb-4" />
            <h3 className="font-serif font-black text-xl text-[#F8FAFC]">
              The Final Word
            </h3>
            <div className="font-mono text-xs text-[#C82038] mt-1 mb-4">
              Solo Rhetoric, Debate & Crisis Improvisation
            </div>
            <ul className="space-y-2 text-xs font-mono text-[#94A3B8] pt-4 border-t border-[#25202B]">
              <li>✓ <strong>Overall Winner & Runner-up</strong></li>
              <li>✓ <strong>Best Speaker</strong> (Round 1 Elocution)</li>
              <li>✓ <strong>Best Debater</strong> (Round 2 Cross-Exam)</li>
              <li>✓ <strong>Most Creative Crisis Response</strong> (Round 3 Improv)</li>
              <li>✓ Citation of Distinguished Rhetoric & Trophies</li>
            </ul>
          </div>

          {/* Card 3: SIM-CRASH */}
          <div className="diorama-card !p-8 !bg-[#0E1714]/80 backdrop-blur-md border border-[#0A9574]/50 shadow-[6px_6px_0px_#0B0C10] relative">
            <div className="absolute top-4 right-4 px-2.5 py-0.5 rounded-full bg-[#0A9574]/20 border border-[#0A9574]/50 text-[#0A9574] font-mono text-[10px] font-bold">
              VENUE: F09
            </div>
            <Award className="w-10 h-10 text-[#0A9574] mb-4" />
            <h3 className="font-serif font-black text-xl text-[#F8FAFC]">
              SIM-CRASH
            </h3>
            <div className="font-mono text-xs text-[#0A9574] mt-1 mb-4">
              Interdisciplinary Safety State-Machine Hackathon
            </div>
            <ul className="space-y-2 text-xs font-mono text-[#94A3B8] pt-4 border-t border-[#25202B]">
              <li>✓ <strong>Overall Winner & Runner-up</strong></li>
              <li>✓ <strong>Best System Architecture</strong> (Round 1)</li>
              <li>✓ <strong>Best Simulation Build</strong> (Round 2)</li>
              <li>✓ <strong>Most Resilient System</strong> (R3 Crash Injections)</li>
              <li>✓ Cloud Compute Credits & Lab Subscriptions</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 3. REGISTRATION PASS FORM                                     */}
      {/* ------------------------------------------------------------- */}
      <section id="register" className="py-24 px-6 md:px-16 lg:px-24 max-w-4xl mx-auto border-t border-[#C82038]/20">
        <div className="diorama-card !p-8 sm:!p-10 !bg-[#14131B]/85 backdrop-blur-md border-2 border-dashed border-[#C82038] shadow-[8px_8px_0px_#0B0C10]">
          <div className="flex items-center gap-2 mb-3">
            <Ticket className="w-5 h-5 text-[#F04820]" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#F04820]">
              Participant Credentials // Innofiesta 2026
            </span>
          </div>

          <h2 className="text-3xl font-serif font-black text-[#F8FAFC]">
            Claim Your Spot
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
            {festMeta.policy} Confirm your team table or speaker slot for 18–19 December 2026. Target turnout: {festMeta.turnout.totalTarget} ({festMeta.turnout.external} + {festMeta.turnout.internal}).
          </p>

          {/* Official Fee Structure Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-6 mb-2">
            {festMeta.registrationFees.map((tier) => (
              <div
                key={tier.category}
                className="p-3 rounded-xl bg-[#0B0C10]/80 border border-[#25202B] hover:border-[#F04820]/40 transition-colors"
              >
                <div className="font-mono text-lg font-black text-[#F04820]">
                  {tier.fee}
                </div>
                <div className="text-[11px] font-semibold text-[#F8FAFC] mt-0.5 leading-snug">
                  {tier.category}
                </div>
                <div className="text-[10px] text-[#94A3B8] mt-1 font-mono">
                  {tier.note}
                </div>
              </div>
            ))}
          </div>

          {!registered ? (
            <form onSubmit={handleRegisterSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-[#F8FAFC] mb-1.5">
                    Team Name / Speaker Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    placeholder="e.g. EcoEngineers / John Doe"
                    className="w-full px-4 py-3 rounded-lg bg-[#0B0C10]/80 border border-[#25202B] text-[#F8FAFC] placeholder-[#94A3B8]/50 text-sm focus:outline-none focus:border-[#F04820] shadow-[inset_2px_2px_4px_rgba(0,0,0,0.6)]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-[#F8FAFC] mb-1.5">
                    Lead Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    placeholder="lead@university.edu"
                    className="w-full px-4 py-3 rounded-lg bg-[#0B0C10]/80 border border-[#25202B] text-[#F8FAFC] placeholder-[#94A3B8]/50 text-sm focus:outline-none focus:border-[#F04820] shadow-[inset_2px_2px_4px_rgba(0,0,0,0.6)]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-[#F8FAFC] mb-1.5">
                    Delegate Fee Tier
                  </label>
                  <select
                    value={chosenTier}
                    onChange={(e) => setChosenTier(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-[#0B0C10]/80 border border-[#25202B] text-[#F8FAFC] text-sm focus:outline-none focus:border-[#F04820]"
                  >
                    <option value="external">External Delegate (₹800 — Kits + Dining)</option>
                    <option value="internal-lunch">Internal HITAM (₹400 — With Lunch)</option>
                    <option value="internal-nolunch">Internal HITAM (₹300 — Without Lunch)</option>
                    <option value="oc">Organizing Committee (₹200)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-[#F8FAFC] mb-1.5">
                    Select Flagship Track
                  </label>
                  <select
                    value={chosenTrack}
                    onChange={(e) => setChosenTrack(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-[#0B0C10]/80 border border-[#25202B] text-[#F8FAFC] text-sm focus:outline-none focus:border-[#F04820]"
                  >
                    <option value="rolex">
                      Rolex (Teams of 3–4 • AB Ground 6m×6m Canvas)
                    </option>
                    <option value="final-word">
                      The Final Word (Solo • F04/G04 Elocution & Debate)
                    </option>
                    <option value="simcrash">
                      SIM-CRASH (Teams of 3–4 • F09 Interdisciplinary Lab)
                    </option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full craft-button mt-4 !py-3.5 text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Ticket className="w-4 h-4" />
                <span>Stamp Soundstage Pass</span>
              </button>
            </form>
          ) : (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mt-8 p-6 rounded-xl bg-[#0B0C10]/90 backdrop-blur-md border-2 border-dashed border-[#0A9574] shadow-[5px_5px_0px_#0B0C10] text-center"
            >
              <CheckCircle className="w-12 h-12 text-[#0A9574] mx-auto mb-3" />
              <h3 className="font-serif font-black text-2xl text-[#F8FAFC]">
                Pass Stamped & Reserved!
              </h3>
              <p className="text-sm text-[#94A3B8] mt-1">
                Allocated to <strong className="text-[#F04820]">{teamName}</strong> ({leadEmail})
              </p>
              <div className="mt-2 text-xs font-mono text-[#F04820]">
                Track: {chosenTrack.toUpperCase()} • Tier: {chosenTier.toUpperCase()}
              </div>
              <div className="mt-4 inline-block font-mono text-sm px-4 py-1.5 rounded-lg bg-[#25202B] text-[#F04820] border border-[#C82038]/40 shadow-[3px_3px_0px_#0B0C10]">
                OFFICIAL CREDENTIAL: {credentialId}
              </div>
              <p className="text-xs text-[#94A3B8] mt-3">
                Confirmation packet sent to your inbox. Your place at HITAM Green Campus is secured for 18–19 December 2026.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 4. FAQS ACCORDION SECTION                                     */}
      {/* ------------------------------------------------------------- */}
      <section id="faqs" className="py-24 px-6 md:px-16 lg:px-24 max-w-4xl mx-auto border-t border-[#C82038]/20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-black text-[#F8FAFC]">
            Frequently Asked <span className="bg-gradient-to-r from-[#F04820] to-[#C82038] bg-clip-text text-transparent">Questions</span>
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#94A3B8]">
            Everything you need to know about the soundstage guidelines.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS_DATA.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className="diorama-card !p-5 !bg-[#14131B]/80 backdrop-blur-md border border-white/10 cursor-pointer"
                onClick={() => setOpenFaq(isOpen ? null : index)}
              >
                <div className="flex items-center justify-between gap-4">
                  <h4 className="font-serif font-bold text-base sm:text-lg text-[#F8FAFC]">
                    {faq.q}
                  </h4>
                  <ChevronDown
                    className={`w-5 h-5 text-[#F04820] transition-transform duration-200 shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </div>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="mt-3 text-xs sm:text-sm text-[#94A3B8] leading-relaxed border-t border-white/10 pt-3">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

