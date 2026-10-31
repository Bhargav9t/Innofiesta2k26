import React, { useState } from 'react';
import { StageProvider } from './context/StageContext';
import TactileNoise from './components/TactileNoise';
import StageCanvas from './components/canvas/StageCanvas';
import LampPullOverlay from './components/LampPullOverlay';
import Navbar from './components/ui/Navbar';
import HeroOverlay from './components/ui/HeroOverlay';
import EventsBento from './components/ui/EventsBento';
import ScheduleAndFooter from './components/ui/ScheduleAndFooter';

export default function App() {
  // Toggle between GLB model and procedural stop-motion sculpted clay tree
  const [forceProcedural, setForceProcedural] = useState(false);

  return (
    <StageProvider>
      {/* 1. Global Tactile Noise Overlay (feTurbulence 0.85 opacity-[0.04] pointer-events-none) */}
      <TactileNoise />

      {/* Main Soundstage Container */}
      <main className="relative min-h-screen bg-[#0D0E11] text-[#A1A1AA] selection:bg-[#C2410C] selection:text-[#F4F1EA]">
        {/* 2. 3D WebGL Canvas Wrapper with OverheadLamp, EcoDiorama, and CameraRig */}
        <StageCanvas forceProcedural={forceProcedural} />

        {/* 3. Initial Soundstage Banner & Quick Enter (When Lamp is Off) */}
        <LampPullOverlay />

        {/* 4. Persistent Pull-Cord Navbar (Once isCameraSettled is true) */}
        <Navbar
          forceProcedural={forceProcedural}
          setForceProcedural={setForceProcedural}
        />

        {/* 5. Hero Overlay with Mechanical Flip Countdown Timer */}
        <HeroOverlay />

        {/* 6. Event Tracks Bento Grid with Unfolded Blueprint Modal */}
        <EventsBento />

        {/* 7. Schedule Timeline, Prize Pool Spotlight, Register Pass & Footer */}
        <ScheduleAndFooter />
      </main>
    </StageProvider>
  );
}
