import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { StageProvider, useStage } from './context/StageContext';
import ErrorBoundary from './components/ErrorBoundary';
import LightRays from './components/ui/LightRays';
import InteractiveHangingLamp from './components/ui/InteractiveHangingLamp';
import Crosshair from './components/ui/Crosshair';
import Navbar from './components/ui/Navbar';
import HeroOverlay from './components/ui/HeroOverlay';
import MonopolySection from './components/ui/MonopolySection';
import FinalWordSection from './components/ui/FinalWordSection';
import SimCrashSection from './components/ui/SimCrashSection';
import MasterSchedule from './components/ui/MasterSchedule';
import AnimatedFooter from './components/ui/AnimatedFooter';
import RegisterPage from './pages/RegisterPage';

function SiteExperience() {
  const { isLampOn } = useStage();
  const [pullProgress, setPullProgress] = useState(0);

  // When dragging the string down, rays become visible and scale up in intensity!
  // When lamp is ON, full intensity is maintained!
  const isRaysActive = isLampOn || pullProgress > 0.04;
  const currentIntensity = isLampOn ? 1 : Math.max(0.25, pullProgress);

  return (
    <main className="relative min-h-screen bg-[#0B0C10] text-[#94A3B8] selection:bg-[#C82038] selection:text-[#FFF1F2] overflow-x-hidden">
      {/* 1. React Bits LightRays Background (Radiates in Innofiesta Brand Color Palette from overhead lamp) */}
      <div
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden transition-opacity duration-700"
        style={{ opacity: isRaysActive ? currentIntensity : 0 }}
      >
        <LightRays
          raysOrigin="top-center"
          useBrandColors={true}
          raysColor="#F04820"
          raysSpeed={0.9}
          lightSpread={0.6}
          rayLength={3.2}
          rayDensity={1.2}
          raySharpness={0.45}
          glow={0.05}
          haze={0.16}
          intensity={0.95}
          saturation={1.3}
          followMouse={true}
          mouseInfluence={0.12}
          cursorShadow={true}
          clickPulse={true}
          className="w-full h-full"
        />
      </div>

      {/* Subtle Ambient Background Gradients */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-30">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-[#F04820]/10 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 w-[30rem] h-[30rem] rounded-full bg-[#C82038]/10 blur-[140px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[28rem] h-[28rem] rounded-full bg-[#0A9574]/8 blur-[130px]" />
      </div>

      {/* 2. Interactive Overhead Hanging Lamp with Draggable Pull String */}
      <ErrorBoundary>
        <InteractiveHangingLamp onPullProgress={setPullProgress} />
      </ErrorBoundary>

      {/* 3. Clean Web UI Content Layer (Revealed when lamp is illuminated!) */}
      <div
        id="main-site"
        className={`relative z-10 w-full transition-all duration-1000 ease-out ${
          isLampOn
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
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Crosshair
        color="#ffffff"
        targetEffect="lock"
        thickness={1}
        opacity={0.85}
        smoothing={0.35}
        showCoordinates
      />
      <StageProvider>
        <Routes>
          <Route path="/" element={<SiteExperience />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<SiteExperience />} />
        </Routes>
      </StageProvider>
    </BrowserRouter>
  );
}
