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
} from 'lucide-react';
import { useStage } from '../../context/StageContext';

const SCHEDULE_DAY1 = [
  { time: '08:30 AM', title: 'Delegate Registration & Soundstage Welcome', desc: 'Material box distribution, identity pass stamping, and team table assignment.' },
  { time: '10:00 AM', title: 'Overhead Lightbulb Ignition & Challenge Reveal', desc: 'Keynote by sustainability leads and release of technical blueprint rubrics.' },
  { time: '01:00 PM', title: 'Bio-Sensor Wiring & Kinematic Jam', desc: 'Direct access to the 3D model rigs, moss substrate supplies, and workshop machinery.' },
  { time: '07:00 PM', title: 'First Checkpoint Review & Mentorship Round', desc: 'Jury walkthrough of initial clay armatures, circuit schematics, and code repos.' },
  { time: '11:00 PM', title: 'Midnight Stitched Armature Hack Session', desc: 'Overnight prototyping with continuous mentor support and 3D printing.' },
];

const SCHEDULE_DAY2 = [
  { time: '08:00 AM', title: 'Sunrise Hydro-Gear Testing & Power Check', desc: 'Output voltage logging in wind test bench and biological impedance checks.' },
  { time: '01:30 PM', title: 'Soundstage Code Freeze & Prototype Mounting', desc: 'Final assembly onto presentation diorama turntable bases.' },
  { time: '03:30 PM', title: 'Grand Diorama Jury & Live Demonstration', desc: '7-minute live spotlight pitch before venture capital and academic jury.' },
  { time: '05:30 PM', title: 'Valedictory & Prize Distribution', desc: 'Awarding of $25,000 cash pool, incubation grants, and mementos.' },
];

