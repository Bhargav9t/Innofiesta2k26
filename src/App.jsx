import React from 'react';
import { StageProvider, useStage } from './context/StageContext';
import TactileNoise from './components/TactileNoise';
import StageCanvas from './components/canvas/StageCanvas';
import LampPullOverlay from './components/LampPullOverlay';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/ui/Navbar';
import StoryChapterHUD from './components/ui/StoryChapterHUD';
import HeroOverlay from './components/ui/HeroOverlay';
import MonopolySection from './components/ui/MonopolySection';
import FinalWordSection from './components/ui/FinalWordSection';
import SimCrashSection from './components/ui/SimCrashSection';
import MasterSchedule from './components/ui/MasterSchedule';
import AnimatedFooter from './components/ui/AnimatedFooter';

function StageExperience() {
  const { isCameraSettled } = useStage();

  return (
    <>
      {/* 1. Global Tactile Noise Overlay */}
      <TactileNoise />

      {/* Main Soundstage Container */}
      <main className="relative min-h-screen bg-[#0B0C10] text-[#94A3B8] selection:bg-[#C82038] selection:text-[#FFF1F2]">
        {/* 2. 3D WebGL Canvas: Overhead Lamp, MonopolyHouseDiorama, and CameraRig */}
        <ErrorBoundary fallback={<div className="fixed inset-0 bg-[#0B0C10]" />}>
          <StageCanvas />
        </ErrorBoundary>

        {/* 3. Initial Soundstage Hanging Lamp Pull-Cord Overlay (When Lamp is Off) */}
        <LampPullOverlay />

        {/* 4. HTML UI Overlay Layer */}
        <div className={`relative z-10 w-full transition-opacity duration-700 ${isCameraSettled ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
          <ErrorBoundary>
            <Navbar />
          </ErrorBoundary>
          <ErrorBoundary>
            <StoryChapterHUD />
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
      <StageExperience />
    </StageProvider>
  );
}
