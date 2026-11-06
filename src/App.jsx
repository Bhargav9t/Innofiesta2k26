import React from 'react';
import { StageProvider } from './context/StageContext';
import TactileNoise from './components/TactileNoise';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/ui/Navbar';
import HeroOverlay from './components/ui/HeroOverlay';
import MonopolySection from './components/ui/MonopolySection';
import FinalWordSection from './components/ui/FinalWordSection';
import SimCrashSection from './components/ui/SimCrashSection';
import MasterSchedule from './components/ui/MasterSchedule';
import AnimatedFooter from './components/ui/AnimatedFooter';

function SiteExperience() {
  return (
    <>
      {/* 1. Global Subtle Tactile Grain */}
      <TactileNoise />

      {/* Main Container with subtle ambient brand glow */}
      <main className="relative min-h-screen bg-[#0B0C10] text-[#94A3B8] selection:bg-[#C82038] selection:text-[#FFF1F2] overflow-x-hidden">
        {/* Subtle Ambient Background Gradients */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-[#F04820]/10 blur-[120px]" />
          <div className="absolute top-1/3 -right-40 w-[30rem] h-[30rem] rounded-full bg-[#C82038]/10 blur-[140px]" />
          <div className="absolute bottom-1/4 left-1/4 w-[28rem] h-[28rem] rounded-full bg-[#0A9574]/8 blur-[130px]" />
        </div>

        {/* Clean Web UI Content Layer */}
        <div className="relative z-10 w-full">
          <ErrorBoundary>
            <Navbar />
          </ErrorBoundary>
          <ErrorBoundary>
            <HeroOverlay />
          </ErrorBoundary>
          <ErrorBoundary>
            <MonopolySection />
          </ErrorBoundary>
          <ErrorBoundary>
            <FinalWordSection />
          </ErrorBoundary>
          <ErrorBoundary>
            <SimCrashSection />
          </ErrorBoundary>
          <ErrorBoundary>
            <MasterSchedule />
          </ErrorBoundary>
          <ErrorBoundary>
            <AnimatedFooter />
          </ErrorBoundary>
        </div>
      </main>
    </>
  );
}

export default function App() {
  return (
    <StageProvider>
      <SiteExperience />
    </StageProvider>
  );
}
