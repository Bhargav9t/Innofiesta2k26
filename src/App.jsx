import React, { useState } from 'react';
import { StageProvider, useStage } from './context/StageContext';
import TactileNoise from './components/TactileNoise';
import StageCanvas from './components/canvas/StageCanvas';
import LampPullOverlay from './components/LampPullOverlay';
import Navbar from './components/ui/Navbar';
import StoryChapterHUD from './components/ui/StoryChapterHUD';
import HeroOverlay from './components/ui/HeroOverlay';
import MonopolySection from './components/ui/MonopolySection';
import FinalWordSection from './components/ui/FinalWordSection';
import SimCrashSection from './components/ui/SimCrashSection';
import MasterSchedule from './components/ui/MasterSchedule';

function StageExperience() {
  const { isCameraSettled } = useStage();
  const [forceProcedural, setForceProcedural] = useState(false);

  return (
    <>
      {/* 1. Global Tactile Noise Overlay */}
      <TactileNoise />

      {/* Main Soundstage Container */}
      <main className="relative min-h-screen bg-[#0D0E11] text-[#A1A1AA] selection:bg-[#C2410C] selection:text-[#F4F1EA]">
        {/* 2. 3D WebGL Canvas: Overhead Lamp, MonopolyHouseDiorama, and CameraRig */}
        <StageCanvas forceProcedural={forceProcedural} />

        {/* 3. Initial Soundstage Hanging Lamp Pull-Cord Overlay (When Lamp is Off) */}
        <LampPullOverlay />

        {/* 4. HTML UI Overlay Layer: ONLY rendered once the camera pan settles down to the diorama! */}
        {isCameraSettled && (
          <div className="relative z-10 w-full animate-fade-in">
            <Navbar
              forceProcedural={forceProcedural}
              setForceProcedural={setForceProcedural}
            />
            <StoryChapterHUD />
            <HeroOverlay />
            <MonopolySection />
            <FinalWordSection />
            <SimCrashSection />
            <MasterSchedule />
          </div>
        )}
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
