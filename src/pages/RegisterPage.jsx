import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
  User,
  Mail,
  Phone,
  School,
  CreditCard,
  Upload,
  CheckCircle,
  AlertTriangle,
  FileCheck,
  Users,
  Bed,
  Ticket,
  Printer,
  Download,
  ExternalLink,
  Utensils,
} from 'lucide-react';
import CollegeUpiQr from '../components/ui/CollegeUpiQr';
import {
  allFlagshipTracks,
  festMeta,
} from '../data/innofiestaData';
import {
  getRegistrationFee,
  isHitamEmail,
  submitRegistration,
  warmUpBackend,
} from '../services/registrationService';

const REGISTRATION_EVENTS = [
  {
    id: 'FINAL_WORD',
    eventNumber: 'EVENT 01',
    name: 'The Final Word',
    venue: 'G04',
    participation: 'Individual',
    tagline: 'Speak. Persuade. Make your case.',
    desc: allFlagshipTracks[0].shortDesc,
  },
  {
    id: 'ROLEX',
    eventNumber: 'EVENT 02',
    name: 'Rolex',
    venue: 'AB Ground',
    participation: 'Team',
    tagline: 'ROLL. LEARN. EXPLORE.',
    desc: allFlagshipTracks[1].shortDesc,
  },
  {
    id: 'SIM_CRASH',
    eventNumber: 'EVENT 03',
    name: 'SIM-CRASH',
    venue: 'F09',
    participation: 'Interdisciplinary Team (3–4)',
    tagline: 'SIMULATE. ANALYZE. PREVENT IMPACT.',
    desc: allFlagshipTracks[2].shortDesc,
  },
];

