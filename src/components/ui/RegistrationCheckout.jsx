import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Ticket,
  User,
  Mail,
  Phone,
  School,
  Users,
  Bed,
  Calendar,
  CreditCard,
  Upload,
  CheckCircle,
  AlertTriangle,
  ArrowLeft,
  FileCheck,
  Download,
  Building2,
  Hotel
} from 'lucide-react';
import CollegeUpiQr from './CollegeUpiQr';
import {
  generateCredentialId,
  uploadPaymentReceipt,
  saveRegistration,
  triggerConfirmationEmail
} from '../../services/registrationService';

// Rates configured according to fest blueprint
const HOSTEL_RATE_PER_NIGHT = 400; // Option A: Standard Hostel / Affordable
const HOTEL_RATE_PER_NIGHT = 1000; // Option B: Comfort Hotel / Premium

export default function RegistrationCheckout() {
  // Wizard Step Control (1: Details, 2: Accommodation [External only], 3: Review & Pay, 4: Confirmed)
  const [currentStep, setCurrentStep] = useState(1);

  // Form State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [institution, setInstitution] = useState('');

  // Participant Type: 'OC' | 'INTERNAL_WITH_LUNCH' | 'INTERNAL_WITHOUT_LUNCH' | 'EXTERNAL'
  const [participantType, setParticipantType] = useState('EXTERNAL');

  // Track: 'FINAL_WORD' | 'INNOQUEST' | 'SIM_CRASH'
  const [track, setTrack] = useState('INNOQUEST');

  // Team Details (For InnoQuest and SIM-CRASH)
  const [teamName, setTeamName] = useState('');
  const [teamMembers, setTeamMembers] = useState([
    { name: '', email: '', phone: '' },
    { name: '', email: '', phone: '' },
  ]);

  // Accommodation State (External delegates only)
  const [needsAccommodation, setNeedsAccommodation] = useState(false);
  const [accommodationCategory, setAccommodationCategory] = useState('HOSTEL'); // 'HOSTEL' | 'HOTEL'
  const [checkInDate, setCheckInDate] = useState('2026-12-18T09:00');
  const [checkOutDate, setCheckOutDate] = useState('2026-12-20T18:00');

  // Payment Verification State
  const [transactionId, setTransactionId] = useState('');
  const [receiptFile, setReceiptFile] = useState(null);
  const [receiptPreview, setReceiptPreview] = useState(null);
  const fileInputRef = useRef(null);

  // Submission & Confirmation State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState('');
  const [confirmedRecord, setConfirmedRecord] = useState(null);

  // Helper: Is current track a team event?
  const isTeamTrack = track === 'INNOQUEST' || track === 'SIM_CRASH';

  // -------------------------------------------------------------
  // CALCULATION ENGINE
  // -------------------------------------------------------------
  const calculateFinancials = () => {
    // 1. Base Fee
    let baseFee = 800;
    if (participantType === 'OC') {
      baseFee = 200;
    } else if (participantType === 'INTERNAL_WITHOUT_LUNCH') {
      baseFee = 300;
    } else if (participantType === 'INTERNAL_WITH_LUNCH') {
      baseFee = 400;
    } else if (participantType === 'EXTERNAL') {
      baseFee = 800;
    }

    // 2. Accommodation Fee
    let accommodationFee = 0;
    let numberOfNights = 0;

    if (participantType === 'EXTERNAL' && needsAccommodation) {
      const inDate = new Date(checkInDate);
      const outDate = new Date(checkOutDate);

      const diffTime = outDate.getTime() - inDate.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      numberOfNights = Math.max(1, isNaN(diffDays) ? 1 : diffDays);

      const ratePerNight =
        accommodationCategory === 'HOTEL' ? HOTEL_RATE_PER_NIGHT : HOSTEL_RATE_PER_NIGHT;
      accommodationFee = ratePerNight * numberOfNights;
    }

    // 3. Grand Total
    const totalAmount = baseFee + accommodationFee;

    return {
      baseFee,
      accommodationFee,
      numberOfNights,
      totalAmount,
    };
  };

  const { baseFee, accommodationFee, numberOfNights, totalAmount } = calculateFinancials();

  // Dynamic Step Validation
  const validateStep1 = () => {
    if (!fullName.trim() || !email.trim() || !phone.trim() || !institution.trim()) {
      setSubmissionError('Please fill in all participant personal & institution details.');
      return false;
    }
    if (isTeamTrack && !teamName.trim()) {
      setSubmissionError('Please provide your official Team Name for InnoQuest / SIM-CRASH.');
      return false;
    }
    setSubmissionError('');
    return true;
  };

  const handleNextToStep2 = (e) => {
    e.preventDefault();
    if (!validateStep1()) return;

    // If external participant, show accommodation step; otherwise jump straight to checkout review
    if (participantType === 'EXTERNAL') {
      setCurrentStep(2);
    } else {
      setNeedsAccommodation(false);
      setCurrentStep(3);
    }
  };

  const handleNextToStep3 = (e) => {
    e.preventDefault();
    setSubmissionError('');
    setCurrentStep(3);
  };

  // Handle Team Member dynamic addition
  const addTeamMember = () => {
    if (teamMembers.length < 3) {
      setTeamMembers([...teamMembers, { name: '', email: '', phone: '' }]);
    }
  };

  const removeTeamMember = (index) => {
    if (teamMembers.length > 1) {
      setTeamMembers(teamMembers.filter((_, idx) => idx !== index));
    }
  };

  const updateTeamMember = (index, field, value) => {
    const updated = [...teamMembers];
    updated[index][field] = value;
    setTeamMembers(updated);
  };

  // Payment Receipt File Handling
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/') && file.type !== 'application/pdf') {
      setSubmissionError('Please upload an image (PNG, JPG, JPEG, WEBP) or PDF of your payment.');
      return;
    }

    setReceiptFile(file);
    setSubmissionError('');

    // Generate local preview if it's an image
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => setReceiptPreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      setReceiptPreview(null);
    }
  };

  // Final Form Submission
  const handleFinalSubmit = async (e) => {
    e.preventDefault();
    setSubmissionError('');

    // Validate Transaction ID / UTR
    const cleanUtr = transactionId.trim().toUpperCase();
    if (!cleanUtr || cleanUtr.length < 8) {
      setSubmissionError('Please enter a valid 12-digit UPI Reference Number / Bank Transaction ID.');
      return;
    }

    if (!receiptFile && !receiptPreview) {
      setSubmissionError('Please upload a screenshot or photo of your successful payment receipt.');
      return;
    }

    setIsSubmitting(true);

    try {
      const credentialId = generateCredentialId();

      // 1. Upload receipt file
      let screenshotUrl = null;
      if (receiptFile) {
        screenshotUrl = await uploadPaymentReceipt(receiptFile, credentialId);
      }

      // 2. Prepare payload
      const payload = {
        credentialId,
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        institution: institution.trim(),
        participantType,
        track,
        teamName: isTeamTrack ? teamName.trim() : null,
        teamMembers: isTeamTrack ? teamMembers.filter((m) => m.name.trim()) : [],
        needsAccommodation: participantType === 'EXTERNAL' ? needsAccommodation : false,
        accommodationCategory:
          participantType === 'EXTERNAL' && needsAccommodation ? accommodationCategory : null,
        checkInDate: participantType === 'EXTERNAL' && needsAccommodation ? checkInDate : null,
        checkOutDate: participantType === 'EXTERNAL' && needsAccommodation ? checkOutDate : null,
        numberOfNights: participantType === 'EXTERNAL' && needsAccommodation ? numberOfNights : 0,
        baseFee,
        accommodationFee,
        totalAmount,
        transactionId: cleanUtr,
        paymentScreenshotUrl: screenshotUrl || receiptPreview,
      };

      // 3. Save to database / local storage
      await saveRegistration(payload);

      // 4. Trigger automated email ticket
      await triggerConfirmationEmail(payload);

      // 5. Complete registration
      setConfirmedRecord(payload);
      setCurrentStep(4);
    } catch (err) {
      console.error('Registration submission failed:', err);
      setSubmissionError('Registration could not be saved. Please check your connection and retry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getParticipantTypeLabel = (type) => {
    switch (type) {
      case 'OC':
        return 'Organizing Committee (₹200)';
      case 'INTERNAL_WITHOUT_LUNCH':
        return 'HITAM Internal - Without Lunch (₹300)';
      case 'INTERNAL_WITH_LUNCH':
        return 'HITAM Internal - With Lunch (₹400)';
      case 'EXTERNAL':
      default:
        return 'External Participant (₹800)';
    }
  };

  const getTrackLabel = (t) => {
    switch (t) {
      case 'FINAL_WORD':
        return 'The Final Word (Solo Elocution & Cross-Examination)';
      case 'INNOQUEST':
        return 'InnoQuest (UN SDG 6m×6m Canvas Prototype • Teams of 3–4)';
      case 'SIM_CRASH':
        return 'SIM-CRASH (Safety State-Machine Hackathon • Teams of 3–4)';
      default:
        return t;
    }
  };

  return (
    <div className="w-full">
      {/* ------------------------------------------------------------- */}
      {/* STEP INDICATOR TRAY                                           */}
      {/* ------------------------------------------------------------- */}
      <div className="flex items-center justify-between gap-2 max-w-2xl mx-auto mb-8 font-mono text-xs">
        {[
          { num: 1, label: 'Details' },
          ...(participantType === 'EXTERNAL' ? [{ num: 2, label: 'Stay & Dates' }] : []),
          { num: 3, label: 'UPI Payment' },
          { num: 4, label: 'Pass Stamped' },
        ].map((step, idx) => {
          const isActive = currentStep === step.num;
          const isPassed = currentStep > step.num;

          return (
            <div key={step.label} className="flex items-center gap-2">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center font-bold transition-all ${
                  isPassed
                    ? 'bg-[#009865] text-[#F0FAF5]'
                    : isActive
                    ? 'bg-[#12231A] text-[#F0FAF5] border-2 border-[#009865] shadow-[2px_2px_0px_#0A130E]'
                    : 'bg-[#12231A] text-[#9EB3A8] border border-[#9EB3A8]/20'
                }`}
              >
                {isPassed ? '✓' : step.num}
              </div>
              <span
                className={`hidden sm:inline-block font-semibold ${
                  isActive ? 'text-[#F0FAF5]' : 'text-[#9EB3A8]'
                }`}
              >
                {step.label}
              </span>
              {idx < (participantType === 'EXTERNAL' ? 3 : 2) && (
                <div className="hidden sm:block w-8 h-[1px] bg-[#9EB3A8]/10 mx-1" />
              )}
            </div>
          );
        })}
      </div>

      {/* Submission Error Banner */}
      {submissionError && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 rounded-xl bg-[#009865]/10 border border-[#009865]/40 text-xs font-mono text-[#F0FAF5] flex items-center gap-2.5"
        >
          <AlertTriangle className="w-4 h-4 text-[#009865] shrink-0" />
          <span>{submissionError}</span>
        </motion.div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* STEP 1: PARTICIPANT & TRACK DETAILS                          */}
      {/* ------------------------------------------------------------- */}
      {currentStep === 1 && (
        <motion.form
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          onSubmit={handleNextToStep2}
          className="space-y-6"
        >
          {/* Section A: Participant Type & Category Selector */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#009865] mb-2 font-bold">
              1. Participant Category & Pricing Tier *
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  id: 'EXTERNAL',
                  title: 'External Participant',
                  fee: '₹800',
                  desc: 'Includes official Delegate Kit, 2-Day Dining & Arena Access',
                },
                {
                  id: 'INTERNAL_WITH_LUNCH',
                  title: 'HITAM Internal (With Lunch)',
                  fee: '₹400',
                  desc: 'Full campus access + Catered lunch both festival days',
                },
                {
                  id: 'INTERNAL_WITHOUT_LUNCH',
                  title: 'HITAM Internal (No Lunch)',
                  fee: '₹300',
                  desc: 'Complete arena competition access & certificate credential',
                },
                {
                  id: 'OC',
                  title: 'Organizing Committee (OC)',
                  fee: '₹200',
                  desc: 'Designated IUCEE-EWB organizing committee credential',
                },
              ].map((tier) => {
                const isSelected = participantType === tier.id;
                return (
                  <div
                    key={tier.id}
                    onClick={() => setParticipantType(tier.id)}
                    className={`clay-inset p-4 !rounded-xl cursor-pointer border transition-all flex flex-col justify-between ${
                      isSelected
                        ? '!border-[#009865] bg-[#12231A]/90 shadow-[2px_2px_0px_#009865]'
                        : 'border-[#9EB3A8]/15 hover:border-[#9EB3A8]/25'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-serif font-bold text-sm text-[#F0FAF5]">
                        {tier.title}
                      </span>
                      <span className="font-mono font-black text-sm text-[#009865]">
                        {tier.fee}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#9EB3A8] font-sans leading-snug">
                      {tier.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section B: Personal Contact Details */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#009865] mb-2 font-bold">
              2. Delegate Identity & Contact Information *
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-[#F0FAF5] mb-1">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#9EB3A8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Vikramaditya Sharma"
                    className="w-full pl-10 pr-4 py-3 rounded-xl clay-inset text-[#F0FAF5] placeholder-[#94A3B8]/40 text-sm focus:outline-none focus:border-[#009865]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-[#F0FAF5] mb-1">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#9EB3A8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vikram@university.edu"
                    className="w-full pl-10 pr-4 py-3 rounded-xl clay-inset text-[#F0FAF5] placeholder-[#94A3B8]/40 text-sm focus:outline-none focus:border-[#009865]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-[#F0FAF5] mb-1">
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
                    className="w-full pl-10 pr-4 py-3 rounded-xl clay-inset text-[#F0FAF5] placeholder-[#94A3B8]/40 text-sm focus:outline-none focus:border-[#009865]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-[#F0FAF5] mb-1">
                  College / Institution Name *
                </label>
                <div className="relative">
                  <School className="w-4 h-4 text-[#9EB3A8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    placeholder="e.g. HITAM Hyderabad / BITS Pilani"
                    className="w-full pl-10 pr-4 py-3 rounded-xl clay-inset text-[#F0FAF5] placeholder-[#94A3B8]/40 text-sm focus:outline-none focus:border-[#009865]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section C: Event Track Selection */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#009865] mb-2 font-bold">
              3. Event Track Selection *
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                {
                  id: 'INNOQUEST',
                  name: 'InnoQuest',
                  badge: 'Teams of 3–4',
                  venue: 'AB Ground Canvas',
                  desc: 'UN SDG engineering prototype arena with 6m×6m floor board.',
                },
                {
                  id: 'FINAL_WORD',
                  name: 'The Final Word',
                  badge: 'Solo Orator',
                  venue: 'F04 / G04 Debate',
                  desc: 'Competitive rhetoric, impromptus & cross-examination.',
                },
                {
                  id: 'SIM_CRASH',
                  name: 'SIM-CRASH',
                  badge: 'Teams of 3–4',
                  venue: 'F09 Hardware Lab',
                  desc: 'Interdisciplinary IoT safety state-machine simulation.',
                },
              ].map((trk) => {
                const isSelected = track === trk.id;
                return (
                  <div
                    key={trk.id}
                    onClick={() => setTrack(trk.id)}
                    className={`clay-inset p-4 !rounded-xl cursor-pointer border transition-all flex flex-col justify-between ${
                      isSelected
                        ? '!border-[#009865] bg-[#12231A]/90 shadow-[2px_2px_0px_#009865]'
                        : 'border-[#9EB3A8]/15 hover:border-[#9EB3A8]/25'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-serif font-bold text-base text-[#F0FAF5]">
                          {trk.name}
                        </span>
                        <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#009865]/15 text-[#009865] font-bold">
                          {trk.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#9EB3A8] font-sans leading-snug mt-1">
                        {trk.desc}
                      </p>
                    </div>
                    <div className="mt-3 font-mono text-[10px] text-[#9EB3A8]/80">
                      Venue: {trk.venue}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section D: Team Members (Conditional for InnoQuest & SIM-CRASH) */}
          {isTeamTrack && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="p-5 rounded-2xl bg-[#12231A] border border-[#009865]/30 space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-serif font-bold text-sm text-[#F0FAF5]">
                    Team Information (Required for {track === 'INNOQUEST' ? 'InnoQuest' : 'SIM-CRASH'})
                  </h4>
                  <p className="text-[11px] text-[#9EB3A8]">
                    Team Leader: <strong>{fullName || 'You (Primary Applicant)'}</strong>. Add 2 to 3 teammates.
                  </p>
                </div>
                <Users className="w-5 h-5 text-[#009865]" />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#F0FAF5] mb-1">
                  Official Team Name *
                </label>
                <input
                  type="text"
                  required
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="e.g. ApexInnovators / GreenMinds"
                  className="w-full px-4 py-2.5 rounded-xl clay-inset text-[#F0FAF5] placeholder-[#94A3B8]/40 text-sm focus:outline-none focus:border-[#009865]"
                />
              </div>

              {/* Teammates List */}
              <div className="space-y-3 pt-2">
                <span className="font-mono text-xs text-[#9EB3A8] block">
                  Teammates (3–4 Total Members):
                </span>
                {teamMembers.map((member, mIdx) => (
                  <div
                    key={mIdx}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center p-2.5 rounded-xl bg-[#12231A]/70 border border-[#9EB3A8]/15"
                  >
                    <div className="sm:col-span-1 text-center font-mono text-xs text-[#009865] font-bold">
                      #{mIdx + 2}
                    </div>
                    <div className="sm:col-span-4">
                      <input
                        type="text"
                        value={member.name}
                        onChange={(e) => updateTeamMember(mIdx, 'name', e.target.value)}
                        placeholder="Teammate Full Name"
                        className="w-full px-3 py-1.5 rounded-lg clay-inset text-xs text-[#F0FAF5] placeholder-[#94A3B8]/40"
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <input
                        type="email"
                        value={member.email}
                        onChange={(e) => updateTeamMember(mIdx, 'email', e.target.value)}
                        placeholder="teammate@college.edu"
                        className="w-full px-3 py-1.5 rounded-lg clay-inset text-xs text-[#F0FAF5] placeholder-[#94A3B8]/40"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <input
                        type="tel"
                        value={member.phone}
                        onChange={(e) => updateTeamMember(mIdx, 'phone', e.target.value)}
                        placeholder="Phone No."
                        className="w-full px-3 py-1.5 rounded-lg clay-inset text-xs text-[#F0FAF5] placeholder-[#94A3B8]/40"
                      />
                    </div>
                    <div className="sm:col-span-1 text-center">
                      {teamMembers.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeTeamMember(mIdx)}
                          className="text-[#9EB3A8] hover:text-[#009865] text-xs p-1"
                          title="Remove teammate"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  </div>
                ))}

                {teamMembers.length < 3 && (
                  <button
                    type="button"
                    onClick={addTeamMember}
                    className="font-mono text-xs text-[#009865] hover:text-[#F0FAF5] inline-flex items-center gap-1 cursor-pointer pt-1"
                  >
                    <span>+ Add Teammate #4</span>
                  </button>
                )}
              </div>
            </motion.div>
          )}

          {/* Continue Action */}
          <div className="pt-4 flex items-center justify-between border-t border-[#9EB3A8]/20">
            <div className="font-mono text-xs text-[#9EB3A8]">
              Estimated Base Fee: <strong className="text-[#009865] text-sm">₹{baseFee}</strong>
            </div>

            <button
              type="submit"
              className="craft-button !py-3 !px-7 text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2"
            >
              <span>
                {participantType === 'EXTERNAL'
                  ? 'Continue to Accommodation →'
                  : 'Proceed to Payment →'}
              </span>
            </button>
          </div>
        </motion.form>
      )}

      {/* ------------------------------------------------------------- */}
      {/* STEP 2: ACCOMMODATION NEEDS & DATE SELECTION (External Only)   */}
      {/* ------------------------------------------------------------- */}
      {currentStep === 2 && (
        <motion.form
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          onSubmit={handleNextToStep3}
          className="space-y-6"
        >
          <div className="flex items-center gap-2 mb-2">
            <Bed className="w-5 h-5 text-[#009865]" />
            <h3 className="font-serif font-black text-xl text-[#F0FAF5]">
              Accommodation & Campus Lodging
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-[#9EB3A8]">
            HITAM Green Campus offers student hostel residency and partner hotel suites for outstation delegates.
          </p>

          {/* Accommodation Toggle */}
          <div className="clay-card !p-5 !rounded-2xl border border-[#9EB3A8]/20">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h4 className="font-serif font-bold text-base text-[#F0FAF5]">
                  Do you require accommodation during the fest?
                </h4>
                <p className="text-xs text-[#9EB3A8]">
                  Select 'Yes' to reserve rooms on or near campus for 18–20 December 2026.
                </p>
              </div>

              <div className="flex items-center gap-2 clay-inset p-1.5 !rounded-xl w-fit">
                <button
                  type="button"
                  onClick={() => setNeedsAccommodation(false)}
                  className={`px-4 py-2 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                    !needsAccommodation
                      ? 'bg-[#12231A] text-[#F0FAF5] font-bold border-2 border-[#009865] shadow-[2px_2px_0px_#0A130E]'
                      : 'text-[#9EB3A8] hover:text-[#F0FAF5]'
                  }`}
                >
                  No, I have stay
                </button>
                <button
                  type="button"
                  onClick={() => setNeedsAccommodation(true)}
                  className={`px-4 py-2 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                    needsAccommodation
                      ? 'bg-[#009865] text-[#F0FAF5] font-bold shadow-[2px_2px_0px_#0A130E]'
                      : 'text-[#9EB3A8] hover:text-[#F0FAF5]'
                  }`}
                >
                  Yes, reserve stay
                </button>
              </div>
            </div>
          </div>

          {/* Conditional Accommodation Options & Date Pickers */}
          {needsAccommodation && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="space-y-5"
            >
              {/* Category Options */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#009865] mb-2 font-bold">
                  Select Accommodation Category
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Option A: Hostel */}
                  <div
                    onClick={() => setAccommodationCategory('HOSTEL')}
                    className={`clay-inset p-5 !rounded-xl cursor-pointer border transition-all ${
                      accommodationCategory === 'HOSTEL'
                        ? '!border-[#009865] bg-[#12231A] shadow-[2px_2px_0px_#009865]'
                        : 'border-[#9EB3A8]/20 hover:border-[#9EB3A8]/25'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-5 h-5 text-[#009865]" />
                        <span className="font-serif font-bold text-base text-[#F0FAF5]">
                          Option A: Standard Hostel
                        </span>
                      </div>
                      <span className="font-mono font-black text-sm text-[#009865]">
                        ₹{HOSTEL_RATE_PER_NIGHT} / night
                      </span>
                    </div>
                    <p className="text-xs text-[#9EB3A8] leading-relaxed">
                      HITAM Campus Student Residency. Shared room (2–3 beds), Wi-Fi, basic amenities, and security.
                    </p>
                  </div>

                  {/* Option B: Premium Hotel */}
                  <div
                    onClick={() => setAccommodationCategory('HOTEL')}
                    className={`clay-inset p-5 !rounded-xl cursor-pointer border transition-all ${
                      accommodationCategory === 'HOTEL'
                        ? '!border-[#009865] bg-[#12231A] shadow-[2px_2px_0px_#009865]'
                        : 'border-[#9EB3A8]/20 hover:border-[#9EB3A8]/25'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Hotel className="w-5 h-5 text-[#009865]" />
                        <span className="font-serif font-bold text-base text-[#F0FAF5]">
                          Option B: Comfort Hotel
                        </span>
                      </div>
                      <span className="font-mono font-black text-sm text-[#009865]">
                        ₹{HOTEL_RATE_PER_NIGHT} / night
                      </span>
                    </div>
                    <p className="text-xs text-[#9EB3A8] leading-relaxed">
                      Partner AC Hotel near campus. Private double occupancy, air conditioning, room dining, and fest transport.
                    </p>
                  </div>
                </div>
              </div>

              {/* Date & Time Check-in / Check-out Schedule */}
              <div className="clay-card !p-5 !rounded-2xl border border-[#9EB3A8]/20">
                <div className="font-mono text-xs text-[#009865] uppercase tracking-wider font-bold mb-3 flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>Check-In & Check-Out Schedule</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-[#F0FAF5] mb-1">
                      Arrival Date & Time (Check-In)
                    </label>
                    <input
                      type="datetime-local"
                      value={checkInDate}
                      onChange={(e) => setCheckInDate(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl clay-inset text-xs sm:text-sm text-[#F0FAF5] focus:outline-none focus:border-[#009865]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#F0FAF5] mb-1">
                      Departure Date & Time (Check-Out)
                    </label>
                    <input
                      type="datetime-local"
                      value={checkOutDate}
                      onChange={(e) => setCheckOutDate(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl clay-inset text-xs sm:text-sm text-[#F0FAF5] focus:outline-none focus:border-[#009865]"
                    />
                  </div>
                </div>

                {/* Live Computed Stay Duration Badge */}
                <div className="mt-4 pt-3 border-t border-[#9EB3A8]/20 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span className="text-[#9EB3A8]">
                    Calculated Duration: <strong className="text-[#F0FAF5]">{numberOfNights} Night{numberOfNights > 1 ? 's' : ''}</strong>
                  </span>
                  <span className="text-[#009865] font-bold">
                    Accommodation Subtotal: ₹{accommodationFee}
                  </span>
                </div>
              </div>
            </motion.div>
          )}

          {/* Navigation Controls */}
          <div className="pt-4 flex items-center justify-between border-t border-[#9EB3A8]/20">
            <button
              type="button"
              onClick={() => setCurrentStep(1)}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#9EB3A8] hover:text-[#F0FAF5] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Details</span>
            </button>

            <button
              type="submit"
              className="craft-button !py-3 !px-7 text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2"
            >
              <span>Review Itemized Invoice & Pay →</span>
            </button>
          </div>
        </motion.form>
      )}

      {/* ------------------------------------------------------------- */}
      {/* STEP 3: LIVE ITEMIZED INVOICE & UPI PAYMENT UPLOAD           */}
      {/* ------------------------------------------------------------- */}
      {currentStep === 3 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="space-y-6"
        >
          {/* Itemized Invoice Display Card */}
          <div className="clay-card !p-6 sm:!p-8 !rounded-2xl border border-[#009865]/40 relative overflow-hidden">
            {/* Stamp Ribbon */}
            <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#009865]/20 border border-[#009865]/50 text-[#009865] font-mono text-[10px] font-bold uppercase tracking-wider">
              Itemized Fest Invoice
            </div>

            <div className="font-mono text-xs uppercase tracking-widest text-[#009865] mb-1 font-bold">
              INNOFIESTA 2026 // SUMMARY INVOICE
            </div>
            <h3 className="font-serif font-black text-2xl text-[#F0FAF5]">
              Order Verification & Checkout
            </h3>
            <p className="text-xs text-[#9EB3A8] mt-0.5 mb-6">
              Registered for: <strong className="text-[#F0FAF5]">{fullName}</strong> ({email}) • {institution}
            </p>

            {/* Line Items Breakdown Table */}
            <div className="space-y-3 font-mono text-xs">
              {/* Line 1: Base Delegate Fee */}
              <div className="flex items-center justify-between pb-2.5 border-b border-[#9EB3A8]/20">
                <div>
                  <div className="text-[#F0FAF5] font-bold">
                    {getParticipantTypeLabel(participantType)}
                  </div>
                  <div className="text-[11px] text-[#9EB3A8] font-sans mt-0.5">
                    Track: {getTrackLabel(track)} {isTeamTrack ? `(Team: ${teamName})` : ''}
                  </div>
                </div>
                <div className="font-bold text-[#F0FAF5] text-sm">
                  ₹{baseFee}
                </div>
              </div>

              {/* Line 2: Accommodation (If Selected) */}
              {needsAccommodation && participantType === 'EXTERNAL' && (
                <div className="flex items-center justify-between pb-2.5 border-b border-[#9EB3A8]/20">
                  <div>
                    <div className="text-[#009865] font-bold">
                      Accommodation: {accommodationCategory === 'HOTEL' ? 'Option B - Comfort Hotel' : 'Option A - Student Hostel'}
                    </div>
                    <div className="text-[11px] text-[#9EB3A8] font-sans mt-0.5">
                      Duration: {numberOfNights} Night{numberOfNights > 1 ? 's' : ''} (₹{accommodationCategory === 'HOTEL' ? HOTEL_RATE_PER_NIGHT : HOSTEL_RATE_PER_NIGHT}/night)
                    </div>
                  </div>
                  <div className="font-bold text-[#009865] text-sm">
                    ₹{accommodationFee}
                  </div>
                </div>
              )}

              {/* Grand Total Line */}
              <div className="flex items-center justify-between pt-2">
                <div className="text-sm font-bold uppercase tracking-wider text-[#009865]">
                  Grand Total Payable
                </div>
                <div className="font-mono font-black text-2xl text-[#009865]">
                  ₹{totalAmount}
                </div>
              </div>
            </div>
          </div>

          {/* Payment Section: College UPI QR + Screenshot & Transaction ID Upload */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left 5 Cols: College UPI QR Display */}
            <div className="lg:col-span-5 w-full">
              <CollegeUpiQr
                amount={totalAmount}
                teamName={isTeamTrack ? teamName : fullName}
                upiId="hitam.iucee@upi"
                collegeName="HITAM - Hyderabad Institute of Technology & Management"
              />
            </div>

            {/* Right 7 Cols: Transaction ID & Receipt Upload Form */}
            <div className="lg:col-span-7 clay-card !p-6 sm:!p-8 !rounded-2xl border border-[#9EB3A8]/20 space-y-5">
              <div className="flex items-center gap-2 border-b border-[#9EB3A8]/20 pb-3">
                <CreditCard className="w-5 h-5 text-[#009865]" />
                <div>
                  <h4 className="font-serif font-bold text-base text-[#F0FAF5]">
                    Verify Payment & Upload Receipt
                  </h4>
                  <p className="text-[11px] text-[#9EB3A8]">
                    Audit checks are performed by the student finance committee.
                  </p>
                </div>
              </div>

              {/* Transaction ID / UTR Input */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#F0FAF5] mb-1.5 font-bold">
                  UPI Transaction ID / 12-Digit UTR Number *
                </label>
                <input
                  type="text"
                  required
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value)}
                  placeholder="e.g. 434982736182 or T241218..."
                  className="w-full px-4 py-3 rounded-xl clay-inset text-sm font-mono tracking-wider text-[#F0FAF5] placeholder-[#94A3B8]/40 focus:outline-none focus:border-[#009865]"
                />
                <span className="text-[10px] text-[#9EB3A8] font-mono mt-1 block">
                  Find this 12-digit number in Google Pay, PhonePe, or Paytm payment receipt details.
                </span>
              </div>

              {/* Payment Screenshot Upload Dropzone */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#F0FAF5] mb-1.5 font-bold">
                  Upload Payment Screenshot / Receipt *
                </label>

                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="clay-inset p-5 !rounded-2xl border-2 border-dashed border-[#9EB3A8]/20 hover:border-[#009865]/60 transition-all cursor-pointer flex flex-col items-center justify-center text-center group"
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*,application/pdf"
                    className="hidden"
                  />

                  {receiptPreview ? (
                    <div className="relative w-full max-w-[200px] flex flex-col items-center">
                      <img
                        src={receiptPreview}
                        alt="Payment screenshot receipt"
                        className="w-full max-h-48 object-contain rounded-lg border border-[#9EB3A8]/25 shadow-md"
                      />
                      <div className="mt-2 text-[11px] font-mono text-[#009865] flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span>Receipt Image Attached</span>
                      </div>
                      <span className="text-[10px] text-[#9EB3A8] underline mt-0.5">
                        Click to change image
                      </span>
                    </div>
                  ) : receiptFile ? (
                    <div className="flex flex-col items-center">
                      <FileCheck className="w-8 h-8 text-[#4CAF3B] mb-2" />
                      <span className="font-mono text-xs text-[#F0FAF5]">
                        {receiptFile.name}
                      </span>
                      <span className="text-[10px] text-[#9EB3A8]">
                        ({Math.round(receiptFile.size / 1024)} KB) • Click to change
                      </span>
                    </div>
                  ) : (
                    <>
                      <div className="w-12 h-12 rounded-full bg-[#12231A] border border-[#9EB3A8]/20 flex items-center justify-center text-[#009865] mb-3 group-hover:scale-105 transition-transform">
                        <Upload className="w-6 h-6" />
                      </div>
                      <span className="font-serif font-bold text-sm text-[#F0FAF5]">
                        Drag and drop or browse screenshot
                      </span>
                      <span className="text-[11px] text-[#9EB3A8] mt-1 font-mono">
                        PNG, JPG, JPEG, WEBP or PDF (Max 5MB)
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="button"
                onClick={handleFinalSubmit}
                disabled={isSubmitting}
                className="w-full craft-button mt-4 !py-4 text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-[#9EB3A8] border-t-transparent rounded-full animate-spin" />
                    <span>Verifying & Generating Stamped Pass...</span>
                  </>
                ) : (
                  <>
                    <Ticket className="w-4 h-4" />
                    <span>Submit Payment Proof & Claim Spot (₹{totalAmount})</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="pt-2 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setCurrentStep(participantType === 'EXTERNAL' ? 2 : 1)}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#9EB3A8] hover:text-[#F0FAF5] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Previous Step</span>
            </button>
          </div>
        </motion.div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* STEP 4: PASS STAMPED & CONFIRMATION RECEIPT                  */}
      {/* ------------------------------------------------------------- */}
      {currentStep === 4 && confirmedRecord && (
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="clay-card !p-8 sm:!p-10 !rounded-3xl border-2 border-[#009865] text-center space-y-6"
        >
          {/* Confirmed Seal Icon */}
          <div className="w-16 h-16 rounded-full bg-[#4CAF3B]/20 border-2 border-[#4CAF3B] flex items-center justify-center text-[#4CAF3B] mx-auto shadow-[2px_2px_0px_#4CAF3B]">
            <CheckCircle className="w-9 h-9" />
          </div>

          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#009865] font-bold">
              Official Credential Reserved // IUCEE-EWB HITAM
            </span>
            <h3 className="font-serif font-black text-2xl sm:text-3xl text-[#F0FAF5] mt-1">
              Soundstage Pass Stamped!
            </h3>
            <p className="text-sm text-[#9EB3A8] max-w-lg mx-auto mt-2">
              Registration recorded for <strong className="text-[#F0FAF5]">{confirmedRecord.fullName}</strong>{' '}
              {confirmedRecord.teamName ? `(Team: ${confirmedRecord.teamName})` : ''} of{' '}
              <strong className="text-[#F0FAF5]">{confirmedRecord.institution}</strong>.
            </p>
          </div>

          {/* Credential Plaque Badge */}
          <div className="inline-block p-4 rounded-2xl clay-inset border border-[#009865]/40 shadow-inner">
            <div className="text-[10px] font-mono text-[#9EB3A8] uppercase tracking-widest">
              OFFICIAL SOUNDSTAGE PASS CREDENTIAL:
            </div>
            <div className="font-mono font-black text-2xl sm:text-3xl text-[#009865] tracking-wider mt-1">
              {confirmedRecord.credentialId}
            </div>
          </div>

          {/* Registration Details Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto text-left font-mono text-xs">
            <div className="clay-inset p-3 rounded-xl">
              <span className="text-[10px] text-[#9EB3A8] block">Track</span>
              <strong className="text-[#F0FAF5] text-[11px] block truncate">
                {confirmedRecord.track}
              </strong>
            </div>

            <div className="clay-inset p-3 rounded-xl">
              <span className="text-[10px] text-[#9EB3A8] block">Amount Paid</span>
              <strong className="text-[#009865] text-[11px] block">
                ₹{confirmedRecord.totalAmount}
              </strong>
            </div>

            <div className="clay-inset p-3 rounded-xl">
              <span className="text-[10px] text-[#9EB3A8] block">Bank UTR / Ref</span>
              <strong className="text-[#F0FAF5] text-[11px] block truncate">
                {confirmedRecord.transactionId}
              </strong>
            </div>

            <div className="clay-inset p-3 rounded-xl">
              <span className="text-[10px] text-[#9EB3A8] block">Audit Status</span>
              <strong className="text-[#009865] text-[11px] block">
                Pending Verification
              </strong>
            </div>
          </div>

          {/* Email Notification Dispatch Banner */}
          <div className="p-4 rounded-xl bg-[#009865]/15 border border-[#009865]/40 max-w-xl mx-auto flex items-center gap-3 text-left">
            <Mail className="w-5 h-5 text-[#009865] shrink-0" />
            <div className="text-xs text-[#F0FAF5] font-sans">
              <strong>Confirmation Email Sent!</strong> A detailed pass confirmation packet with venue schedule, orientation guide, and payment status has been emailed to{' '}
              <span className="text-[#009865] font-mono">{confirmedRecord.email}</span>.
            </div>
          </div>

          {/* Print / Action Buttons */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl clay-inset text-xs font-mono text-[#F0FAF5] hover:border-[#009865] transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#009865]" />
              <span>Print or Save Pass PDF</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setConfirmedRecord(null);
                setCurrentStep(1);
                setTransactionId('');
                setReceiptFile(null);
                setReceiptPreview(null);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#12231A] border border-[#9EB3A8]/20 text-xs font-mono text-[#9EB3A8] hover:text-[#F0FAF5] transition-colors cursor-pointer"
            >
              <span>Register Another Delegate</span>
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
