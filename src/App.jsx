import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { ArrowRight, Ticket, FileText, Download, ExternalLink } from 'lucide-react';
import { StageProvider, useStage } from './context/StageContext';
import ErrorBoundary from './components/ErrorBoundary';
import LightRays from './components/ui/LightRays';
import InteractiveHangingLamp from './components/ui/InteractiveHangingLamp';
import TargetCursor from './components/ui/TargetCursor';
import Navbar from './components/ui/Navbar';
import HeroOverlay from './components/ui/HeroOverlay';
import MonopolySection from './components/ui/MonopolySection';
import FinalWordSection from './components/ui/FinalWordSection';
import SimCrashSection from './components/ui/SimCrashSection';
import MasterSchedule from './components/ui/MasterSchedule';
import AnimatedFooter from './components/ui/AnimatedFooter';
import RegisterPage from './pages/RegisterPage';
import VerifyPage from './pages/VerifyPage';

function SiteExperience() {
  const { isLampOn } = useStage();
  const [pullProgress, setPullProgress] = useState(0);

  // When dragging the string down, rays become visible and scale up in intensity!
  // When lamp is ON, full intensity is maintained!
  const isRaysActive = isLampOn || pullProgress > 0.04;
  const currentIntensity = isLampOn ? 1 : Math.max(0.25, pullProgress);

  return (
    <main className="relative min-h-screen bg-[#0A130E] text-[#9EB3A8] selection:bg-[#009865] selection:text-[#F0FAF5] overflow-x-hidden">
      {/* 1. React Bits LightRays Background (Soft Mint Rays over Deep Pine) */}
      <div
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden transition-opacity duration-700"
        style={{ opacity: isRaysActive ? currentIntensity : 0 }}
      >
        <LightRays
          raysOrigin="top-center"
          useBrandColors={false}
          raysColor="#DDF2EB"
          raysSpeed={0.9}
          lightSpread={0.6}
          rayLength={3.2}
          rayDensity={1.2}
          raySharpness={0.45}
          glow={0.06}
          haze={0.14}
          intensity={0.85}
          saturation={0.9}
          followMouse={true}
          mouseInfluence={0.12}
          cursorShadow={true}
          clickPulse={true}
          className="w-full h-full"
        />
      </div>

      {/* Subtle Ambient Background Gradients */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-30">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-[#F0FAF5]/5 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 w-[30rem] h-[30rem] rounded-full bg-[#009865]/8 blur-[140px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[28rem] h-[28rem] rounded-full bg-[#009865]/5 blur-[130px]" />
      </div>

      {/* 2. Interactive Overhead Hanging Lamp with Draggable Pull String */}
      <ErrorBoundary>
        <InteractiveHangingLamp onPullProgress={setPullProgress} />
      </ErrorBoundary>

      {/* 3. Clean Web UI Content Layer (Revealed when lamp is illuminated!) */}
      <div
        id="main-site"
        className={`relative z-10 w-full transition-all duration-1000 ease-out ${isLampOn
          ? 'opacity-100 pointer-events-auto translate-y-0 scale-100'
          : 'opacity-0 pointer-events-none translate-y-12 scale-[0.98]'
          }`}
      >
        <ErrorBoundary>
          <Navbar />
        </ErrorBoundary>
        <ErrorBoundary>
          <HeroOverlay />
        </ErrorBoundary>
        <div id="events">
          <ErrorBoundary>
            <FinalWordSection />
          </ErrorBoundary>
          <ErrorBoundary>
            <MonopolySection />
          </ErrorBoundary>
          <ErrorBoundary>
            <SimCrashSection />
          </ErrorBoundary>
        </div>

        {/* Single Unified Register CTA directly following Overview of All Events */}
        <section id="register" className="py-16 px-4 sm:px-8 md:px-16 max-w-5xl mx-auto">
          <div className="clay-card !p-8 sm:!p-10 border border-[#009865]/40 text-center space-y-5 shadow-[6px_6px_0px_#0A130E]">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/50 text-amber-200 font-mono text-xs uppercase tracking-widest">
              <Ticket className="w-3.5 h-3.5 text-amber-400" />
              <span>Event Postponed • New Dates TBA</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-black text-[#F0FAF5]">
              Ready to Join <span className="text-[#009865]">INNOFIESTA 2026?</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#9EB3A8] max-w-xl mx-auto font-sans leading-relaxed">
              <strong className="text-amber-300">Note: INNOFIESTA 2026 has been postponed and revised dates will be announced soon.</strong> Existing registrations remain valid — you can still register below for your event (The Final Word, Rolex, or SIM-CRASH).
            </p>
            <div className="pt-2">
              <Link
                to="/register"
                data-cursor-label="Register"
                className="craft-button !py-4 !px-10 text-sm uppercase tracking-wider inline-flex items-center justify-center gap-2.5"
              >
                <span>Register Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        <ErrorBoundary>
          <MasterSchedule />
        </ErrorBoundary>

        {/* Official Participant Brochure Viewer & Download */}
        <section id="brochure" className="py-16 px-4 sm:px-8 md:px-16 max-w-5xl mx-auto">
          <div className="clay-card !p-6 sm:!p-10 border border-[#009865]/40 space-y-6 shadow-[6px_6px_0px_#0A130E]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full clay-pill text-[#009865] font-mono text-xs uppercase tracking-widest border border-[#009865]/30">
                  <FileText className="w-3.5 h-3.5" />
                  <span>Official Event Dossier // PDF</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-serif font-black text-[#F0FAF5]">
                  Official Participant <span className="text-[#009865]">Brochure</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#9EB3A8] max-w-xl font-sans leading-relaxed">
                  Preview the complete INNOFIESTA 2026 event guide, rules, schedule, and venue details below or download a copy.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href="/brochure/INNOFIESTA-2026-Official-Brochure.pdf"
                  download="INNOFIESTA-2026-Official-Brochure.pdf"
                  data-cursor-label="Download"
                  className="craft-button !py-3 !px-6 text-xs uppercase tracking-wider inline-flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </a>
                <a
                  href="/brochure/INNOFIESTA-2026-Official-Brochure.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-label="Open"
                  className="clay-button-secondary !py-3 !px-5 text-xs font-mono uppercase tracking-wider inline-flex items-center gap-2"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open Fullscreen</span>
                </a>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-[#009865]/30 bg-[#0A130E]">
              <iframe
                src="/brochure/INNOFIESTA-2026-Official-Brochure.pdf#view=FitH"
                title="INNOFIESTA 2026 Official Participant Brochure"
                className="w-full h-[460px] sm:h-[640px]"
              />
            </div>

            <p className="text-[11px] font-mono text-[#9EB3A8] text-center">
              On mobile or if the preview doesn&apos;t load inline, use{' '}
              <a
                href="/brochure/INNOFIESTA-2026-Official-Brochure.pdf"
                download="INNOFIESTA-2026-Official-Brochure.pdf"
                className="text-[#22B380] underline underline-offset-4"
              >
                Download PDF
              </a>{' '}
              to view the brochure directly on your device.
            </p>
          </div>
        </section>

        <ErrorBoundary>
          <AnimatedFooter />
        </ErrorBoundary>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <TargetCursor
        targetSelector=".cursor-target, button, a, [role='button'], input, select, textarea, .craft-button, .clay-card"
        cursorColor="#22B380"
        cursorColorOnTarget="#009865"
        spinDuration={2}
        hoverDuration={0.2}
        parallaxOn
        hideDefaultCursor
        size={36}
        cornerSize={12}
        thickness={2.5}
        padding={6}
        matchRadius
        dotSize={4}
        blendMode="normal"
        showLabel
        clickEffect
      />
      <StageProvider>
        <Routes>
          <Route path="/" element={<SiteExperience />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/verify" element={<VerifyPage />} />
          <Route path="/verify/:credentialId" element={<VerifyPage />} />
          <Route path="*" element={<SiteExperience />} />
        </Routes>
      </StageProvider>
    </BrowserRouter>
  );
}
