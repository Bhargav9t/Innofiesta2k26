import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Clock,
  Trophy,
  Award,
  ChevronDown,
  MapPin,
  Mail,
  Phone,
  ExternalLink,
  ShieldCheck,
  CheckCircle,
  Ticket,
  Layers,
} from 'lucide-react';
import { useStage } from '../../context/StageContext';
import {
  masterSchedule,
  festMeta,
} from '../../data/innofiestaData';

const FAQS_DATA = [
  {
    q: 'What is the non-elimination policy at Innofiesta 2026?',
    a: 'In line with IUCEE-EWB educational principles, all three flagship tracks (Rolex, The Final Word, and SIM-CRASH) are 100% non-elimination. Every registered team and participant competes across all three rounds, ensuring complete learning, iteration, and hands-on exposure from start to finish.',
  },
  {
    q: 'When and where is Innofiesta 2026 being held?',
    a: 'Innofiesta 2026 takes place on 18–19 December 2026 at the green campus of Hyderabad Institute of Technology and Management (HITAM), Medchal, Hyderabad. HITAM is recognized as India’s first green campus with LEED/IGBC Gold certification.',
  },
  {
    q: 'What are the three flagship competition tracks?',
    a: '1) Rolex (formerly Innovation Monopoly): A high-energy sprint on a 6m×6m floor canvas at AB Ground where teams roll jumbo foam dice for 10 UN SDGs, adapt to the spinning Wheel of Chaos, and pitch a live commercial ad. 2) The Final Word: An individual 3-round speech, solo debate, and improvised rhetoric arena. 3) SIM-CRASH: A software-based hackathon where teams architect and live-test safety state machines under injected disaster crash scenarios.',
  },
  {
    q: 'Do teams need to bring physical hardware for SimCrash?',
    a: 'No physical hardware is required for SIM-CRASH. The entire track is simulation-based; teams build decision logic and state-machine controllers in virtual environments (such as Wokwi, Tinkercad, Python SimPy, or Proteus). Judges inject live virtual crash scenarios during Round 3.',
  },
  {
    q: 'Who is eligible to participate and how are teams formed?',
    a: 'Undergraduate and postgraduate students across all disciplines and universities are welcome. Rolex teams consist of 3–4 members, SIM-CRASH teams consist of 3–4 members, and The Final Word is a solo/individual track.',
  },
  {
    q: 'Are food and accommodation provided for outstation participants?',
    a: 'Yes, full hospitality, organic meals at the dining greens, and campus accommodation are arranged by IUCEE-EWB HITAM for registered outstation teams throughout both days.',
  },
];