export default function RegisterPage() {
  // Stepper: 1 = Basic Details, 2 = Select Event & Accommodation, 3 = Payment & Proof Upload, 4 = Ticket Issued
  const [step, setStep] = useState(1);

  // Step 1: Basic Details
  const [fullName, setFullName] = useState('');
  const [college, setCollege] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  // Step 2: Event & Accommodation
  const [eventId, setEventId] = useState('FINAL_WORD');
  const [teamName, setTeamName] = useState('');
  const [needsAccommodation, setNeedsAccommodation] = useState(false);
  const [needsLunch, setNeedsLunch] = useState(false);

  // Step 3: Payment & Upload (PDF or Screenshot)
  const [transactionId, setTransactionId] = useState('');
  const [proofFile, setProofFile] = useState(null);
  const [proofPreview, setProofPreview] = useState(null);
  const fileInputRef = useRef(null);

  // Submission State & Ticket Result
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  const isHitam = isHitamEmail(email);
  const feeAmount = getRegistrationFee(email, needsLunch);
  const selectedEvent = REGISTRATION_EVENTS.find((ev) => ev.id === eventId) || REGISTRATION_EVENTS[0];

  useEffect(() => {
    warmUpBackend();
  }, []);

  // Validate Step 1
  const handleContinueFromStep1 = (e) => {
    e.preventDefault();
    setFormError('');

    if (!fullName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!college.trim()) {
      setFormError('Please enter your college name.');
      return;
    }
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid College Mail ID.');
      return;
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setFormError('Please enter a valid 10-digit phone number.');
      return;
    }

    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Continue from Step 2 to Payment
  const handleContinueFromStep2 = (e) => {
    e.preventDefault();
    setFormError('');
    setStep(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle PDF or Screenshot upload
  const handleProofUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = ['application/pdf', 'image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
    const lowerName = file.name.toLowerCase();
    const isPdfOrImage =
      validTypes.includes(file.type) ||
      lowerName.endsWith('.pdf') ||
      lowerName.endsWith('.png') ||
      lowerName.endsWith('.jpg') ||
      lowerName.endsWith('.jpeg') ||
      lowerName.endsWith('.webp');

    if (!isPdfOrImage) {
      setFormError('Please upload a PDF (.pdf) or payment screenshot image (.png, .jpg, .webp).');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setFormError('Uploaded file must be 5 MB or smaller.');
      return;
    }

    setFormError('');
    setProofFile(file);

    if (file.type.startsWith('image/') || /\.(png|jpe?g|webp)$/i.test(lowerName)) {
      const reader = new FileReader();
      reader.onloadend = () => setProofPreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      setProofPreview(null);
    }
  };

  // Submit Final Registration to Backend
  const handleSubmitRegistration = async (e) => {
    e.preventDefault();
    setFormError('');

    const cleanUtr = transactionId.trim().toUpperCase();
    if (cleanUtr.length < 6) {
      setFormError('Please enter your UPI Transaction ID / UTR reference number.');
      return;
    }
    if (!proofFile) {
      setFormError('Please upload your payment receipt (PDF or payment screenshot).');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await submitRegistration({
        fullName,
        college,
        email,
        phone,
        eventId,
        teamName: eventId === 'FINAL_WORD' ? '' : teamName,
        needsAccommodation: isHitam ? false : needsAccommodation,
        needsLunch: isHitam ? needsLunch : false,
        transactionId: cleanUtr,
        paymentProofFile: proofFile,
      });

      setResult(response);
      setStep(4);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setFormError(err.message || 'Unable to submit registration. Please retry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setStep(1);
    setFullName('');
    setCollege('');
    setEmail('');
    setPhone('');
    setEventId('FINAL_WORD');
    setTeamName('');
    setNeedsAccommodation(false);
    setNeedsLunch(false);
    setTransactionId('');
    setProofFile(null);
    setProofPreview(null);
    setFormError('');
    setResult(null);
  };

  const ACCOMMODATION_WHATSAPP_LINK = 'https://chat.whatsapp.com/Fpwh4eKjxB7AojO8I2sqvy';
  const activeGroupLink =
    result?.group_link ||
    (result?.registration?.needs_accommodation ? ACCOMMODATION_WHATSAPP_LINK : '') ||
    import.meta.env.VITE_GROUP_LINK ||
    '';

  return (
    <div className="min-h-screen bg-[#0A130E] text-[#9EB3A8] font-sans selection:bg-[#009865] selection:text-[#F0FAF5]">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 bg-[#12231A]/95 backdrop-blur-md border-b border-[#9EB3A8]/20 px-4 sm:px-8 py-3.5">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl clay-inset text-xs font-mono text-[#F0FAF5] hover:text-[#22B380] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Events Overview</span>
            </Link>
            <div className="hidden sm:block h-5 w-[1px] bg-[#9EB3A8]/15" />
            <div>
              <div className="font-serif font-black text-sm text-[#F0FAF5] tracking-tight">
                INNOFIESTA 2026 • HITAM
              </div>
              <div className="font-mono text-[10px] text-[#009865] uppercase tracking-wider font-semibold">
                {festMeta.organizer.name}
              </div>
            </div>
          </div>

          <div className="font-mono text-[11px] text-amber-300 flex items-center gap-2 font-semibold">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>{festMeta.dates} • HITAM, Hyderabad</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-8 py-10 sm:py-12">
        {/* Event Postponed Notice Banner */}
        <div className="mb-6 p-4 rounded-2xl bg-amber-500/15 border-2 border-amber-400/50 text-amber-100 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm font-sans leading-relaxed">
            <strong className="font-mono uppercase tracking-wider text-amber-300 block mb-0.5">
              Event Postponed — New Dates To Be Announced Soon
            </strong>
            INNOFIESTA 2026 (originally scheduled for 18–19 December 2026) has been postponed. Revised dates will be announced shortly; existing registrations remain valid.
          </div>
        </div>
        {/* Title & Progress Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="clay-card !p-6 sm:!p-8 !rounded-3xl border border-[#009865]/40 mb-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#9EB3A8]/20 pb-5 mb-6">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-[#009865] font-bold flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#009865]" />
                <span>Unified Registration Portal</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-serif font-black text-[#F0FAF5] mt-1">
                Register for INNOFIESTA 2026
              </h1>
              <p className="text-xs text-[#9EB3A8] mt-1">
                {festMeta.dates} • Last Date to Register: {festMeta.lastDateToRegister}
              </p>
            </div>

            {step === 3 && (
              <div className="shrink-0 clay-inset px-4 py-2.5 !rounded-2xl border border-[#009865]/30 text-center font-mono">
                <span className="text-[10px] text-[#9EB3A8] block uppercase">Registration Fee</span>
                <strong className="text-[#22B380] text-xl font-black">₹{feeAmount}</strong>
              </div>
            )}
          </div>

          {/* Stepper Indicator */}
          <div className="flex items-center justify-between max-w-xl mx-auto font-mono text-xs">
            {[
              { num: 1, label: 'Basic Details' },
              { num: 2, label: 'Event & Stay' },
              { num: 3, label: 'Payment' },
              { num: 4, label: 'Ticket QR' },
            ].map((s, idx) => {
              const isActive = step === s.num;
              const isDone = step > s.num;
              return (
                <div key={s.num} className="flex items-center gap-2">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs border transition-all ${
                      isDone
                        ? 'bg-[#009865] text-[#F0FAF5] border-[#009865]'
                        : isActive
                        ? 'bg-[#12231A] text-[#F0FAF5] border-2 border-[#009865] shadow-[2px_2px_0px_#0A130E]'
                        : 'bg-[#12231A] text-[#9EB3A8] border border-[#9EB3A8]/30'
                    }`}
                  >
                    {isDone ? '✓' : s.num}
                  </div>
                  <span className={`hidden sm:inline-block ${isActive ? 'text-[#F0FAF5] font-bold' : 'text-[#9EB3A8]'}`}>
                    {s.label}
                  </span>
                  {idx < 3 && <div className="hidden sm:block w-8 h-[1px] bg-[#9EB3A8]/20 mx-1" />}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Error Alert */}
        {formError && (
          <div className="mb-6 p-4 rounded-xl bg-red-950/60 border border-red-400/50 text-xs font-mono text-[#F0FAF5] flex items-center gap-2.5">
            <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{formError}</span>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* STEP 1: BASIC DETAILS                                         */}
        {/* ------------------------------------------------------------- */}
        {step === 1 && (
          <motion.form
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleContinueFromStep1}
            className="clay-card !p-6 sm:!p-8 !rounded-2xl border border-[#9EB3A8]/20 space-y-6"
          >
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-[#009865] font-bold">
                Step 1 // Basic Details
              </div>
              <h2 className="font-serif font-black text-xl text-[#F0FAF5] mt-1">
                Participant Information
              </h2>
              <p className="text-xs text-[#9EB3A8] mt-0.5">
                Enter your personal and institutional details to continue registration.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-mono text-[#F0FAF5] mb-1.5 font-semibold">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#9EB3A8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full pl-10 pr-4 py-3 rounded-xl clay-inset text-[#F0FAF5] placeholder-[#9EB3A8]/40 text-sm focus:outline-none focus:border-[#009865]"
                  />
                </div>
              </div>

              {/* College */}
              <div>
                <label className="block text-xs font-mono text-[#F0FAF5] mb-1.5 font-semibold">
                  College Name *
                </label>
                <div className="relative">
                  <School className="w-4 h-4 text-[#9EB3A8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    placeholder="e.g. HITAM Hyderabad"
                    className="w-full pl-10 pr-4 py-3 rounded-xl clay-inset text-[#F0FAF5] placeholder-[#9EB3A8]/40 text-sm focus:outline-none focus:border-[#009865]"
                  />
                </div>
              </div>

              {/* College Mail ID */}
              <div>
                <label className="block text-xs font-mono text-[#F0FAF5] mb-1.5 font-semibold">
                  College Mail ID *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#9EB3A8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@college.edu"
                    className="w-full pl-10 pr-4 py-3 rounded-xl clay-inset text-[#F0FAF5] placeholder-[#9EB3A8]/40 text-sm focus:outline-none focus:border-[#009865]"
                  />
                </div>
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-xs font-mono text-[#F0FAF5] mb-1.5 font-semibold">
                  Phone Number (WhatsApp) *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#9EB3A8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full pl-10 pr-4 py-3 rounded-xl clay-inset text-[#F0FAF5] placeholder-[#9EB3A8]/40 text-sm focus:outline-none focus:border-[#009865]"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#9EB3A8]/20 flex justify-end">
              <button
                type="submit"
                className="craft-button !py-3 !px-7 text-xs sm:text-sm uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Continue to Event Selection</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.form>
        )}

        {/* ------------------------------------------------------------- */}
        {/* STEP 2: SELECT EVENT & ACCOMMODATION                          */}
        {/* ------------------------------------------------------------- */}
        {step === 2 && (
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            onSubmit={handleContinueFromStep2}
            className="space-y-6"
          >
            {/* Event Selection Card */}
            <div className="clay-card !p-6 sm:!p-8 !rounded-2xl border border-[#9EB3A8]/20 space-y-5">
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-[#009865] font-bold">
                  Step 2 // Select Event
                </div>
                <h2 className="font-serif font-black text-xl text-[#F0FAF5] mt-1">
                  Choose Your Event Track *
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {REGISTRATION_EVENTS.map((ev) => {
                  const selected = eventId === ev.id;
                  return (
                    <div
                      key={ev.id}
                      onClick={() => setEventId(ev.id)}
                      className={`clay-inset p-4 !rounded-xl cursor-pointer border-2 transition-all flex flex-col justify-between ${
                        selected
                          ? '!border-[#009865] bg-[#12231A] shadow-[3px_3px_0px_#009865]'
                          : 'border-[#9EB3A8]/15 hover:border-[#9EB3A8]/35'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="font-mono text-[10px] text-[#009865] font-bold uppercase">
                            {ev.eventNumber}
                          </span>
                          <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#009865]/15 text-[#F0FAF5]">
                            {ev.venue}
                          </span>
                        </div>
                        <h3 className="font-serif font-black text-lg text-[#F0FAF5]">
                          {ev.name}
                        </h3>
                        <p className="text-[11px] font-mono text-[#22B380] mt-0.5">
                          {ev.participation}
                        </p>
                        <p className="text-xs text-[#9EB3A8] leading-relaxed mt-2">
                          {ev.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Optional Team Name for Team Events */}
              {eventId !== 'FINAL_WORD' && (
                <div className="pt-2">
                  <label className="block text-xs font-mono text-[#F0FAF5] mb-1.5">
                    Team Name <span className="text-[#9EB3A8]">(Optional — leave blank if you will form a team later)</span>
                  </label>
                  <div className="relative max-w-md">
                    <Users className="w-4 h-4 text-[#9EB3A8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                      placeholder="e.g. EcoBuilders (optional)"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl clay-inset text-[#F0FAF5] placeholder-[#9EB3A8]/40 text-sm focus:outline-none focus:border-[#009865]"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Step 2: Lunch (for @hitam.org) or Accommodation (for external participants) */}
            {isHitam ? (
              <div className="clay-card !p-6 sm:!p-8 !rounded-2xl border border-[#9EB3A8]/20 space-y-4">
                <div className="flex items-center gap-2">
                  <Utensils className="w-5 h-5 text-[#009865]" />
                  <div>
                    <h3 className="font-serif font-black text-lg text-[#F0FAF5]">
                      Do you need lunch? (@hitam.org)
                    </h3>
                    <p className="text-xs text-[#9EB3A8]">
                      Choose whether you want lunch included with your HITAM student pass.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setNeedsLunch(false)}
                    className={`p-4 rounded-xl text-left font-mono text-xs border-2 transition-all cursor-pointer ${
                      !needsLunch
                        ? 'bg-[#12231A] border-[#009865] text-[#F0FAF5] shadow-[3px_3px_0px_#009865]'
                        : 'clay-inset border-[#9EB3A8]/20 text-[#9EB3A8] hover:text-[#F0FAF5]'
                    }`}
                  >
                    <strong className="block text-sm font-serif mb-1">
                      Without Lunch — ₹300
                    </strong>
                    <span>Standard HITAM participant pass without lunch.</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setNeedsLunch(true)}
                    className={`p-4 rounded-xl text-left font-mono text-xs border-2 transition-all cursor-pointer ${
                      needsLunch
                        ? 'bg-[#009865]/20 border-[#009865] text-[#F0FAF5] shadow-[3px_3px_0px_#009865]'
                        : 'clay-inset border-[#9EB3A8]/20 text-[#9EB3A8] hover:text-[#F0FAF5]'
                    }`}
                  >
                    <strong className="block text-sm font-serif mb-1">
                      With Lunch — ₹400
                    </strong>
                    <span>Includes event lunch along with your HITAM pass.</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="clay-card !p-6 sm:!p-8 !rounded-2xl border border-[#9EB3A8]/20 space-y-4">
                <div className="flex items-center gap-2">
                  <Bed className="w-5 h-5 text-[#009865]" />
                  <div>
                    <h3 className="font-serif font-black text-lg text-[#F0FAF5]">
                      Do you need accommodation?
                    </h3>
                    <p className="text-xs text-[#9EB3A8]">
                      Select Yes if you need assistance with stay during the 2-day event. A community group link will be shared with registered attendees.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setNeedsAccommodation(false)}
                    className={`p-4 rounded-xl text-left font-mono text-xs border-2 transition-all cursor-pointer ${
                      !needsAccommodation
                        ? 'bg-[#12231A] border-[#009865] text-[#F0FAF5] shadow-[3px_3px_0px_#009865]'
                        : 'clay-inset border-[#9EB3A8]/20 text-[#9EB3A8] hover:text-[#F0FAF5]'
                    }`}
                  >
                    <strong className="block text-sm font-serif mb-1">No, I don&apos;t need accommodation</strong>
                    <span>I will arrange my own travel and stay.</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setNeedsAccommodation(true)}
                    className={`p-4 rounded-xl text-left font-mono text-xs border-2 transition-all cursor-pointer ${
                      needsAccommodation
                        ? 'bg-[#009865]/20 border-[#009865] text-[#F0FAF5] shadow-[3px_3px_0px_#009865]'
                        : 'clay-inset border-[#9EB3A8]/20 text-[#9EB3A8] hover:text-[#F0FAF5]'
                    }`}
                  >
                    <strong className="block text-sm font-serif mb-1">Yes, I need accommodation</strong>
                    <span>Include me in the accommodation coordination group link.</span>
                  </button>
                </div>
              </div>
            )}

            {/* Step 2 Navigation */}
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#9EB3A8] hover:text-[#F0FAF5] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Basic Details</span>
              </button>

              <button
                type="submit"
                className="craft-button !py-3 !px-7 text-xs sm:text-sm uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Proceed to Payment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.form>
        )}

        {/* ------------------------------------------------------------- */}
        {/* STEP 3: UPI QR PAYMENT & PDF/SCREENSHOT UPLOAD                */}
        {/* ------------------------------------------------------------- */}
        {step === 3 && (
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            onSubmit={handleSubmitRegistration}
            className="space-y-6"
          >
            {/* Registration Summary */}
            <div className="clay-card !p-6 !rounded-2xl border border-[#009865]/40">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#009865] font-bold">
                    Registration Summary
                  </div>
                  <h2 className="font-serif font-black text-xl text-[#F0FAF5] mt-0.5">
                    {fullName} — {selectedEvent.name} ({selectedEvent.venue})
                  </h2>
                  <p className="text-xs text-[#9EB3A8] font-mono mt-1">
                    {college} • {email} •{' '}
                    {isHitam
                      ? `Lunch: ${needsLunch ? 'With Lunch' : 'Without Lunch'}`
                      : `Accommodation: ${needsAccommodation ? 'Yes' : 'No'}`}
                  </p>
                </div>
                <div className="text-left sm:text-right font-mono shrink-0">
                  <span className="text-[10px] uppercase text-[#9EB3A8] block">
                    Registration Fee
                  </span>
                  <strong className="text-2xl font-black text-[#22B380]">₹{feeAmount}</strong>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: Official South Indian Bank UPI QR Code */}
              <div className="lg:col-span-5 w-full">
                <CollegeUpiQr
                  amount={feeAmount}
                  collegeName="Hyderabad Institute of Technology & Management (HITAM)"
                />
              </div>

              {/* Right: Transaction Reference + PDF / Screenshot Upload */}
              <div className="lg:col-span-7 clay-card !p-6 sm:!p-8 !rounded-2xl border border-[#9EB3A8]/20 space-y-5">
                <div className="flex items-center gap-2 border-b border-[#9EB3A8]/20 pb-3">
                  <CreditCard className="w-5 h-5 text-[#009865]" />
                  <div>
                    <h3 className="font-serif font-bold text-base text-[#F0FAF5]">
                      Upload Payment Receipt (PDF or Screenshot)
                    </h3>
                    <p className="text-[11px] text-[#9EB3A8]">
                      Pay ₹{feeAmount} using the QR code, enter the transaction ID, and upload the payment PDF/screenshot.
                    </p>
                  </div>
                </div>

                {/* Transaction ID / UTR */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#F0FAF5] mb-1.5 font-bold">
                    UPI Transaction ID / UTR Number *
                  </label>
                  <input
                    type="text"
                    required
                    value={transactionId}
                    onChange={(e) => setTransactionId(e.target.value)}
                    placeholder="e.g. 434982736182"
                    className="w-full px-4 py-3 rounded-xl clay-inset text-sm font-mono tracking-wider text-[#F0FAF5] placeholder-[#9EB3A8]/40 focus:outline-none focus:border-[#009865]"
                  />
                </div>

                {/* PDF / Payment Screenshot Upload Dropzone */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#F0FAF5] mb-1.5 font-bold">
                    Payment Proof PDF or Screenshot *
                  </label>

                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="clay-inset p-6 !rounded-2xl border-2 border-dashed border-[#9EB3A8]/25 hover:border-[#009865] transition-all cursor-pointer flex flex-col items-center justify-center text-center group"
                  >
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleProofUpload}
                      accept="application/pdf,.pdf,image/png,image/jpeg,image/webp"
                      className="hidden"
                    />

                    {proofPreview ? (
                      <div className="flex flex-col items-center">
                        <img
                          src={proofPreview}
                          alt="Uploaded payment proof"
                          className="max-h-44 object-contain rounded-lg border border-[#9EB3A8]/25 mb-2"
                        />
                        <div className="text-xs font-mono text-[#4CAF3B] flex items-center gap-1 font-bold">
                          <CheckCircle className="w-3.5 h-3.5" />
                          <span>{proofFile?.name}</span>
                        </div>
                        <span className="text-[10px] text-[#9EB3A8] underline mt-0.5">
                          Click to replace file
                        </span>
                      </div>
                    ) : proofFile ? (
                      <div className="flex flex-col items-center">
                        <FileCheck className="w-9 h-9 text-[#4CAF3B] mb-2" />
                        <span className="font-mono text-xs text-[#F0FAF5] font-bold">
                          {proofFile.name}
                        </span>
                        <span className="text-[10px] text-[#9EB3A8] mt-0.5">
                          PDF Attached ({Math.round(proofFile.size / 1024)} KB) • Click to change
                        </span>
                      </div>
                    ) : (
                      <>
                        <div className="w-12 h-12 rounded-full bg-[#12231A] border border-[#9EB3A8]/25 flex items-center justify-center text-[#009865] mb-3 group-hover:scale-105 transition-transform">
                          <Upload className="w-6 h-6" />
                        </div>
                        <span className="font-serif font-bold text-sm text-[#F0FAF5]">
                          Click to upload Payment PDF or Screenshot
                        </span>
                        <span className="text-[11px] text-[#9EB3A8] mt-1 font-mono">
                          Accepts PDF, PNG, JPG, WEBP (Max 5 MB)
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Submit CTA */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full craft-button !py-4 text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-[#F0FAF5] border-t-transparent rounded-full animate-spin" />
                      <span>Saving Registration &amp; Generating QR Ticket...</span>
                    </>
                  ) : (
                    <>
                      <Ticket className="w-4 h-4" />
                      <span>Submit Payment &amp; Send Ticket to Mail (₹{feeAmount})</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#9EB3A8] hover:text-[#F0FAF5] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Event &amp; Accommodation</span>
              </button>
            </div>
          </motion.form>
        )}

        {/* ------------------------------------------------------------- */}
        {/* STEP 4: CONFIRMATION, QR TICKET & GROUP LINK STATUS           */}
        {/* ------------------------------------------------------------- */}
        {step === 4 && result?.registration && (
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="clay-card !p-6 sm:!p-10 !rounded-3xl border-2 border-[#009865] text-center space-y-6"
          >
            <div className="w-16 h-16 rounded-full bg-[#4CAF3B]/20 border-2 border-[#4CAF3B] flex items-center justify-center text-[#4CAF3B] mx-auto">
              <CheckCircle className="w-9 h-9" />
            </div>

            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#009865] font-bold">
                Registration Recorded • INNOFIESTA 2026
              </span>
              <h2 className="font-serif font-black text-2xl sm:text-3xl text-[#F0FAF5] mt-1">
                Your Ticket QR is Ready!
              </h2>
              <p className="text-sm text-[#9EB3A8] max-w-lg mx-auto mt-2">
                Registered for <strong className="text-[#F0FAF5]">{result.registration.full_name}</strong> ({result.registration.college}) in{' '}
                <strong className="text-[#22B380]">{result.registration.event_name}</strong>.
              </p>
            </div>

            {/* Ticket + Scannable QR Code Plaque */}
            <div
              id="printable-ticket-pass"
              className="max-w-md mx-auto bg-[#F0FAF5] text-[#0A130E] rounded-2xl p-6 border-2 border-[#0A130E] shadow-[6px_6px_0px_#009865] space-y-4"
            >
              <div className="border-b border-[#0A130E]/15 pb-3">
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#009865] font-bold">
                  INNOFIESTA 2026 ENTRY PASS
                </div>
                <div className="font-mono font-black text-2xl text-[#0A130E] tracking-wider mt-0.5">
                  {result.registration.credential_id}
                </div>
              </div>

              {result.qr_code_data_url && (
                <div className="flex justify-center">
                  <img
                    src={result.qr_code_data_url}
                    alt={`Ticket QR ${result.registration.credential_id}`}
                    className="w-44 h-44 rounded-xl border-2 border-[#0A130E]"
                  />
                </div>
              )}

              <div className="grid grid-cols-2 gap-2 text-left font-mono text-[11px] border-t border-[#0A130E]/15 pt-3">
                <div>
                  <span className="text-[#0A130E]/60 block">Event</span>
                  <strong>{result.registration.event_name}</strong>
                </div>
                <div>
                  <span className="text-[#0A130E]/60 block">Venue</span>
                  <strong>{result.registration.venue}</strong>
                </div>
                <div>
                  <span className="text-[#0A130E]/60 block">Fee Paid</span>
                  <strong>₹{result.registration.fee_amount}</strong>
                </div>
                <div>
                  <span className="text-[#0A130E]/60 block">Accommodation</span>
                  <strong>{result.registration.needs_accommodation ? 'Yes' : 'No'}</strong>
                </div>
              </div>
            </div>

            {/* Email Status Notice */}
            {result.email_sent ? (
              <div className="p-4 rounded-xl bg-[#009865]/15 border border-[#009865]/40 max-w-xl mx-auto flex items-center gap-3 text-left">
                <Mail className="w-5 h-5 text-[#22B380] shrink-0" />
                <div className="text-xs text-[#F0FAF5] font-sans">
                  <strong>Ticket Emailed!</strong> Your QR ticket and registration details have been sent to{' '}
                  <span className="text-[#22B380] font-mono">{result.registration.email}</span>.
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-[#12231A] border border-[#9EB3A8]/30 max-w-xl mx-auto flex items-center gap-3 text-left">
                <Mail className="w-5 h-5 text-[#9EB3A8] shrink-0" />
                <div className="text-xs text-[#9EB3A8] font-sans">
                  <strong className="text-[#F0FAF5]">Registration Saved!</strong> Your payment proof is stored securely. Please download or save your Ticket QR above ({result.email_error || 'email transport pending SMTP setup'}).
                </div>
              </div>
            )}

            {/* Group Link Placeholder (Empty until configured by organizer) */}
            <div className="p-4 rounded-xl bg-[#12231A] border border-[#9EB3A8]/20 max-w-xl mx-auto text-xs font-mono">
              {activeGroupLink ? (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                  <span className="text-[#F0FAF5]">
                    {result?.registration?.needs_accommodation
                      ? 'Accommodation WhatsApp Group:'
                      : 'Official Participant Group Link:'}
                  </span>
                  <a
                    href={activeGroupLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#009865] text-[#F0FAF5] font-bold hover:bg-[#22B380] transition-colors"
                  >
                    <span>Join WhatsApp Group</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ) : (
                <span className="text-[#9EB3A8]">
                  Group Link: <strong className="text-[#F0FAF5]">To be shared soon</strong> (organizers will share the group link via mail).
                </span>
              )}
            </div>

            {/* Download / Print Actions */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              {result.qr_code_data_url && (
                <a
                  href={result.qr_code_data_url}
                  download={`${result.registration.credential_id}_Ticket_QR.png`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#009865] text-[#F0FAF5] text-xs font-mono font-bold hover:bg-[#22B380] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Ticket QR</span>
                </a>
              )}

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl clay-inset text-xs font-mono text-[#F0FAF5] hover:border-[#009865] transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-[#009865]" />
                <span>Print Pass PDF</span>
              </button>

              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#12231A] border border-[#9EB3A8]/20 text-xs font-mono text-[#9EB3A8] hover:text-[#F0FAF5] transition-colors cursor-pointer"
              >
                <span>Register Another Participant</span>
              </button>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}