const FAQS_DATA = [
  {
    q: 'Who can participate in Innofiesta 2026?',
    a: 'Undergraduate and postgraduate students, makers, bio-hackers, and design enthusiasts across all accredited universities are eligible. Cross-college teams are encouraged.',
  },
  {
    q: 'What hardware will be provided on the soundstage?',
    a: 'Teams receive raw crafting material sets (treated origami cardstock, brass rivets, gears, living moss substrates, and prototyping breadboards). You are also free to bring your own sensors and microcontrollers.',
  },
  {
    q: 'Is accommodation provided for outstation participants?',
    a: 'Yes, comfortable accommodation and meals will be provided on the lush green HITAM campus throughout the 48-hour event.',
  },
  {
    q: 'What makes the Coraline Stop-Motion theme unique?',
    a: 'Unlike purely software hackathons, Innofiesta evaluates both high-tech code/AI and tactile physical craftsmanship. Mechanical armatures, gearboxes, and zero-waste aesthetics form core evaluation criteria.',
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
  const [chosenTrack, setChosenTrack] = useState('eco-ai');
  const [credentialId, setCredentialId] = useState('');

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (!teamName.trim() || !leadEmail.trim()) return;
    setCredentialId(`IF26-PASS-${Math.floor(1000 + Math.random() * 9000)}`);
    setRegistered(true);
  };

  const scheduleItems = activeDay === 1 ? SCHEDULE_DAY1 : SCHEDULE_DAY2;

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
              <span>48-Hour Soundstage Sprint</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif font-black text-[#F4F1EA]">
              Schedule <span className="text-[#EA580C]">& Timeline</span>
            </h2>
            <p className="mt-2 text-sm text-[#A1A1AA] max-w-md">
              A synchronized 48-hour sequence from lightbulb ignition to the grand turntable jury.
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
              Day 01 (March 27)
            </button>
            <button
              onClick={() => setActiveDay(2)}
              className={`px-4 py-2 rounded-md font-mono text-xs transition-all ${
                activeDay === 2
                  ? 'bg-[#C2410C] text-[#F4F1EA] font-semibold shadow-[2px_2px_0px_#0D0E11]'
                  : 'text-[#A1A1AA] hover:text-[#F4F1EA]'
              }`}
            >
              Day 02 (March 28)
            </button>
          </div>
        </div>

        {/* Vertical Copper-Stitched Timeline */}
        <div className="relative pl-6 md:pl-10 border-l-2 border-dashed border-[#EA580C]/50 space-y-8 max-w-4xl mx-auto">
          {scheduleItems.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="relative diorama-card !p-5 !bg-[#1E2024]/90 backdrop-blur-md"
            >
              {/* Timeline Copper Node Rivet */}
              <div className="absolute -left-[31px] md:-left-[47px] top-6 w-4 h-4 rounded-full bg-[#121316] border-2 border-[#EA580C] shadow-[0_0_8px_rgba(234,88,12,0.6)] flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D97706]" />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-xs text-[#EA580C] font-semibold">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{item.time}</span>
                </div>
                <span className="font-mono text-[10px] text-[#A1A1AA] uppercase">
                  Stage Milestone {idx + 1}
                </span>
              </div>

              <h4 className="font-serif font-black text-lg sm:text-xl text-[#F4F1EA] mt-1.5">
                {item.title}
              </h4>
              <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1">
                {item.desc}
              </p>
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
            <span>Grand Rewards Pool</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-black text-[#F4F1EA]">
            $25,000 <span className="text-[#EA580C]">Prize Spotlight</span>
          </h2>
          <p className="mt-2 text-sm text-[#A1A1AA]">
            Cash rewards, maker grants, and incubation access for exemplary sustainable solutions.
          </p>
        </div>

        {/* High-Contrast Terracotta & Charcoal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* 1st Place / Grand Champion (Terracotta Primary Accent) */}
          <div className="diorama-card !p-8 !bg-[#27272A] border-2 border-[#EA580C] shadow-[8px_8px_0px_#0D0E11] relative md:-translate-y-3">
            <div className="absolute top-4 right-4 px-2.5 py-0.5 rounded-full bg-[#EA580C] text-[#F4F1EA] font-mono text-[10px] font-bold">
              GRAND CHAMPION
            </div>
            <Trophy className="w-12 h-12 text-[#D97706] mb-4" />
            <h3 className="font-serif font-black text-2xl text-[#F4F1EA]">First Honor</h3>
            <div className="font-mono font-black text-4xl text-[#EA580C] mt-2 mb-4">
              $12,000
            </div>
            <ul className="space-y-2 text-xs font-mono text-[#F4F1EA]/90 pt-4 border-t border-[#EA580C]/30">
              <li className="flex items-center gap-2">
                <span className="text-[#48A842]">✓</span> Direct IUCEE Global Incubation Grant
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#48A842]">✓</span> Full Maker Lab Hardware Toolkit
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#48A842]">✓</span> Handcrafted Brass Trophy Plaque
              </li>
            </ul>
          </div>

          {/* 2nd Place / 1st Runner Up */}
          <div className="diorama-card !p-8 !bg-[#1E2024] border border-[#C2410C]/40 shadow-[6px_6px_0px_#0D0E11]">
            <Award className="w-10 h-10 text-[#EA580C] mb-4" />
            <h3 className="font-serif font-black text-xl text-[#F4F1EA]">First Runner Up</h3>
            <div className="font-mono font-black text-3xl text-[#D97706] mt-2 mb-4">
              $7,000
            </div>
            <ul className="space-y-2 text-xs font-mono text-[#A1A1AA] pt-4 border-t border-[#27272A]">
              <li>✓ Cloud Compute Credits ($2,000 value)</li>
              <li>✓ Modular LoRa & Edge AI Kits</li>
              <li>✓ Certificate of Distinguished Engineering</li>
            </ul>
          </div>

          {/* 3rd Place / 2nd Runner Up */}
          <div className="diorama-card !p-8 !bg-[#1E2024] border border-[#27272A] shadow-[6px_6px_0px_#0D0E11]">
            <Award className="w-10 h-10 text-[#48A842] mb-4" />
            <h3 className="font-serif font-black text-xl text-[#F4F1EA]">Second Runner Up</h3>
            <div className="font-mono font-black text-3xl text-[#48A842] mt-2 mb-4">
              $4,000
            </div>
            <ul className="space-y-2 text-xs font-mono text-[#A1A1AA] pt-4 border-t border-[#27272A]">
              <li>✓ Sustainable Hardware Maker Pass</li>
              <li>✓ Annual Lab Subscriptions</li>
              <li>✓ Citation of Technical Excellence</li>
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
              Soundstage Credentials // Innofiesta 2026
            </span>
          </div>

          <h2 className="text-3xl font-serif font-black text-[#F4F1EA]">
            Claim Your Team Pass
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[#A1A1AA]">
            Direct registration for teams of 2 to 4 makers. Hardware bins and table spots allocated on confirmation.
          </p>

          {!registered ? (
            <form onSubmit={handleRegisterSubmit} className="mt-8 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-[#F4F1EA] mb-1.5">
                    Team Name / Studio Call-Sign *
                  </label>
                  <input
                    type="text"
                    required
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    placeholder="e.g. Mycelium Makers"
                    className="w-full px-4 py-3 rounded-lg bg-[#121316] border border-[#27272A] text-[#F4F1EA] placeholder-[#A1A1AA]/50 text-sm focus:outline-none focus:border-[#EA580C] shadow-[inset_2px_2px_4px_rgba(0,0,0,0.6)]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-[#F4F1EA] mb-1.5">
                    Lead Maker Email *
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
                  Primary Challenge Track
                </label>
                <select
                  value={chosenTrack}
                  onChange={(e) => setChosenTrack(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-[#121316] border border-[#27272A] text-[#F4F1EA] text-sm focus:outline-none focus:border-[#EA580C]"
                >
                  <option value="eco-ai">Flagship: Bio-Circular Intelligence & Moss AI</option>
                  <option value="hardware">Kinematic Armatures & Stop-Motion Lab</option>
                  <option value="energy">Origami Wind Turbines & Clean Grids</option>
                  <option value="ewaste">Zero-Waste Silicon & E-Waste Refactoring</option>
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
                Confirmation packet sent to your inbox. Your workbench under the overhead filament is secured.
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
                INNOFIESTA <span className="text-[#EA580C]">2026</span>
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#A1A1AA] max-w-md leading-relaxed">
              Organized by IUCEE Student Chapter and Engineers Without Borders (EWB) at HITAM. 
              Pioneering stop-motion craft, autonomous biological sensors, and regenerative computing.
            </p>

            {/* Official Chapter Backlink Badge */}
            <div className="pt-2">
              <a
                href="https://iucee.hitam.org"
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
                Hyderabad Institute of Technology and Management (HITAM), Medchal, Hyderabad, Telangana, India.
              </span>
            </div>
            <div className="text-[11px] text-[#48A842] pl-6 font-semibold">
              ● India's First Green Campus (LEED / IGBC Gold Certified)
            </div>
          </div>

          {/* Col 3: Student Coordinators */}
          <div className="space-y-3 font-mono text-xs">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#D97706]">
              Student Coordinators
            </h4>
            <div className="space-y-2 text-[#A1A1AA]">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#EA580C]" />
                <span>innofiesta@hitam.org</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#EA580C]" />
                <span>+91 94401 23456</span>
              </div>
              <div className="text-[11px] text-[#A1A1AA] pt-1">
                EWB HITAM Convener: Dr. K. Rajesh
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-[#27272A] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-[#A1A1AA]">
          <div>
            © 2026 Innofiesta • IUCEE EWB HITAM Chapter. All rights reserved.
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