export default function ScheduleAndFooter() {
  const { isCameraSettled } = useStage();
  const [activeDay, setActiveDay] = useState(1);
  const [openFaq, setOpenFaq] = useState(null);

  // Quick Register Form State
  const [registered, setRegistered] = useState(false);
  const [teamName, setTeamName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [chosenTrack, setChosenTrack] = useState('rolex');
  const [credentialId, setCredentialId] = useState('');

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (!teamName.trim() || !leadEmail.trim()) return;
    setCredentialId(`IF26-PASS-${Math.floor(1000 + Math.random() * 9000)}`);
    setRegistered(true);
  };

  const scheduleData = activeDay === 1 ? masterSchedule.day1 : masterSchedule.day2;

  if (!isCameraSettled) return null;

  return (
    <div className="relative z-20 w-full pointer-events-auto">
      {/* ----------------------------------------------------------------- */}
      {/* 1. SCHEDULE SECTION */}
      {/* ----------------------------------------------------------------- */}
      <section id="schedule" className="py-24 px-6 md:px-16 lg:px-24 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E2024] border border-[#C2410C]/40 text-[#D97706] font-mono text-xs uppercase tracking-widest mb-3 shadow-[2px_2px_0px_#0D0E11]">
              <Calendar className="w-3.5 h-3.5 text-[#EA580C]" />
              <span>Two-Day Master Timeline</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif font-black text-[#F4F1EA]">
              Schedule <span className="text-[#EA580C]">& Timeline</span>
            </h2>
            <p className="mt-2 text-sm text-[#A1A1AA] max-w-md">
              Synchronized two-day event sequence with parallel flagships running non-elimination rounds.
            </p>
          </div>

          {/* Day Toggle Buttons */}
          <div className="flex items-center p-1 rounded-lg bg-[#1E2024] border border-[#27272A] shadow-[3px_3px_0px_#0D0E11]">
            <button
              onClick={() => setActiveDay(1)}
              className={`px-4 py-2 rounded-md font-mono text-xs transition-all ${
                activeDay === 1
                  ? 'bg-[#C2410C] text-[#F4F1EA] font-semibold shadow-[2px_2px_0px_#0D0E11]'
                  : 'text-[#A1A1AA] hover:text-[#F4F1EA]'
              }`}
            >
              Day 01 (18 Dec)
            </button>
            <button
              onClick={() => setActiveDay(2)}
              className={`px-4 py-2 rounded-md font-mono text-xs transition-all ${
                activeDay === 2
                  ? 'bg-[#C2410C] text-[#F4F1EA] font-semibold shadow-[2px_2px_0px_#0D0E11]'
                  : 'text-[#A1A1AA] hover:text-[#F4F1EA]'
              }`}
            >
              Day 02 (19 Dec)
            </button>
          </div>
        </div>

        {/* Day Theme Banner */}
        <div className="mb-8 p-4 rounded-xl bg-[#1E2024]/80 border border-dashed border-[#EA580C]/40 flex items-center justify-between gap-4 max-w-4xl mx-auto">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EA580C] lamp-filament-flicker" />
            <span className="font-mono text-xs uppercase tracking-wider text-[#D97706] font-bold">
              {scheduleData.dayLabel}: {scheduleData.date}
            </span>
          </div>
          <span className="font-mono text-xs text-[#A1A1AA] hidden sm:inline-block">
            Theme: {scheduleData.theme}
          </span>
        </div>

        {/* Vertical Copper-Stitched Timeline */}
        <div className="relative pl-6 md:pl-10 border-l-2 border-dashed border-[#EA580C]/50 space-y-8 max-w-4xl mx-auto">
          {scheduleData.events.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.4 }}
              className="relative diorama-card !p-5 !bg-[#1E2024]/90 backdrop-blur-md"
            >
              {/* Timeline Copper Node Rivet */}
              <div className="absolute -left-[31px] md:-left-[47px] top-6 w-4 h-4 rounded-full bg-[#121316] border-2 border-[#EA580C] shadow-[0_0_8px_rgba(234,88,12,0.6)] flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D97706]" />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-xs text-[#EA580C] font-semibold">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{item.time} ({item.duration})</span>
                </div>
                <span className="font-mono text-[10px] text-[#A1A1AA] uppercase">
                  {item.venue}
                </span>
              </div>

              <h4 className="font-serif font-black text-lg sm:text-xl text-[#F4F1EA] mt-1.5">
                {item.title}
              </h4>
              <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1">
                {item.description}
              </p>

              {/* Parallel Tracks Sub-Card (if applicable) */}
              {item.parallelTracks && (
                <div className="mt-4 pt-3 border-t border-[#27272A] space-y-2">
                  <div className="font-mono text-[11px] text-[#D97706] uppercase tracking-wider font-semibold flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[#EA580C]" />
                    <span>Parallel Arenas (All Running Simultaneously):</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                    <div className="p-2.5 rounded bg-[#121316] border border-[#EA580C]/30">
                      <strong className="text-[#EA580C] block font-mono text-[11px]">
                        Rolex (AB Ground):
                      </strong>
                      <span className="text-[#A1A1AA] text-[11px] leading-tight block mt-0.5">
                        {item.parallelTracks.rolex || item.parallelTracks.innoQuest || item.parallelTracks.innovationMonopoly}
                      </span>
                    </div>
                    <div className="p-2.5 rounded bg-[#121316] border border-[#D97706]/30">
                      <strong className="text-[#D97706] block font-mono text-[11px]">
                        Final Word:
                      </strong>
                      <span className="text-[#A1A1AA] text-[11px] leading-tight block mt-0.5">
                        {item.parallelTracks.finalWord}
                      </span>
                    </div>
                    <div className="p-2.5 rounded bg-[#121316] border border-[#48A842]/30">
                      <strong className="text-[#48A842] block font-mono text-[11px]">
                        SimCrash:
                      </strong>
                      <span className="text-[#A1A1AA] text-[11px] leading-tight block mt-0.5">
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

      {/* ----------------------------------------------------------------- */}
      {/* 2. PRIZE SPOTLIGHT SECTION */}
      {/* ----------------------------------------------------------------- */}
      <section id="prizes" className="py-24 px-6 md:px-16 lg:px-24 max-w-7xl mx-auto border-t border-[#C2410C]/20">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E2024] border border-[#D97706]/40 text-[#D97706] font-mono text-xs uppercase tracking-widest mb-3 shadow-[2px_2px_0px_#0D0E11]">
            <Trophy className="w-3.5 h-3.5 text-[#D97706]" />
            <span>Honors & Recognition</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-black text-[#F4F1EA]">
            Awards <span className="text-[#EA580C]">& Rewards Pool</span>
          </h2>
          <p className="mt-2 text-sm text-[#A1A1AA]">
            {festMeta.stats.awardsCashPool}. Recognizing practical impact, rhetorical excellence, and resilient systems design.
          </p>
        </div>

        {/* 3 Track Award Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Innovation Monopoly */}
          <div className="diorama-card !p-8 !bg-[#27272A] border-2 border-[#EA580C] shadow-[8px_8px_0px_#0D0E11] relative md:-translate-y-3">
            <div className="absolute top-4 right-4 px-2.5 py-0.5 rounded-full bg-[#EA580C] text-[#F4F1EA] font-mono text-[10px] font-bold">
              AB GROUND 6M×6M CANVAS
            </div>
            <Trophy className="w-12 h-12 text-[#EA580C] mb-4" />
            <h3 className="font-serif font-black text-2xl text-[#F4F1EA]">
              Rolex
            </h3>
            <div className="font-mono text-xs text-[#D97706] mt-1 mb-4">
              (Formerly Innovation Monopoly) • UN SDGs & Wheel of Chaos
            </div>
            <ul className="space-y-2 text-xs font-mono text-[#F4F1EA]/90 pt-4 border-t border-[#EA580C]/30">
              <li className="flex items-center gap-2">
                <span className="text-[#48A842]">✓</span> <strong>Overall Winner</strong> & Runner-up
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#EA580C]">★</span> <strong>Best Collaborator Award</strong> (R2 & R3)
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#48A842]">✓</span> Direct IUCEE Global Incubation Grant
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#48A842]">✓</span> Maker Hardware Prototyping Toolkits
              </li>
            </ul>
          </div>

          {/* Card 2: The Final Word */}
          <div className="diorama-card !p-8 !bg-[#1E2024] border border-[#D97706]/50 shadow-[6px_6px_0px_#0D0E11]">
            <Award className="w-10 h-10 text-[#D97706] mb-4" />
            <h3 className="font-serif font-black text-xl text-[#F4F1EA]">
              The Final Word
            </h3>
            <div className="font-mono text-xs text-[#D97706] mt-1 mb-4">
              Solo Rhetoric, Debate & Improvisation
            </div>
            <ul className="space-y-2 text-xs font-mono text-[#A1A1AA] pt-4 border-t border-[#27272A]">
              <li>✓ <strong>Overall Winner & Runner-up</strong></li>
              <li>✓ <strong>Best Speaker</strong> (Round 1 Elocution)</li>
              <li>✓ <strong>Best Debater</strong> (Round 2 Cross-Exam)</li>
              <li>✓ <strong>Most Creative Response</strong> (Round 3 Improv)</li>
              <li>✓ Citation of Distinguished Rhetoric</li>
            </ul>
          </div>

          {/* Card 3: SimCrash */}
          <div className="diorama-card !p-8 !bg-[#1E2024] border border-[#48A842]/50 shadow-[6px_6px_0px_#0D0E11]">
            <Award className="w-10 h-10 text-[#48A842] mb-4" />
            <h3 className="font-serif font-black text-xl text-[#F4F1EA]">
              SimCrash
            </h3>
            <div className="font-mono text-xs text-[#48A842] mt-1 mb-4">
              Automated Safety & Crash Resilience
            </div>
            <ul className="space-y-2 text-xs font-mono text-[#A1A1AA] pt-4 border-t border-[#27272A]">
              <li>✓ <strong>Overall Winner & Runner-up</strong></li>
              <li>✓ <strong>Best System Architecture</strong> (Round 1)</li>
              <li>✓ <strong>Best Simulation Build</strong> (Round 2)</li>
              <li>✓ <strong>Most Resilient System</strong> (R3 Crash Injections)</li>
              <li>✓ Cloud Compute Credits & Lab Subscriptions</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------------- */}
      {/* 3. REGISTRATION PASS FORM */}
      {/* ----------------------------------------------------------------- */}
      <section id="register" className="py-24 px-6 md:px-16 lg:px-24 max-w-4xl mx-auto border-t border-[#C2410C]/20">
        <div className="diorama-card !p-8 sm:!p-10 !bg-[#1E2024]/95 border-2 border-dashed border-[#C2410C] shadow-[8px_8px_0px_#0D0E11]">
          <div className="flex items-center gap-2 mb-3">
            <Ticket className="w-5 h-5 text-[#EA580C]" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#D97706]">
              Participant Credentials // Innofiesta 2026
            </span>
          </div>

          <h2 className="text-3xl font-serif font-black text-[#F4F1EA]">
            Claim Your Spot
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[#A1A1AA]">
            {festMeta.policy} Confirm your team table or speaker slot for 18–19 December 2026.
          </p>

          {!registered ? (
            <form onSubmit={handleRegisterSubmit} className="mt-8 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-[#F4F1EA] mb-1.5">
                    Team Name / Speaker Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    placeholder="e.g. EcoEngineers / John Doe"
                    className="w-full px-4 py-3 rounded-lg bg-[#121316] border border-[#27272A] text-[#F4F1EA] placeholder-[#A1A1AA]/50 text-sm focus:outline-none focus:border-[#EA580C] shadow-[inset_2px_2px_4px_rgba(0,0,0,0.6)]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-[#F4F1EA] mb-1.5">
                    Lead Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    placeholder="lead@university.edu"
                    className="w-full px-4 py-3 rounded-lg bg-[#121316] border border-[#27272A] text-[#F4F1EA] placeholder-[#A1A1AA]/50 text-sm focus:outline-none focus:border-[#EA580C] shadow-[inset_2px_2px_4px_rgba(0,0,0,0.6)]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-[#F4F1EA] mb-1.5">
                  Select Flagship Track
                </label>
                <select
                  value={chosenTrack}
                  onChange={(e) => setChosenTrack(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-[#121316] border border-[#27272A] text-[#F4F1EA] text-sm focus:outline-none focus:border-[#EA580C]"
                >
                  <option value="rolex">
                    Rolex (3–4 Makers • AB Ground 6m×6m Canvas)
                  </option>
                  <option value="final-word">
                    The Final Word (Solo • Elocution, Debate & Improvised Final)
                  </option>
                  <option value="simcrash">
                    SimCrash (3–5 Engineers • Automated Safety State-Machine Hackathon)
                  </option>
                </select>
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
              className="mt-8 p-6 rounded-xl bg-[#121316] border-2 border-dashed border-[#48A842] shadow-[5px_5px_0px_#0D0E11] text-center"
            >
              <CheckCircle className="w-12 h-12 text-[#48A842] mx-auto mb-3" />
              <h3 className="font-serif font-black text-2xl text-[#F4F1EA]">
                Pass Stamped & Reserved!
              </h3>
              <p className="text-sm text-[#A1A1AA] mt-1">
                Allocated to <strong className="text-[#EA580C]">{teamName}</strong> ({leadEmail})
              </p>
              <div className="mt-4 inline-block font-mono text-sm px-4 py-1.5 rounded-lg bg-[#27272A] text-[#D97706] border border-[#C2410C]/40 shadow-[3px_3px_0px_#0D0E11]">
                OFFICIAL CREDENTIAL: {credentialId}
              </div>
              <p className="text-xs text-[#A1A1AA] mt-3">
                Confirmation packet sent to your inbox. Your place under the overhead filament is secured for 18–19 December 2026.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* ----------------------------------------------------------------- */}
      {/* 4. FAQS ACCORDION SECTION */}
      {/* ----------------------------------------------------------------- */}
      <section id="faqs" className="py-24 px-6 md:px-16 lg:px-24 max-w-4xl mx-auto border-t border-[#C2410C]/20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-black text-[#F4F1EA]">
            Frequently Asked <span className="text-[#EA580C]">Questions</span>
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#A1A1AA]">
            Everything you need to know about the soundstage guidelines.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS_DATA.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className="diorama-card !p-5 !bg-[#1E2024]/90 border border-[#27272A] cursor-pointer"
                onClick={() => setOpenFaq(isOpen ? null : index)}
              >
                <div className="flex items-center justify-between gap-4">
                  <h4 className="font-serif font-bold text-base sm:text-lg text-[#F4F1EA]">
                    {faq.q}
                  </h4>
                  <ChevronDown
                    className={`w-5 h-5 text-[#EA580C] transition-transform duration-200 shrink-0 ${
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
                      <p className="mt-3 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed border-t border-[#27272A] pt-3">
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

      {/* ----------------------------------------------------------------- */}
      {/* 5. FOOTER */}
      {/* ----------------------------------------------------------------- */}
      <footer className="mt-16 border-t border-dashed border-[#C2410C]/40 bg-[#0D0E11]/95 pt-16 pb-12 px-6 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Col 1: Identity & Backlink */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#EA580C] lamp-filament-flicker" />
              <h3 className="font-serif font-black text-2xl text-[#F4F1EA]">
                {festMeta.title}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#A1A1AA] max-w-md leading-relaxed">
              Organized by {festMeta.organizer.name}. 
              Pioneering tactile stop-motion craft, UN SDG systems thinking, and resilient safety automation.
            </p>

            {/* Official Chapter Backlink Badge */}
            <div className="pt-2">
              <a
                href={festMeta.organizer.parentChapterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1E2024] border border-[#C2410C]/50 hover:border-[#EA580C] text-[#F4F1EA] font-mono text-xs shadow-[3px_3px_0px_#0D0E11] transition-all group"
              >
                <ShieldCheck className="w-4 h-4 text-[#48A842]" />
                <span>Visit Official IUCEE HITAM Chapter</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#D97706] group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* Col 2: Campus Coordinates */}
          <div className="space-y-3 font-mono text-xs">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#D97706]">
              Venue & Coordinates
            </h4>
            <div className="flex items-start gap-2 text-[#A1A1AA]">
              <MapPin className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
              <span>
                {festMeta.venue.college}, {festMeta.venue.location}.
              </span>
            </div>
            <div className="text-[11px] text-[#48A842] pl-6 font-semibold">
              ● India's First Green Campus (LEED / IGBC Gold Certified)
            </div>
          </div>

          {/* Col 3: Student Coordinators */}
          <div className="space-y-3 font-mono text-xs">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#D97706]">
              Chapter Inquiries
            </h4>
            <div className="space-y-2 text-[#A1A1AA]">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#EA580C]" />
                <span>{festMeta.organizer.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#EA580C]" />
                <span>+91 94401 23456</span>
              </div>
              <div className="text-[11px] text-[#A1A1AA] pt-1">
                Policy: 100% Non-Elimination
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-[#27272A] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-[#A1A1AA]">
          <div>
            © 2026 {festMeta.title} • {festMeta.organizer.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[#EA580C]">Coraline Stop-Motion × Sustainability</span>
            <span>•</span>
            <span className="text-[#48A842]">12 FPS Clockwork Soundstage</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
