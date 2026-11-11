import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  ArrowLeft,
  User,
  Mail,
  Phone,
  School,
  IdCard,
  CreditCard,
  Upload,
  CheckCircle,
  AlertTriangle,
  FileCheck,
  Users,
  Award,
  ChevronRight,
  Printer
} from 'lucide-react';
import CollegeUpiQr from '../components/ui/CollegeUpiQr';
import {
  generateCredentialId,
  uploadPaymentReceipt,
  saveRegistration,
  triggerConfirmationEmail
} from '../services/registrationService';

const HOSTEL_RATE_PER_NIGHT = 400; // Option A: Standard Hostel / Affordable
const HOTEL_RATE_PER_NIGHT = 1000; // Option B: Comfort Hotel / Premium

const DEPARTMENTS = [
  'Computer Science & Engineering (CSE)',
  'Artificial Intelligence & Data Science (AI/DS)',
  'Information Technology (IT)',
  'Electronics & Communication Engineering (ECE)',
  'Electrical & Electronics Engineering (EEE)',
  'Mechanical Engineering',
  'Civil Engineering',
  'Biotechnology / Allied Sciences',
  'Management / MBA / Other'
];

const YEARS = ['1st Year (B.Tech)', '2nd Year (B.Tech)', '3rd Year (B.Tech)', '4th Year (B.Tech)', 'Postgraduate (M.Tech / MBA / Research)'];

