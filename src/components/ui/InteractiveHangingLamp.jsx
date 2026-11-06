import React, { useRef, useState, useCallback, useEffect } from 'react';
import gsap from 'gsap';
import { useStage } from '../../context/StageContext';

// Subtle Web Audio mechanical pull-switch sound synthesizer
function playSwitchSound(isTurningOn) {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();

    const now = ctx.currentTime;
    // Dual metallic click: switch contact engage + spring recoil
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc1.type = 'triangle';
    osc2.type = 'sine';

    // Different frequencies for switch ON vs switch OFF
    const baseFreq = isTurningOn ? 850 : 620;
    osc1.frequency.setValueAtTime(baseFreq, now);
    osc1.frequency.exponentialRampToValueAtTime(baseFreq * 0.4, now + 0.045);

    osc2.frequency.setValueAtTime(baseFreq * 1.6, now + 0.02);
    osc2.frequency.exponentialRampToValueAtTime(140, now + 0.055);

    gainNode.gain.setValueAtTime(0.22, now);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.055);

    osc1.connect(gainNode);
    osc2.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now + 0.015);
    osc1.stop(now + 0.055);
    osc2.stop(now + 0.07);

    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 150);
  } catch {
    // Ignore audio permission or context errors
  }
}

export default function InteractiveHangingLamp({ onPullProgress }) {
  const { isLampOn, setIsLampOn } = useStage();

  // DOM Refs for GSAP physics
  const containerRef = useRef(null);
  const lampFixtureRef = useRef(null);
  const pullCordGroupRef = useRef(null);
  const handleRef = useRef(null);
  const chainRef = useRef(null);
  const bulbHaloRef = useRef(null);
  const filamentRef = useRef(null);

  // Drag interaction state
  const isDraggingRef = useRef(false);
  const dragStartYRef = useRef(0);
  const currentDragYRef = useRef(0);
  const dragStartTimeRef = useRef(0);
  const [dragProgress, setDragProgress] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Clean GSAP state on unmount
  useEffect(() => {
    const handleEl = handleRef.current;
    const lampEl = lampFixtureRef.current;
    const chainEl = chainRef.current;
    return () => {
      if (handleEl) gsap.killTweensOf(handleEl);
      if (lampEl) gsap.killTweensOf(lampEl);
      if (chainEl) gsap.killTweensOf(chainEl);
    };
  }, []);

  // -------------------------------------------------------------
  // Pointer Drag Handlers (Touch & Mouse with Rubber-band physics)
  // -------------------------------------------------------------
  const handlePointerDown = useCallback((e) => {
    e.stopPropagation();
    isDraggingRef.current = true;
    dragStartYRef.current = e.clientY;
    dragStartTimeRef.current = Date.now();
    currentDragYRef.current = 0;

    // Capture pointer so drag continues even if mouse moves outside
    try {
      e.target.setPointerCapture?.(e.pointerId);
    } catch {
      // ignore
    }

    // Kill any active recoil animations
    if (handleRef.current) gsap.killTweensOf(handleRef.current);
    if (lampFixtureRef.current) gsap.killTweensOf(lampFixtureRef.current);
    if (chainRef.current) gsap.killTweensOf(chainRef.current);
  }, []);

  const handlePointerMove = useCallback((e) => {
    if (!isDraggingRef.current) return;
    e.stopPropagation();

    const rawDeltaY = Math.max(0, e.clientY - dragStartYRef.current);

    // Logarithmic rubber-band resistance curve
    const maxPull = 90; // max px handle can pull down
    const stretchedY = Math.min(maxPull, Math.log1p(rawDeltaY * 0.05) * 44);
    currentDragYRef.current = stretchedY;

    const progress = Math.min(1, stretchedY / 50);
    setDragProgress(progress);
    onPullProgress?.(progress);

    // Move handle down
    if (handleRef.current) {
      handleRef.current.style.transform = `translateY(${stretchedY}px)`;
    }

    // Stretch the chain line
    if (chainRef.current) {
      const scaleY = 1 + stretchedY / 120;
      chainRef.current.style.transform = `scaleY(${scaleY})`;
    }

    // Tilt the lamp fixture toward the pull string (string is on the right)
    if (lampFixtureRef.current) {
      const tiltDeg = progress * 3.8;
      lampFixtureRef.current.style.transform = `rotate(${tiltDeg}deg)`;
    }

    // As user drags string down, filament intensifies and blazes
    if (filamentRef.current) {
      const glowScale = isLampOn ? 1 : progress;
      filamentRef.current.style.filter = `drop-shadow(0 0 ${12 + glowScale * 25}px rgba(240, 72, 32, ${0.4 + glowScale * 0.6}))`;
    }
  }, [isLampOn, onPullProgress]);

  const handlePointerUp = useCallback((e) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;

    try {
      e.target.releasePointerCapture?.(e.pointerId);
    } catch {
      // ignore
    }

    const stretchedY = currentDragYRef.current;
    const duration = Date.now() - dragStartTimeRef.current;
    // Considered a trigger if pulled > 26px OR quick tap/click (< 250ms)
    const isTrigger = stretchedY > 26 || duration < 250;

    if (isTrigger) {
      const nextState = !isLampOn;
      setIsLampOn(nextState);
      playSwitchSound(nextState);
    }

    // 1. Elastic snap-back recoil for cord handle
    if (handleRef.current) {
      gsap.to(handleRef.current, {
        y: 0,
        duration: 1.2,
        ease: 'elastic.out(1.25, 0.28)',
        onUpdate: function () {
          const currentY = gsap.getProperty(handleRef.current, 'y');
          const p = Math.max(0, currentY / 50);
          setDragProgress(p);
          onPullProgress?.(p);
        },
        onComplete: () => {
          setDragProgress(0);
          onPullProgress?.(0);
          currentDragYRef.current = 0;
        },
      });
    }

    // 2. Elastic recoil for chain stretch
    if (chainRef.current) {
      gsap.to(chainRef.current, {
        scaleY: 1,
        duration: 1.2,
        ease: 'elastic.out(1.25, 0.28)',
      });
    }

    // 3. Damped pendulum sway for lamp shade
    if (lampFixtureRef.current) {
      gsap.to(lampFixtureRef.current, {
        rotation: 0,
        duration: 2.2,
        ease: 'elastic.out(1.1, 0.18)',
      });
    }
  }, [isLampOn, onPullProgress, setIsLampOn]);

  const handleDirectClick = useCallback((e) => {
    e.stopPropagation();
    if (isDraggingRef.current) return;
    const nextState = !isLampOn;
    setIsLampOn(nextState);
    playSwitchSound(nextState);

    // Bounce handle briefly
    if (handleRef.current) {
      gsap.fromTo(
        handleRef.current,
        { y: 22 },
        { y: 0, duration: 1.0, ease: 'elastic.out(1.2, 0.3)' }
      );
    }
    if (chainRef.current) {
      gsap.fromTo(
        chainRef.current,
        { scaleY: 1.25 },
        { scaleY: 1, duration: 1.0, ease: 'elastic.out(1.2, 0.3)' }
      );
    }
  }, [isLampOn, setIsLampOn]);

  // Overall luminosity
  const isLit = isLampOn || dragProgress > 0.1;

  return (
    <div
      ref={containerRef}
      className={`top-0 left-0 right-0 flex flex-col items-center pointer-events-none select-none overflow-visible transition-all duration-700 ${
        isLampOn ? 'absolute z-30' : 'fixed inset-0 z-40'
      }`}
      aria-label="Overhead Lamp with Draggable String"
    >
      {/* Ceiling canopy mount */}
      <div className="w-12 h-2.5 bg-[#181922] border-b border-[#2E3245] rounded-b-md shadow-md z-30" />

      {/* Main Lamp Fixture Assembly (Swings like a pendulum from top) */}
      <div
        ref={lampFixtureRef}
        className="relative flex flex-col items-center origin-top transition-transform ease-out"
        style={{ transformOrigin: '50% 0px' }}
      >
        {/* Heavy Black Braided Power Cable (from ceiling to socket) */}
        <div
          className={`w-1.5 bg-gradient-to-r from-[#12131A] via-[#2A2D3C] to-[#12131A] shadow-inner transition-all duration-700 ease-out ${
            isLampOn
              ? 'h-10 sm:h-14 md:h-16'
              : 'h-[16vh] sm:h-[20vh] md:h-[22vh]'
          }`}
        />

        {/* Industrial Lamp Shade & Hardware Canvas */}
        <div className="relative flex items-center justify-center -mt-1">
          <svg
            className="w-[260px] sm:w-[340px] md:w-[400px] h-[140px] sm:h-[160px] md:h-[175px] overflow-visible drop-shadow-[0_15px_30px_rgba(0,0,0,0.85)]"
            viewBox="0 0 420 175"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Lamp Shade Exterior Gradient: Deep Matte Noir Charcoal */}
              <linearGradient id="shadeExteriorGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#14151C" />
                <stop offset="35%" stopColor="#252836" />
                <stop offset="70%" stopColor="#1C1D27" />
                <stop offset="100%" stopColor="#0F1015" />
              </linearGradient>

              {/* Polished Chrome Shade Lip Rim */}
              <linearGradient id="chromeRimGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#4B5563" />
                <stop offset="25%" stopColor="#CBD5E1" />
                <stop offset="50%" stopColor="#94A3B8" />
                <stop offset="75%" stopColor="#E2E8F0" />
                <stop offset="100%" stopColor="#374151" />
              </linearGradient>

              {/* Socket Knurled Collar Brass Accent */}
              <linearGradient id="brassCollarGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#9F1239" />
                <stop offset="50%" stopColor="#F04820" />
                <stop offset="100%" stopColor="#C82038" />
              </linearGradient>

              {/* Interior Reflector Mirror Gradient */}
              <linearGradient id="interiorReflectorGrad" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor={isLit ? '#FFFBEB' : '#334155'}
                  stopOpacity="0.9"
                />
                <stop
                  offset="100%"
                  stopColor={isLit ? '#F04820' : '#1E293B'}
                  stopOpacity="0.4"
                />
              </linearGradient>

              {/* Glowing Filament Filter */}
              <filter id="filamentGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation={isLit ? '4.5' : '1'} result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* 1. Turned Metal Socket Collar with cooling ridges */}
            <rect x="195" y="8" width="30" height="24" rx="3" fill="#1C1E29" stroke="#2C3042" strokeWidth="1.5" />
            <line x1="195" y1="15" x2="225" y2="15" stroke="#3E445B" strokeWidth="1" />
            <line x1="195" y1="23" x2="225" y2="23" stroke="#3E445B" strokeWidth="1" />

            {/* Socket Knurled Accent Ring */}
            <rect x="193" y="28" width="34" height="5" rx="2" fill="url(#brassCollarGrad)" />

            {/* 2. Horizontal Cast Support Bracket Arm for Pull-Cord Eyelet Guide */}
            <path
              d="M 225 20 L 322 20 Q 328 20 328 28 L 328 34"
              stroke="#2E3347"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />
            {/* Guide eyelet ring where pull string drops */}
            <circle cx="328" cy="36" r="4.5" stroke="url(#chromeRimGrad)" strokeWidth="2" fill="#0B0C10" />

            {/* 3. Wide Flared Industrial Cone Lamp Shade */}
            <path
              d="M 185 33 L 235 33 L 360 108 C 360 108 210 120 60 108 Z"
              fill="url(#shadeExteriorGrad)"
              stroke="#2E3347"
              strokeWidth="1.5"
            />

            {/* Subtle Ben-Day Industrial Ridge Lines on Shade Exterior */}
            <path d="M 198 33 L 115 109" stroke="#282C3D" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
            <path d="M 222 33 L 305 109" stroke="#282C3D" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />

            {/* Polished Chrome Lip Rim around Brim */}
            <ellipse cx="210" cy="108" rx="150" ry="12" fill="none" stroke="url(#chromeRimGrad)" strokeWidth="3" />

            {/* Interior Reflector Mirror Cavity */}
            <ellipse
              cx="210"
              cy="108"
              rx="146"
              ry="10"
              fill="url(#interiorReflectorGrad)"
              className="transition-colors duration-300"
            />

            {/* 4. Optical Glass Lightbulb Dome */}
            <g
              className="cursor-pointer pointer-events-auto"
              onClick={handleDirectClick}
            >
              {/* Glass Envelope */}
              <ellipse
                cx="210"
                cy="116"
                rx="25"
                ry="21"
                fill={isLit ? 'rgba(255, 241, 242, 0.25)' : 'rgba(255, 255, 255, 0.08)'}
                stroke={isLit ? 'rgba(240, 72, 32, 0.8)' : 'rgba(148, 163, 184, 0.3)'}
                strokeWidth="1.5"
                className="transition-all duration-300"
              />

              {/* Glowing Tungsten Filament Coil */}
              <path
                ref={filamentRef}
                d="M 200 110 Q 205 124 210 110 Q 215 124 220 110"
                stroke={isLit ? '#FFF1F2' : '#92400E'}
                strokeWidth="2.8"
                strokeLinecap="round"
                fill="none"
                filter="url(#filamentGlow)"
                className="transition-colors duration-200"
              />

              {/* Filament Support Leads */}
              <line x1="200" y1="104" x2="200" y2="110" stroke="#64748B" strokeWidth="1.2" />
              <line x1="220" y1="104" x2="220" y2="110" stroke="#64748B" strokeWidth="1.2" />

              {/* Blazing Center Hotspot when Lit */}
              {isLit && (
                <circle
                  cx="210"
                  cy="114"
                  r="6"
                  fill="#FFFBEB"
                  filter="drop-shadow(0 0 16px #F04820)"
                />
              )}
            </g>
          </svg>

          {/* 5. Volumetric Light Cone & Spotlight Bloom when Light is ON */}
          {isLit && (
            <div
              ref={bulbHaloRef}
              className="absolute top-[95px] left-1/2 -translate-x-1/2 pointer-events-none transition-opacity duration-300"
              style={{
                opacity: isLampOn ? 1 : Math.max(0.2, dragProgress),
              }}
            >
              {/* Radial Bulb Flare Core */}
              <div className="w-52 h-32 -mt-8 rounded-full bg-gradient-to-b from-[#F04820]/45 via-[#C82038]/20 to-transparent blur-2xl" />

              {/* Downward Projecting Atmospheric Light Beams */}
              <div
                className="w-[380px] sm:w-[560px] h-[440px] -mt-14 mx-auto opacity-75"
                style={{
                  background:
                    'conic-gradient(from 180deg at 50% 0%, transparent 72deg, rgba(240, 72, 32, 0.16) 86deg, rgba(255, 237, 213, 0.24) 90deg, rgba(200, 32, 56, 0.16) 94deg, transparent 108deg)',
                  filter: 'blur(16px)',
                  maskImage:
                    'linear-gradient(to bottom, black 15%, transparent 95%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, black 15%, transparent 95%)',
                }}
              />
            </div>
          )}

          {/* ------------------------------------------------------------- */}
          {/* 6. INTERACTIVE DRAGGABLE PULL-STRING (CABLE, BEADS & HANDLE) */}
          {/* Positioned under right eyelet ring (x=328 in 420px SVG = 78%) */}
          {/* ------------------------------------------------------------- */}
          <div
            ref={pullCordGroupRef}
            className="absolute top-[34px] left-[77.5%] sm:left-[78%] z-40 pointer-events-auto flex flex-col items-center select-none"
            style={{ touchAction: 'none' }}
          >
            {/* Dynamic Ball-Chain Suspension Line */}
            <div
              ref={chainRef}
              className="flex flex-col items-center origin-top w-2"
              style={{ transformOrigin: '50% 0px' }}
            >
              {/* Chrome Bead Chain (Metallic Spheres) */}
              <div className="w-[1.5px] h-20 sm:h-24 bg-gradient-to-b from-[#CBD5E1] via-[#94A3B8] to-[#475569] shadow-sm relative flex flex-col justify-between py-1">
                {Array.from({ length: 8 }).map((_, i) => (
                  <span
                    key={i}
                    className="w-1.5 h-1.5 rounded-full bg-gradient-to-tr from-[#64748B] via-[#E2E8F0] to-[#FFFFFF] shadow-[0_1px_2px_rgba(0,0,0,0.6)] self-center -my-0.5"
                  />
                ))}
              </div>
            </div>

            {/* Draggable Weighted Pull Handle & Hit Zone */}
            <div
              ref={handleRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onClick={handleDirectClick}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="relative -mt-1 flex flex-col items-center cursor-grab active:cursor-grabbing group p-3 -m-3 touch-none"
              title="Drag down or click to illuminate"
              role="button"
              tabIndex={0}
              aria-label={isLampOn ? 'Turn light off' : 'Drag down to turn light on'}
            >
              {/* Eyelet Connector Ring */}
              <div className="w-2.5 h-2.5 rounded-full border-2 border-[#CBD5E1] bg-[#1E293B]" />

              {/* Heavy Turned Brass / Charcoal Metal Weighted Cylinder */}
              <div className="w-3.5 h-8 bg-gradient-to-r from-[#1E222D] via-[#42485C] to-[#1E222D] border border-[#64748B]/60 rounded-sm shadow-[0_3px_6px_rgba(0,0,0,0.8)] flex flex-col justify-around py-1 my-0.5 group-hover:border-[#F04820] transition-colors">
                <div className="w-full h-[1px] bg-[#94A3B8]/40" />
                <div className="w-full h-[1px] bg-[#94A3B8]/40" />
                <div className="w-full h-[1px] bg-[#94A3B8]/40" />
              </div>

              {/* Bottom Polished Chrome Weighted Bead */}
              <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-[#334155] via-[#E2E8F0] to-[#FFFFFF] shadow-[0_4px_8px_rgba(0,0,0,0.7)] group-hover:shadow-[0_0_12px_rgba(240,72,32,0.8)] transition-all" />

              {/* Floating Tactile Helper Prompter */}
              <div
                className={`absolute left-8 top-1/2 -translate-y-1/2 whitespace-nowrap pointer-events-none transition-all duration-300 ${
                  isHovered || dragProgress > 0 || !isLampOn
                    ? 'opacity-100 translate-x-0'
                    : 'opacity-70 sm:opacity-40 translate-x-1'
                }`}
              >
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0B0C10]/95 border border-[#C82038]/60 shadow-[3px_3px_0px_#0B0C10] backdrop-blur-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F04820] animate-pulse" />
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#F8FAFC]">
                    {dragProgress > 0.4
                      ? 'RELEASE TO IGNITE!'
                      : isLampOn
                      ? 'PULL TO TOGGLE'
                      : 'DRAG STRING ↓'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Intro Mode Prompter & Title Card (Displayed during Intro before illumination) */}
        {!isLampOn && (
          <div
            className="mt-6 sm:mt-8 flex flex-col items-center gap-3.5 text-center px-4 pointer-events-auto cursor-pointer group max-w-lg transition-all duration-700"
            onClick={handleDirectClick}
          >
            {/* College & Fest Badging */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14131B]/95 border border-[#C82038]/50 shadow-[3px_3px_0px_#0B0C10] backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#F04820] animate-ping" />
              <span className="font-mono text-[10px] sm:text-xs text-[#0A9574] tracking-widest uppercase font-semibold">
                HITAM • IUCEE-EWB
              </span>
            </div>

            {/* Title Wordmark */}
            <h1 className="font-serif font-black text-3xl sm:text-5xl md:text-6xl text-[#F8FAFC] tracking-tight leading-none drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
              INNO<span className="bg-gradient-to-r from-[#F04820] via-[#C82038] to-[#9F1239] bg-clip-text text-transparent">FIESTA</span> <span className="text-[#0A9574]">2026</span>
            </h1>

            {/* Tagline */}
            <p className="font-mono text-xs sm:text-sm text-[#94A3B8] tracking-widest uppercase">
              Where Ideas Get Real.
            </p>

            {/* Glowing Interactive Pull Action Callout */}
            <div className="mt-2 inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-gradient-to-r from-[#F04820] to-[#C82038] text-[#FFF1F2] font-mono text-xs sm:text-sm font-bold uppercase tracking-widest shadow-[0_0_30px_rgba(240,72,32,0.5)] group-hover:shadow-[0_0_45px_rgba(240,72,32,0.85)] group-hover:scale-105 active:scale-95 transition-all">
              <span className="animate-bounce text-sm">↓</span>
              <span>
                {dragProgress > 0.35
                  ? 'RELEASE STRING TO IGNITE!'
                  : 'PULL CORD OR CLICK TO ENTER'}
              </span>
              <span className="animate-bounce text-sm">↓</span>
            </div>

            <p className="font-mono text-[10px] text-[#94A3B8]/70 tracking-wider">
              [ Drag the brass string down or click anywhere to illuminate ]
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