export default function RegisterPage() {
  // Registration Mode: 'TEAM' (InnoQuest / SIM-CRASH) | 'SOLO' (The Final Word) | 'JOIN' (Join existing team)
  const [regMode, setRegMode] = useState('TEAM');

  // Track: 'INNOQUEST' | 'SIM_CRASH' | 'FINAL_WORD'
  const [track, setTrack] = useState('INNOQUEST');

  // Institution / College
  const [institution, setInstitution] = useState('');
  const [institutionCity, setInstitutionCity] = useState('');

  // Team Details
  const [teamName, setTeamName] = useState('');
  const [teamSize, setTeamSize] = useState(3); // 3 or 4
  const [activeTeammateTab, setActiveTeammateTab] = useState(0); // Index for teammate dossier tab

  // Separate individual dossiers for each teammate
  const [teammates, setTeammates] = useState([
    {
      role: 'Team Captain / Primary Delegate',
      fullName: '',
      rollNumber: '',
      email: '',
      phone: '',
      department: 'Computer Science & Engineering (CSE)',
      yearOfStudy: '3rd Year (B.Tech)',
      participantType: 'EXTERNAL', // 'EXTERNAL' | 'INTERNAL_WITH_LUNCH' | 'INTERNAL_WITHOUT_LUNCH' | 'OC'
      needsAccommodation: false,
      accommodationCategory: 'HOSTEL',
      checkInDate: '2026-12-18T09:00',
      checkOutDate: '2026-12-20T18:00',
    },
    {
      role: 'Core Technical Delegate #2',
      fullName: '',
      rollNumber: '',
      email: '',
      phone: '',
      department: 'Computer Science & Engineering (CSE)',
      yearOfStudy: '3rd Year (B.Tech)',
      participantType: 'EXTERNAL',
      needsAccommodation: false,
      accommodationCategory: 'HOSTEL',
      checkInDate: '2026-12-18T09:00',
      checkOutDate: '2026-12-20T18:00',
    },
    {
      role: 'System Architecture Delegate #3',
      fullName: '',
      rollNumber: '',
      email: '',
      phone: '',
      department: 'Electronics & Communication Engineering (ECE)',
      yearOfStudy: '3rd Year (B.Tech)',
      participantType: 'EXTERNAL',
      needsAccommodation: false,
      accommodationCategory: 'HOSTEL',
      checkInDate: '2026-12-18T09:00',
      checkOutDate: '2026-12-20T18:00',
    },
    {
      role: 'Research & Operations Delegate #4',
      fullName: '',
      rollNumber: '',
      email: '',
      phone: '',
      department: 'Mechanical Engineering',
      yearOfStudy: '3rd Year (B.Tech)',
      participantType: 'EXTERNAL',
      needsAccommodation: false,
      accommodationCategory: 'HOSTEL',
      checkInDate: '2026-12-18T09:00',
      checkOutDate: '2026-12-20T18:00',
    },
  ]);

  // Solo Delegate state (for The Final Word)
  const [soloDelegate, setSoloDelegate] = useState({
    fullName: '',
    rollNumber: '',
    email: '',
    phone: '',
    department: 'Computer Science & Engineering (CSE)',
    yearOfStudy: '3rd Year (B.Tech)',
    participantType: 'EXTERNAL',
    needsAccommodation: false,
    accommodationCategory: 'HOSTEL',
    checkInDate: '2026-12-18T09:00',
    checkOutDate: '2026-12-20T18:00',
  });

  // Payment Proof & Verification
  const [transactionId, setTransactionId] = useState('');
  const [receiptFile, setReceiptFile] = useState(null);
  const [receiptPreview, setReceiptPreview] = useState(null);
  const [bonafideDeclaration, setBonafideDeclaration] = useState(false);
  const fileInputRef = useRef(null);

  // Submission Flow & Result
  const [currentStep, setCurrentStep] = useState(1); // 1: Dossiers, 2: Review & Ledger, 3: UPI Payment, 4: Passes
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [stampedResult, setStampedResult] = useState(null);

  // -------------------------------------------------------------
  // FINANCIAL CALCULATION ENGINE (Computed per Teammate)
  // -------------------------------------------------------------
  const calculateTeammateFee = (member) => {
    let base = 800;
    if (member.participantType === 'OC') base = 200;
    else if (member.participantType === 'INTERNAL_WITHOUT_LUNCH') base = 300;
    else if (member.participantType === 'INTERNAL_WITH_LUNCH') base = 400;
    else if (member.participantType === 'EXTERNAL') base = 800;

    let stayFee = 0;
    let nights = 0;
    if (member.participantType === 'EXTERNAL' && member.needsAccommodation) {
      const inDate = new Date(member.checkInDate);
      const outDate = new Date(member.checkOutDate);
      const diffTime = outDate.getTime() - inDate.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      nights = Math.max(1, isNaN(diffDays) ? 1 : diffDays);
      const rate = member.accommodationCategory === 'HOTEL' ? HOTEL_RATE_PER_NIGHT : HOSTEL_RATE_PER_NIGHT;
      stayFee = rate * nights;
    }

    return { base, stayFee, nights, total: base + stayFee };
  };

  // Determine current active roster based on mode
  const activeMembers = regMode === 'SOLO' ? [soloDelegate] : teammates.slice(0, teamSize);

  // Calculate team grand total
  const membersFinancials = activeMembers.map((m) => calculateTeammateFee(m));
  const grandTotal = membersFinancials.reduce((acc, curr) => acc + curr.total, 0);

  // Update Teammate Field
  const updateTeammateField = (index, field, value) => {
    const updated = [...teammates];
    updated[index] = { ...updated[index], [field]: value };
    setTeammates(updated);
  };

  const updateSoloField = (field, value) => {
    setSoloDelegate({ ...soloDelegate, [field]: value });
  };

  // Form Validation
  const validateDossiers = () => {
    if (!institution.trim()) {
      setFormError('Please enter your University / College / Institution Name.');
      return false;
    }

    if (regMode === 'TEAM' && !teamName.trim()) {
      setFormError('Please provide an official Team Name for your squad.');
      return false;
    }

    for (let i = 0; i < activeMembers.length; i++) {
      const m = activeMembers[i];
      const label = regMode === 'SOLO' ? 'Solo Delegate' : `Teammate #${i + 1} (${m.role})`;
      if (!m.fullName.trim()) {
        setFormError(`Please enter the Full Legal Name for ${label}.`);
        return false;
      }
      if (!m.rollNumber.trim()) {
        setFormError(`Please enter the College Roll / Student ID Number for ${label}.`);
        return false;
      }
      if (!m.email.trim() || !m.email.includes('@')) {
        setFormError(`Please enter a valid College/Personal Email for ${label}.`);
        return false;
      }
      if (!m.phone.trim() || m.phone.length < 10) {
        setFormError(`Please enter a valid 10-digit Phone Number for ${label}.`);
        return false;
      }
    }

    setFormError('');
    return true;
  };

  const handleReceiptUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/') && file.type !== 'application/pdf') {
      setFormError('Please upload an image (PNG, JPG, WEBP) or PDF of your remittance slip.');
      return;
    }

    setReceiptFile(file);
    setFormError('');

    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => setReceiptPreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      setReceiptPreview(null);
    }
  };

  // Submit Final Registration
  const handleFinalSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    const cleanUtr = transactionId.trim().toUpperCase();
    if (!cleanUtr || cleanUtr.length < 8) {
      setFormError('Please enter a valid 12-digit Bank Transaction / UTR Number.');
      return;
    }

    if (!receiptFile && !receiptPreview) {
      setFormError('Please upload your payment screenshot / remittance voucher.');
      return;
    }

    if (!bonafideDeclaration) {
      setFormError('You must check the bonafide undertaking and academic integrity declaration.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Primary Team Credential ID
      const teamCredentialId = generateCredentialId();

      // Generate distinct individual credential IDs for each teammate
      const preparedMembers = activeMembers.map((member, idx) => {
        const indCode = generateCredentialId();
        const financial = membersFinancials[idx];
        return {
          ...member,
          individualCredentialId: indCode,
          financialBreakdown: financial,
          teamCredentialId,
          track,
          teamName: regMode === 'SOLO' ? member.fullName : teamName,
          institution,
        };
      });

      // Upload payment proof
      let screenshotUrl = null;
      if (receiptFile) {
        screenshotUrl = await uploadPaymentReceipt(receiptFile, teamCredentialId);
      }

      // Master registration payload
      const masterPayload = {
        credentialId: teamCredentialId,
        fullName: preparedMembers[0].fullName,
        email: preparedMembers[0].email,
        phone: preparedMembers[0].phone,
        institution,
        participantType: preparedMembers[0].participantType,
        track,
        teamName: regMode === 'SOLO' ? null : teamName,
        teamMembers: preparedMembers,
        needsAccommodation: preparedMembers.some((m) => m.needsAccommodation),
        totalAmount: grandTotal,
        transactionId: cleanUtr,
        paymentScreenshotUrl: screenshotUrl || receiptPreview,
      };

      // Persist to Supabase / Local database
      await saveRegistration(masterPayload);

      // Trigger confirmation email
      await triggerConfirmationEmail(masterPayload);

      setStampedResult({
        master: masterPayload,
        members: preparedMembers,
        utr: cleanUtr,
        grandTotal,
      });

      setCurrentStep(4);
    } catch (err) {
      console.error('Submission failed:', err);
      setFormError('Failed to record registration. Please verify connection and retry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#07080C] text-[#94A3B8] font-sans selection:bg-[#D4FF00] selection:text-[#0B0C10]">
      {/* ------------------------------------------------------------- */}
      {/* TOP INSTITUTIONAL HEADER BAR                                  */}
      {/* ------------------------------------------------------------- */}
      <header className="sticky top-0 z-50 bg-[#0B0D14]/95 backdrop-blur-md border-b border-[#25202B] px-4 sm:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Left: Back Link & College Identity */}
          <div className="flex items-center gap-3">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl clay-inset text-xs font-mono text-[#F8FAFC] hover:text-[#D4FF00] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Festival Overview</span>
            </a>

            <div className="hidden sm:block h-5 w-[1px] bg-white/10" />

            <div>
              <div className="font-serif font-black text-sm text-[#F8FAFC] tracking-tight">
                HYDERABAD INSTITUTE OF TECHNOLOGY & MANAGEMENT
              </div>
              <div className="font-mono text-[10px] text-[#D4FF00] uppercase tracking-wider font-semibold">
                IUCEE-EWB Student Chapter • India's 1st LEED/IGBC Gold Green Campus
              </div>
            </div>
          </div>

          {/* Right: Security & Document Verification Reference */}
          <div className="flex items-center gap-2 font-mono text-[10px] text-[#94A3B8] self-end sm:self-auto">
            <span className="w-2 h-2 rounded-full bg-[#D4FF00] animate-pulse" />
            <span className="text-[#F8FAFC]">OFFICIAL PORTAL:</span>
            <span className="text-[#D4FF00]">IUCEE-HITAM/IF26/REG-PORTAL</span>
          </div>
        </div>
      </header>

      {/* ------------------------------------------------------------- */}
      {/* FORMAL ACCREDITATION & WIZARD CONTAINER                      */}
      {/* ------------------------------------------------------------- */}
      <main className="max-w-5xl mx-auto px-4 sm:px-8 py-10 sm:py-14">
        {/* Document Letterhead Plaque */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="clay-card !p-6 sm:!p-8 !rounded-3xl border border-[#D4FF00]/40 mb-8 relative overflow-hidden"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5 mb-5">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-[#D4FF00] font-bold flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D4FF00]" />
                <span>Bonafide Delegate Accreditation // Innofiesta 2026</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-serif font-black text-[#F8FAFC] mt-1">
                Official Delegate & Team Registration Portal
              </h1>
              <p className="text-xs text-[#94A3B8] mt-1 max-w-2xl leading-relaxed">
                Autonomous Institution • NAAC 'A+' Grade • IEEE / IUCEE Global Consortium Partner.
                Every registered delegate receives an individual accreditation pass, physical student ID check verification, and arena seat allocation.
              </p>
            </div>

            <div className="shrink-0 clay-inset p-3 !rounded-2xl border border-white/10 text-center font-mono text-xs">
              <span className="text-[10px] text-[#94A3B8] block uppercase">Fest Dates</span>
              <strong className="text-[#F8FAFC] text-sm">18–19 DEC 2026</strong>
              <span className="text-[9px] text-[#D4FF00] block mt-0.5 font-bold">100% Non-Elimination</span>
            </div>
          </div>

          {/* Stepper Progress Bar */}
          <div className="flex items-center justify-between max-w-xl mx-auto font-mono text-xs">
            {[
              { num: 1, label: 'Dossiers & Details' },
              { num: 2, label: 'Audit Ledger' },
              { num: 3, label: 'Bank Payment' },
              { num: 4, label: 'Stamped Passes' },
            ].map((step, idx) => {
              const isActive = currentStep === step.num;
              const isDone = currentStep > step.num;
              return (
                <div key={step.label} className="flex items-center gap-2">
                  <div
                    className={`w-7 h-7 rounded flex items-center justify-center font-bold text-xs border ${
                      isDone
                        ? 'bg-white text-[#0B0C10] border-white shadow-[2px_2px_0px_#000000]'
                        : isActive
                        ? 'bg-[#D4FF00] text-[#0B0C10] border-[#D4FF00] shadow-[2px_2px_0px_#000000]'
                        : 'bg-[#14131B] text-[#94A3B8] border-white/20'
                    }`}
                  >
                    {isDone ? '✓' : step.num}
                  </div>
                  <span className={`hidden sm:inline-block ${isActive ? 'text-[#F8FAFC] font-bold' : 'text-[#94A3B8]'}`}>
                    {step.label}
                  </span>
                  {idx < 3 && <div className="hidden sm:block w-8 h-[1px] bg-white/10 mx-1" />}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Global Error Banner */}
        {formError && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 rounded-xl bg-[#D4FF00]/10 border border-[#D4FF00]/40 text-xs font-mono text-[#F8FAFC] flex items-center gap-2.5"
          >
            <AlertTriangle className="w-4 h-4 text-[#D4FF00] shrink-0" />
            <span>{formError}</span>
          </motion.div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* STEP 1: INSTITUTIONAL DOSSIERS & PER-TEAMMATE DETAILS         */}
        {/* ------------------------------------------------------------- */}
        {currentStep === 1 && (
          <div className="space-y-8">
            {/* Section 1: Registration Mode & Competition Track */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="clay-card !p-6 sm:!p-8 !rounded-2xl border border-white/10 space-y-6"
            >
              <div className="font-mono text-xs uppercase tracking-wider text-[#D4FF00] font-bold">
                1. Institutional Track Selection & Team Structure
              </div>

              {/* Track Selection Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {[
                  {
                    id: 'INNOQUEST',
                    name: 'InnoQuest',
                    mode: 'TEAM',
                    badge: 'Teams of 3–4',
                    venue: 'AB Ground 6m×6m Canvas',
                    desc: 'UN SDG engineering prototype arena with Wheel of Chaos & live ad pitch.',
                  },
                  {
                    id: 'FINAL_WORD',
                    name: 'The Final Word',
                    mode: 'SOLO',
                    badge: 'Solo Orator',
                    venue: 'F04 / G04 Debate Chamber',
                    desc: 'Competitive rhetoric, impromptu crisis speeches & cross-examination.',
                  },
                  {
                    id: 'SIM_CRASH',
                    name: 'SIM-CRASH',
                    mode: 'TEAM',
                    badge: 'Teams of 3–4',
                    venue: 'F09 Hardware Lab',
                    desc: 'Interdisciplinary IoT safety state-machine simulation hackathon.',
                  },
                ].map((trk) => {
                  const isSelected = track === trk.id;
                  return (
                    <div
                      key={trk.id}
                      onClick={() => {
                        setTrack(trk.id);
                        setRegMode(trk.mode);
                      }}
                      className={`clay-inset p-4 cursor-pointer border-2 transition-all flex flex-col justify-between ${
                        isSelected
                          ? '!border-[#D4FF00] bg-[#16200F] shadow-[3px_3px_0px_#D4FF00]'
                          : 'border-white/10 hover:border-white/30 shadow-[2px_2px_0px_#000000]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-serif font-bold text-base text-[#F8FAFC]">
                            {trk.name}
                          </span>
                          <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#D4FF00]/15 text-[#D4FF00] font-bold">
                            {trk.badge}
                          </span>
                        </div>
                        <p className="text-xs text-[#94A3B8] font-sans leading-snug mt-1">
                          {trk.desc}
                        </p>
                      </div>
                      <div className="mt-3 font-mono text-[10px] text-[#94A3B8]/80">
                        Venue: {trk.venue}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Institution & Team Metadata */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-mono text-[#F8FAFC] mb-1">
                    College / University Name (Full Official Title) *
                  </label>
                  <div className="relative">
                    <School className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={institution}
                      onChange={(e) => setInstitution(e.target.value)}
                      placeholder="e.g. Hyderabad Institute of Technology & Management"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl clay-inset text-[#F8FAFC] placeholder-[#94A3B8]/40 text-base sm:text-sm focus:outline-none focus:border-[#D4FF00]"
                    />
                  </div>
                </div>

                {regMode === 'TEAM' ? (
                  <div>
                    <label className="block text-xs font-mono text-[#F8FAFC] mb-1">
                      Official Team Name *
                    </label>
                    <div className="relative">
                      <Users className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={teamName}
                        onChange={(e) => setTeamName(e.target.value)}
                        placeholder="e.g. ApexInnovators / GreenMinds"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl clay-inset text-[#F8FAFC] placeholder-[#94A3B8]/40 text-base sm:text-sm focus:outline-none focus:border-[#D4FF00]"
                      />
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-mono text-[#F8FAFC] mb-1">
                      Campus City / State *
                    </label>
                    <input
                      type="text"
                      value={institutionCity}
                      onChange={(e) => setInstitutionCity(e.target.value)}
                      placeholder="e.g. Hyderabad, Telangana"
                      className="w-full px-4 py-2.5 rounded-xl clay-inset text-[#F8FAFC] placeholder-[#94A3B8]/40 text-base sm:text-sm focus:outline-none focus:border-[#D4FF00]"
                    />
                  </div>
                )}
              </div>

              {/* Team Size Selector (For Team Events) */}
              {regMode === 'TEAM' && (
                <div className="flex items-center gap-3 pt-2">
                  <span className="font-mono text-xs text-[#94A3B8]">
                    Select Official Team Size:
                  </span>
                  <div className="flex items-center gap-2">
                    {[3, 4].map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => {
                          setTeamSize(size);
                          if (activeTeammateTab >= size) setActiveTeammateTab(0);
                        }}
                        className={`px-4 py-1.5 rounded font-mono text-xs font-bold transition-all cursor-pointer border ${
                          teamSize === size
                            ? 'bg-[#D4FF00] text-[#0B0C10] border-[#D4FF00] shadow-[2px_2px_0px_#000000]'
                            : 'clay-inset text-[#94A3B8] hover:text-[#F8FAFC]'
                        }`}
                      >
                        {size} Teammates
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>

            {/* Section 2: SEPARATE INDIVIDUAL REGISTRATION FOR EACH TEAMMATE */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="clay-card !p-6 sm:!p-8 border border-white/10 space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <div className="font-mono text-xs uppercase tracking-wider text-[#D4FF00] font-bold">
                    2. Individual Teammate Accreditation Dossiers
                  </div>
                  <h3 className="font-serif font-black text-xl text-[#F8FAFC] mt-0.5">
                    {regMode === 'SOLO'
                      ? 'Solo Orator Formal Credentials'
                      : 'Separate Credentials Recorded for Each Teammate'}
                  </h3>
                  <p className="text-xs text-[#94A3B8] mt-0.5 font-mono">
                    Every member must be registered with their bonafide college roll number, department, and contact details.
                  </p>
                </div>

                {regMode === 'TEAM' && (
                  <span className="font-mono text-xs text-[#D4FF00] px-3 py-1 rounded bg-[#D4FF00]/15 border border-[#D4FF00] font-bold self-start sm:self-auto shadow-[2px_2px_0px_#000000]">
                    {teamSize} Distinct Passes Issued
                  </span>
                )}
              </div>

              {/* Dossier Tabs (One tab per Teammate - Horizontally scrollable on mobile) */}
              {regMode === 'TEAM' && (
                <div className="flex items-center gap-2 p-1.5 rounded clay-inset overflow-x-auto scrollbar-none flex-nowrap sm:flex-wrap">
                  {teammates.slice(0, teamSize).map((member, idx) => {
                    const isActive = activeTeammateTab === idx;
                    const isFilled = member.fullName.trim() && member.rollNumber.trim();
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveTeammateTab(idx)}
                        className={`flex items-center gap-2 px-4 py-2 rounded font-mono text-xs whitespace-nowrap transition-all cursor-pointer border ${
                          isActive
                            ? 'bg-[#D4FF00] text-[#0B0C10] font-bold border-[#D4FF00] shadow-[2px_2px_0px_#000000]'
                            : 'border-transparent text-[#94A3B8] hover:text-[#F8FAFC]'
                        }`}
                      >
                        <span>
                          {idx === 0 ? 'Lead Delegate' : `Teammate #${idx + 1}`}
                        </span>
                        {isFilled && <span className="text-[10px] text-[#D4FF00]">●</span>}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Active Dossier Input Fields */}
              {(() => {
                const currentMember = regMode === 'SOLO' ? soloDelegate : teammates[activeTeammateTab];
                const updateCurrent = (field, val) => {
                  if (regMode === 'SOLO') updateSoloField(field, val);
                  else updateTeammateField(activeTeammateTab, field, val);
                };
                const currentFee = calculateTeammateFee(currentMember);

                return (
                  <div className="space-y-6 pt-2">
                    {/* Role Header */}
                    <div className="flex items-center justify-between bg-[#14131B] p-3 rounded-xl border border-white/5">
                      <div className="font-mono text-xs text-[#D4FF00] font-bold">
                        {regMode === 'SOLO'
                          ? 'Solo Orator & Primary Delegate'
                          : `Role: ${currentMember.role} (${activeTeammateTab === 0 ? 'Primary Contact' : 'Registered Co-Delegate'})`}
                      </div>
                      <div className="font-mono text-xs text-[#D4FF00]">
                        Fee Subtotal: <strong>₹{currentFee.total}</strong>
                      </div>
                    </div>

                    {/* Member Details Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono text-[#F8FAFC] mb-1">
                          Full Legal Name (as per Student ID) *
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            required
                            value={currentMember.fullName}
                            onChange={(e) => updateCurrent('fullName', e.target.value)}
                            placeholder="e.g. Aarav Nambiar"
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl clay-inset text-base sm:text-sm text-[#F8FAFC] placeholder-[#94A3B8]/40 focus:outline-none focus:border-[#D4FF00]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-mono text-[#F8FAFC] mb-1">
                          College Roll Number / Student ID Card Number *
                        </label>
                        <div className="relative">
                          <IdCard className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            required
                            value={currentMember.rollNumber}
                            onChange={(e) => updateCurrent('rollNumber', e.target.value.toUpperCase())}
                            placeholder="e.g. 23M41A0501 or 2023CSE089"
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl clay-inset font-mono text-base sm:text-sm text-[#F8FAFC] placeholder-[#94A3B8]/40 focus:outline-none focus:border-[#D4FF00]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-mono text-[#F8FAFC] mb-1">
                          Department / Engineering Branch *
                        </label>
                        <select
                          value={currentMember.department}
                          onChange={(e) => updateCurrent('department', e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl clay-inset text-base sm:text-sm text-[#F8FAFC] focus:outline-none focus:border-[#D4FF00]"
                        >
                          {DEPARTMENTS.map((dept) => (
                            <option key={dept} value={dept}>
                              {dept}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-mono text-[#F8FAFC] mb-1">
                          Year of Study *
                        </label>
                        <select
                          value={currentMember.yearOfStudy}
                          onChange={(e) => updateCurrent('yearOfStudy', e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl clay-inset text-base sm:text-sm text-[#F8FAFC] focus:outline-none focus:border-[#D4FF00]"
                        >
                          {YEARS.map((yr) => (
                            <option key={yr} value={yr}>
                              {yr}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-mono text-[#F8FAFC] mb-1">
                          Official / Personal Email Address *
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="email"
                            required
                            value={currentMember.email}
                            onChange={(e) => updateCurrent('email', e.target.value)}
                            placeholder="delegate@college.edu"
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl clay-inset text-base sm:text-sm text-[#F8FAFC] placeholder-[#94A3B8]/40 focus:outline-none focus:border-[#D4FF00]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-mono text-[#F8FAFC] mb-1">
                          WhatsApp / Mobile Number *
                        </label>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="tel"
                            required
                            value={currentMember.phone}
                            onChange={(e) => updateCurrent('phone', e.target.value)}
                            placeholder="+91 98765 43210"
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl clay-inset text-base sm:text-sm text-[#F8FAFC] placeholder-[#94A3B8]/40 focus:outline-none focus:border-[#D4FF00]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Member Pricing Tier */}
                    <div>
                      <label className="block text-xs font-mono text-[#F8FAFC] mb-1.5 font-bold">
                        Delegate Category for this Teammate *
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {[
                          { id: 'EXTERNAL', name: 'External Delegate', fee: '₹800' },
                          { id: 'INTERNAL_WITH_LUNCH', name: 'HITAM (With Lunch)', fee: '₹400' },
                          { id: 'INTERNAL_WITHOUT_LUNCH', name: 'HITAM (No Lunch)', fee: '₹300' },
                          { id: 'OC', name: 'Organizing Comm.', fee: '₹200' },
                        ].map((cat) => (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => updateCurrent('participantType', cat.id)}
                            className={`p-2.5 rounded clay-inset text-left border-2 transition-all cursor-pointer ${
                              currentMember.participantType === cat.id
                                ? '!border-[#D4FF00] bg-[#16200F] shadow-[2px_2px_0px_#D4FF00]'
                                : 'border-white/10 hover:border-white/25 shadow-[2px_2px_0px_#000000]'
                            }`}
                          >
                            <span className="font-mono font-bold text-xs text-[#D4FF00] block">
                              {cat.fee}
                            </span>
                            <span className="text-[11px] text-[#F8FAFC] font-semibold block truncate">
                              {cat.name}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Individual Accommodation (If External) */}
                    {currentMember.participantType === 'EXTERNAL' && (
                      <div className="p-4 rounded bg-[#0B0D14] border-2 border-white/15 space-y-3 shadow-[2px_2px_0px_#000000]">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div>
                            <span className="font-serif font-bold text-xs sm:text-sm text-[#F8FAFC]">
                              Does this teammate require campus accommodation?
                            </span>
                            <span className="text-[11px] text-[#94A3B8] block font-mono">
                              Outstation delegates can independently choose their residency needs.
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5 clay-inset p-1 rounded w-fit">
                            <button
                              type="button"
                              onClick={() => updateCurrent('needsAccommodation', false)}
                              className={`px-3 py-1 rounded font-mono text-xs cursor-pointer border ${
                                !currentMember.needsAccommodation
                                  ? 'bg-[#D4FF00] text-[#0B0C10] font-bold border-[#D4FF00] shadow-[2px_2px_0px_#000000]'
                                  : 'text-[#94A3B8] border-transparent'
                              }`}
                            >
                              No Stay
                            </button>
                            <button
                              type="button"
                              onClick={() => updateCurrent('needsAccommodation', true)}
                              className={`px-3 py-1 rounded font-mono text-xs cursor-pointer border ${
                                currentMember.needsAccommodation
                                  ? 'bg-white text-[#0B0C10] font-bold border-white shadow-[2px_2px_0px_#000000]'
                                  : 'text-[#94A3B8] border-transparent'
                              }`}
                            >
                              Reserve Stay
                            </button>
                          </div>
                        </div>

                        {currentMember.needsAccommodation && (
                          <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-white/10">
                            <div
                              onClick={() => updateCurrent('accommodationCategory', 'HOSTEL')}
                              className={`clay-inset p-3 rounded cursor-pointer border-2 transition-all ${
                                currentMember.accommodationCategory === 'HOSTEL'
                                  ? '!border-[#D4FF00] bg-[#16200F] shadow-[3px_3px_0px_#D4FF00]'
                                  : 'border-white/10 shadow-[2px_2px_0px_#000000]'
                              }`}
                            >
                              <div className="flex items-center justify-between text-xs font-bold text-[#F8FAFC]">
                                <span>Hostel (Shared)</span>
                                <span className="text-[#D4FF00]">₹{HOSTEL_RATE_PER_NIGHT}/night</span>
                              </div>
                              <span className="text-[10px] text-[#94A3B8]">Campus residency with Wi-Fi & security</span>
                            </div>

                            <div
                              onClick={() => updateCurrent('accommodationCategory', 'HOTEL')}
                              className={`clay-inset p-3 rounded cursor-pointer border-2 transition-all ${
                                currentMember.accommodationCategory === 'HOTEL'
                                  ? '!border-[#D4FF00] bg-[#16200F] shadow-[3px_3px_0px_#D4FF00]'
                                  : 'border-white/10 shadow-[2px_2px_0px_#000000]'
                              }`}
                            >
                              <div className="flex items-center justify-between text-xs font-bold text-[#F8FAFC]">
                                <span>Comfort Hotel (AC)</span>
                                <span className="text-[#D4FF00]">₹{HOTEL_RATE_PER_NIGHT}/night</span>
                              </div>
                              <span className="text-[10px] text-[#94A3B8]">Private AC occupancy near campus</span>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* Navigation Between Teammates */}
              {regMode === 'TEAM' && activeTeammateTab < teamSize - 1 && (
                <div className="pt-2 text-right">
                  <button
                    type="button"
                    onClick={() => setActiveTeammateTab(activeTeammateTab + 1)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[#D4FF00] hover:text-[#FFFFFF] cursor-pointer"
                  >
                    <span>Proceed to Teammate #{activeTeammateTab + 2} Dossier</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </motion.div>

            {/* Bottom Action: Proceed to Audit Review Ledger */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="clay-card !p-6 !rounded-2xl border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div className="font-mono text-xs text-[#94A3B8]">
                  Consolidated Fee for {activeMembers.length} Registered Delegate{activeMembers.length > 1 ? 's' : ''}:
                </div>
                <div className="font-mono font-black text-2xl text-[#D4FF00]">
                  ₹{grandTotal}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (validateDossiers()) setCurrentStep(2);
                }}
                className="craft-button !py-3.5 !px-8 text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Compile Official Ledger & Pay →</span>
              </button>
            </motion.div>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* STEP 2: CONSOLIDATED AUDIT REVIEW LEDGER                     */}
        {/* ------------------------------------------------------------- */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div className="clay-card !p-6 sm:!p-8 border-2 border-[#D4FF00]">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                <div>
                  <div className="font-mono text-xs uppercase tracking-widest text-[#D4FF00] font-bold">
                    IUCEE-EWB HITAM // FINANCIAL AUDIT LEDGER
                  </div>
                  <h3 className="font-serif font-black text-2xl text-[#F8FAFC] mt-0.5">
                    Consolidated Team Credentials Breakdown
                  </h3>
                  <p className="text-xs text-[#94A3B8] font-mono">
                    Institution: <strong className="text-[#F8FAFC]">{institution}</strong> • Track: <strong className="text-[#D4FF00]">{track}</strong> {teamName ? `• Team: ${teamName}` : ''}
                  </p>
                </div>
                <div className="font-mono text-xs px-3 py-1 rounded bg-[#D4FF00]/15 border border-[#D4FF00] text-[#D4FF00] font-bold shadow-[2px_2px_0px_#000000]">
                  {activeMembers.length} Credential Passes
                </div>
              </div>

              {/* Mobile Stacked Receipt Cards (Shown on phones <640px) */}
              <div className="sm:hidden space-y-3">
                {activeMembers.map((member, idx) => {
                  const fin = membersFinancials[idx];
                  return (
                    <div key={idx} className="clay-inset p-3.5 space-y-2 border-2 border-white/10 shadow-[2px_2px_0px_#000000]">
                      <div className="flex items-start justify-between gap-2 border-b border-white/10 pb-2">
                        <div>
                          <strong className="text-[#F8FAFC] text-sm block">{member.fullName}</strong>
                          <span className="text-[10px] text-[#94A3B8] font-mono">{member.role}</span>
                        </div>
                        <span className="font-mono text-xs text-[#D4FF00] font-bold px-2 py-0.5 rounded bg-[#D4FF00]/15 border border-[#D4FF00]/40 whitespace-nowrap">
                          {member.rollNumber}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                        <div>
                          <span className="text-[10px] text-[#94A3B8] block">Registration Tier</span>
                          <span className="text-[#F8FAFC] font-semibold">{member.participantType}</span>
                          <span className="text-[10px] text-[#94A3B8] block">(Base: ₹{fin.base})</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-[#94A3B8] block">Accommodation</span>
                          {member.needsAccommodation ? (
                            <span className="text-[#D4FF00] font-semibold">
                              {member.accommodationCategory} ({fin.nights}N • ₹{fin.stayFee})
                            </span>
                          ) : (
                            <span className="text-[#94A3B8]/60">None (₹0)</span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-1 border-t border-white/10">
                        <span className="font-mono text-xs text-[#94A3B8]">Dossier Subtotal:</span>
                        <span className="font-mono font-black text-base text-[#F8FAFC]">₹{fin.total}</span>
                      </div>
                    </div>
                  );
                })}

                {/* Mobile Grand Total Summary Banner */}
                <div className="p-3.5 rounded bg-[#0B0D14] border-2 border-[#D4FF00] shadow-[3px_3px_0px_#000000] flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#D4FF00] font-bold">
                    Consolidated Total
                  </span>
                  <span className="font-mono font-black text-2xl text-[#D4FF00]">
                    ₹{grandTotal}
                  </span>
                </div>
              </div>

              {/* Desktop / Tablet Itemized Table (sm:block) */}
              <div className="hidden sm:block overflow-x-auto">
                <table className="w-full text-left font-mono text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-[#94A3B8] text-[11px] uppercase tracking-wider">
                      <th className="py-2.5 px-3">Delegate / Role</th>
                      <th className="py-2.5 px-3">College Roll No.</th>
                      <th className="py-2.5 px-3">Category & Tier</th>
                      <th className="py-2.5 px-3">Accommodation</th>
                      <th className="py-2.5 px-3 text-right">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {activeMembers.map((member, idx) => {
                      const fin = membersFinancials[idx];
                      return (
                        <tr key={idx} className="hover:bg-white/[0.02]">
                          <td className="py-3 px-3">
                            <strong className="text-[#F8FAFC] block">{member.fullName}</strong>
                            <span className="text-[10px] text-[#94A3B8] font-sans">{member.role}</span>
                          </td>
                          <td className="py-3 px-3 text-[#D4FF00] font-bold">
                            {member.rollNumber}
                          </td>
                          <td className="py-3 px-3">
                            <span className="text-[#F8FAFC] block">{member.participantType}</span>
                            <span className="text-[10px] text-[#94A3B8]">Base: ₹{fin.base}</span>
                          </td>
                          <td className="py-3 px-3">
                            {member.needsAccommodation ? (
                              <span className="text-[#D4FF00]">
                                {member.accommodationCategory} ({fin.nights}N • ₹{fin.stayFee})
                              </span>
                            ) : (
                              <span className="text-[#94A3B8]/60">None (₹0)</span>
                            )}
                          </td>
                          <td className="py-3 px-3 text-right font-black text-[#F8FAFC] text-sm">
                            ₹{fin.total}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-white/10">
                      <td colSpan="4" className="py-4 px-3 uppercase tracking-wider text-sm font-bold text-[#D4FF00]">
                        Grand Consolidated Total Payable
                      </td>
                      <td className="py-4 px-3 text-right font-mono font-black text-2xl text-[#D4FF00]">
                        ₹{grandTotal}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Stepper Navigation */}
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Edit Dossiers</span>
              </button>

              <button
                type="button"
                onClick={() => setCurrentStep(3)}
                className="craft-button !py-3.5 !px-8 text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2 cursor-pointer"
              >
                <span>Proceed to College Bank Payment (₹{grandTotal}) →</span>
              </button>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* STEP 3: OFFICIAL COLLEGE PAYMENT & UTR AUDIT PROOF           */}
        {/* ------------------------------------------------------------- */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Column: Official College UPI QR Code */}
              <div className="lg:col-span-5 w-full">
                <CollegeUpiQr
                  amount={grandTotal}
                  upiId="hitam.iucee@upi"
                  collegeName="HITAM - Hyderabad Institute of Technology and Management"
                />
              </div>

              {/* Right Column: UTR Input, Screenshot Upload & Undertaking */}
              <div className="lg:col-span-7 clay-card !p-6 sm:!p-8 !rounded-2xl border border-white/10 space-y-5">
                <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                  <CreditCard className="w-5 h-5 text-[#D4FF00]" />
                  <div>
                    <h4 className="font-serif font-bold text-base text-[#F8FAFC]">
                      Bank Remittance Audit & Receipt Upload
                    </h4>
                    <p className="text-[11px] text-[#94A3B8]">
                      All submissions are verified against the college bank account statement before accreditation passes are issued.
                    </p>
                  </div>
                </div>

                {/* Amount Confirmation Pill */}
                <div className="p-3 rounded-xl clay-inset flex items-center justify-between font-mono text-xs">
                  <span className="text-[#94A3B8]">Consolidated Remittance Amount:</span>
                  <strong className="text-[#D4FF00] text-base">₹{grandTotal}</strong>
                </div>

                {/* 12-Digit Bank UTR / Transaction ID */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#F8FAFC] mb-1 font-bold">
                    12-Digit Bank UTR / UPI Reference Number *
                  </label>
                  <input
                    type="text"
                    required
                    value={transactionId}
                    onChange={(e) => setTransactionId(e.target.value)}
                    placeholder="e.g. 434982736182 or T241218..."
                    className="w-full px-4 py-3 rounded-xl clay-inset font-mono text-base sm:text-sm tracking-wider text-[#F8FAFC] placeholder-[#94A3B8]/40 focus:outline-none focus:border-[#D4FF00]"
                  />
                  <span className="text-[10px] text-[#94A3B8] font-mono mt-1 block">
                    Locate this 12-digit reference number on your GPay / PhonePe / Paytm payment slip.
                  </span>
                </div>

                {/* Screenshot Upload Dropzone */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#F8FAFC] mb-1 font-bold">
                    Attach Remittance Screenshot / Bank Slip *
                  </label>

                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="clay-inset p-5 !rounded-2xl border-2 border-dashed border-white/15 hover:border-[#D4FF00]/60 transition-all cursor-pointer flex flex-col items-center justify-center text-center group"
                  >
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleReceiptUpload}
                      accept="image/*,application/pdf"
                      className="hidden"
                    />

                    {receiptPreview ? (
                      <div className="flex flex-col items-center">
                        <img
                          src={receiptPreview}
                          alt="Remittance proof preview"
                          className="max-h-40 object-contain rounded-lg border border-white/20 shadow-md mb-2"
                        />
                        <span className="font-mono text-xs text-[#D4FF00] flex items-center gap-1 font-bold">
                          <CheckCircle className="w-3.5 h-3.5" />
                          <span>Remittance Voucher Attached</span>
                        </span>
                        <span className="text-[10px] text-[#94A3B8] underline mt-0.5">Click to replace</span>
                      </div>
                    ) : receiptFile ? (
                      <div className="flex flex-col items-center">
                        <FileCheck className="w-8 h-8 text-[#D4FF00] mb-2" />
                        <span className="font-mono text-xs text-[#F8FAFC]">{receiptFile.name}</span>
                        <span className="text-[10px] text-[#94A3B8]">({Math.round(receiptFile.size / 1024)} KB) • Click to change</span>
                      </div>
                    ) : (
                      <>
                        <div className="w-12 h-12 rounded-full bg-[#182010] border border-white/10 flex items-center justify-center text-[#D4FF00] mb-2 group-hover:scale-105 transition-transform">
                          <Upload className="w-6 h-6" />
                        </div>
                        <span className="font-serif font-bold text-sm text-[#F8FAFC]">
                          Click to upload payment screenshot
                        </span>
                        <span className="text-[10px] text-[#94A3B8] mt-0.5 font-mono">
                          PNG, JPG, WEBP, or PDF
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Bonafide Undertaking Checkbox */}
                <div className="p-3.5 rounded-xl bg-[#0B0D14] border border-white/10 flex items-start gap-2.5">
                  <input
                    type="checkbox"
                    id="bonafideCheck"
                    checked={bonafideDeclaration}
                    onChange={(e) => setBonafideDeclaration(e.target.checked)}
                    className="mt-0.5 cursor-pointer accent-[#D4FF00]"
                  />
                  <label htmlFor="bonafideCheck" className="text-xs text-[#94A3B8] leading-snug cursor-pointer font-sans">
                    <strong className="text-[#F8FAFC]">Institutional Undertaking:</strong> I hereby certify that all enrolled team members are bonafide students with valid institutional ID cards and will abide by the IUCEE-EWB Academic Honor Code.
                  </label>
                </div>

                {/* Submit Action */}
                <button
                  type="button"
                  onClick={handleFinalSubmit}
                  disabled={isSubmitting}
                  className="w-full craft-button mt-4 !py-4 text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Verifying Remittance & Stamping Credentials...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      <span>Complete Formal Registration (₹{grandTotal})</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Stepper Back */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Ledger</span>
              </button>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* STEP 4: STAMPED ACCREDITATION PASSES PER TEAMMATE            */}
        {/* ------------------------------------------------------------- */}
        {currentStep === 4 && stampedResult && (
          <div className="space-y-8">
            {/* Confirmation Banner */}
            <div className="clay-card !p-8 border-2 border-[#D4FF00] text-center space-y-4 shadow-[6px_6px_0px_#D4FF00]">
              <div className="w-16 h-16 rounded bg-[#D4FF00]/20 border-2 border-[#D4FF00] flex items-center justify-center text-[#D4FF00] mx-auto shadow-[3px_3px_0px_#000000]">
                <CheckCircle className="w-9 h-9" />
              </div>

              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-[#D4FF00] font-bold">
                  Accreditation Confirmed // IUCEE-EWB HITAM
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#F8FAFC] mt-1">
                  Soundstage Passes Issued & Stamped!
                </h2>
                <p className="text-xs sm:text-sm text-[#94A3B8] max-w-xl mx-auto mt-1.5 font-mono">
                  Registration recorded for <strong className="text-[#F8FAFC]">{stampedResult.master.teamName || stampedResult.master.fullName}</strong> from{' '}
                  <strong className="text-[#F8FAFC]">{stampedResult.master.institution}</strong>.
                </p>
              </div>

              {/* Master Team Credential Bar */}
              <div className="inline-block p-4 rounded clay-inset border-2 border-[#D4FF00] shadow-[3px_3px_0px_#000000]">
                <div className="text-[10px] font-mono text-[#94A3B8] uppercase tracking-widest">
                  MASTER TEAM REGISTRATION CREDENTIAL:
                </div>
                <div className="font-mono font-black text-2xl sm:text-3xl text-[#D4FF00] tracking-wider mt-0.5">
                  {stampedResult.master.credentialId}
                </div>
                <div className="text-[11px] font-mono text-[#94A3B8] mt-1">
                  Bank Remittance UTR: <strong className="text-[#F8FAFC]">{stampedResult.utr}</strong> • Amount: <strong className="text-[#D4FF00]">₹{stampedResult.grandTotal}</strong>
                </div>
              </div>

              {/* Email Dispatch Notice */}
              <div className="p-3.5 rounded bg-[#D4FF00]/15 border-2 border-[#D4FF00] max-w-xl mx-auto text-xs text-[#F8FAFC] font-mono shadow-[2px_2px_0px_#000000]">
                <strong>Individual Emails Dispatched:</strong> Official confirmation tickets with entrance barcodes have been dispatched separately to each registered teammate's email address.
              </div>

              {/* Print Action */}
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded clay-inset text-xs font-mono text-[#F8FAFC] border-2 border-white/20 hover:border-[#D4FF00] transition-colors cursor-pointer shadow-[3px_3px_0px_#000000]"
                >
                  <Printer className="w-4 h-4 text-[#D4FF00]" />
                  <span>Print All Team Passes (PDF)</span>
                </button>
              </div>
            </div>

            {/* SEPARATE FORMAL ADMIT PASS FOR EACH TEAMMATE */}
            <div className="space-y-4">
              <h3 className="font-serif font-black text-xl text-[#F8FAFC] flex items-center gap-2">
                <Award className="w-5 h-5 text-[#D4FF00]" />
                <span>Individual Delegate Accreditation Passes ({stampedResult.members.length})</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {stampedResult.members.map((member, mIdx) => (
                  <div
                    key={mIdx}
                    className="clay-card !p-5 border-2 border-white/20 relative overflow-hidden bg-[#12131C] shadow-[4px_4px_0px_#000000]"
                  >
                    {/* Watermark Crest */}
                    <div className="absolute -right-6 -bottom-6 opacity-5 pointer-events-none">
                      <ShieldCheck className="w-44 h-44 text-white" />
                    </div>

                    {/* Pass Header */}
                    <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
                      <div>
                        <div className="font-serif font-black text-sm text-[#F8FAFC]">
                          INNOFIESTA 2026 ADMIT PASS
                        </div>
                        <div className="font-mono text-[9px] text-[#D4FF00] uppercase font-bold">
                          IUCEE-EWB HITAM GREEN CAMPUS
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono text-[9px] text-[#94A3B8] uppercase">
                          DELEGATE ID:
                        </div>
                        <div className="font-mono font-bold text-xs text-[#D4FF00]">
                          {member.individualCredentialId}
                        </div>
                      </div>
                    </div>

                    {/* Member Details */}
                    <div className="space-y-1.5 font-mono text-xs">
                      <div>
                        <span className="text-[10px] text-[#94A3B8] uppercase block">Delegate Name</span>
                        <strong className="text-sm text-[#F8FAFC] font-serif block">{member.fullName}</strong>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <div>
                          <span className="text-[10px] text-[#94A3B8] uppercase block">Roll Number</span>
                          <strong className="text-[#D4FF00] text-xs">{member.rollNumber}</strong>
                        </div>
                        <div>
                          <span className="text-[10px] text-[#94A3B8] uppercase block">Track</span>
                          <strong className="text-white text-xs">{member.track}</strong>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <div>
                          <span className="text-[10px] text-[#94A3B8] uppercase block">Department</span>
                          <span className="text-[11px] text-[#F8FAFC] truncate block">{member.department}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-[#94A3B8] uppercase block">Accommodation</span>
                          <span className="text-[11px] text-[#F8FAFC]">
                            {member.needsAccommodation ? member.accommodationCategory : 'Day Scholar'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Signatory Stamp Footer */}
                    <div className="mt-4 pt-3 border-t border-dashed border-white/10 flex items-center justify-between text-[9px] font-mono text-[#94A3B8]">
                      <div>
                        <span className="block font-bold text-[#F8FAFC]">Dr. S. K. Rao</span>
                        <span>Convenor, IUCEE-EWB</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[#D4FF00] font-bold block">VERIFIED ENTRY</span>
                        <span>Medchal, Hyderabad</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Final Action */}
            <div className="text-center pt-4">
              <a
                href="/"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#14131B] border border-white/10 text-xs font-mono text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
              >
                <span>Return to Festival Soundstage</span>
              </a>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
