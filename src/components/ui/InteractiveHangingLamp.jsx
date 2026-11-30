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

    const baseFreq = isTurningOn ? 850 : 620;
    osc1.frequency.setValueAtTime(baseFreq, now);
    osc1.frequency.exponentialRampToValueAtTime(baseFreq * 0.4, now + 0.045);

    osc2.frequency.setValueAtTime(baseFreq * 1.6, now + 0.02);
    osc2.frequency.exponentialRampToValueAtTime(140, now + 0.055);

    gainNode.gain.setValueAtTime(0.25, now);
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

    try {
      e.target.setPointerCapture?.(e.pointerId);
    } catch {
      // ignore
    }

    if (handleRef.current) gsap.killTweensOf(handleRef.current);
    if (lampFixtureRef.current) gsap.killTweensOf(lampFixtureRef.current);
    if (chainRef.current) gsap.killTweensOf(chainRef.current);
  }, []);

  const handlePointerMove = useCallback((e) => {
    if (!isDraggingRef.current) return;
    e.stopPropagation();

    const rawDeltaY = Math.max(0, e.clientY - dragStartYRef.current);

    // Logarithmic rubber-band resistance curve
    const maxPull = 120;
    const stretchedY = Math.min(maxPull, Math.log1p(rawDeltaY * 0.05) * 52);
    currentDragYRef.current = stretchedY;

    const progress = Math.min(1, stretchedY / 55);
    setDragProgress(progress);
    onPullProgress?.(progress);

    if (handleRef.current) {
      handleRef.current.style.transform = `translateY(${stretchedY}px)`;
    }

    if (chainRef.current) {
      const scaleY = 1 + stretchedY / 130;
      chainRef.current.style.transform = `scaleY(${scaleY})`;
    }

    if (lampFixtureRef.current) {
      const tiltDeg = progress * 4.2;
      lampFixtureRef.current.style.transform = `rotate(${tiltDeg}deg)`;
    }

    if (filamentRef.current) {
      filamentRef.current.style.filter = `drop-shadow(0 0 ${16 + progress * 35}px rgba(0, 152, 101, ${0.4 + progress * 0.6}))`;
    }
  }, [onPullProgress]);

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
    const isTrigger = stretchedY > 28 || duration < 250;

    if (isTrigger) {
      if (handleRef.current) {
        gsap.to(handleRef.current, {
          y: 0,
          duration: 0.8,
          ease: 'elastic.out(1.25, 0.28)',
          onComplete: () => {
            setDragProgress(0);
            onPullProgress?.(0);
            currentDragYRef.current = 0;
          },
        });
      }
      if (chainRef.current) {
        gsap.to(chainRef.current, { scaleY: 1, duration: 0.8, ease: 'elastic.out(1.25, 0.28)' });
      }
      if (lampFixtureRef.current) {
        gsap.to(lampFixtureRef.current, { rotation: 0, duration: 1.5, ease: 'elastic.out(1.1, 0.18)' });
      }

      if (!isLampOn) {
        setIsLampOn(true);
        playSwitchSound(true);
      }
      // A pull always scrolls to the main site. The site is already
      // revealed, so pulling the lamp again just navigates — it must
      // never hide the site again.
      setTimeout(() => {
        const target = document.getElementById('main-site');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 280);
      return;
    }

    // Snap-back recoil for cord handle if not triggered
    if (handleRef.current) {
      gsap.to(handleRef.current, {
        y: 0,
        duration: 1.2,
        ease: 'elastic.out(1.25, 0.28)',
        onUpdate: function () {
          const currentY = gsap.getProperty(handleRef.current, 'y');
          const p = Math.max(0, currentY / 55);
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

    if (chainRef.current) {
      gsap.to(chainRef.current, {
        scaleY: 1,
        duration: 1.2,
        ease: 'elastic.out(1.25, 0.28)',
      });
    }

    if (lampFixtureRef.current) {
      gsap.to(lampFixtureRef.current, {
        rotation: 0,
        duration: 2.2,
        ease: 'elastic.out(1.1, 0.18)',
      });
    }
  }, [onPullProgress, setIsLampOn, isLampOn]);

  const handleDirectClick = useCallback((e) => {
    e.stopPropagation();
    if (isDraggingRef.current) return;
    if (!isLampOn) {
      setIsLampOn(true);
      playSwitchSound(true);
      setTimeout(() => {
        const target = document.getElementById('main-site');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 280);
    } else {
      const target = document.getElementById('main-site');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [isLampOn, setIsLampOn]);

  const isLit = isLampOn || dragProgress > 0.08;

  // Keyboard access: the pull handle is focusable (role="button",
  // tabIndex={0}) but had no key handler, so keyboard users could not
  // operate it. Enter/Space now do the same as a click: reveal (if
  // needed) and scroll to the main site.
  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleDirectClick(e);
    }
  }, [handleDirectClick]);

  return (
    <section
      id="lamp-stage"
      ref={containerRef}
      className={`relative w-full flex flex-col items-center justify-start pointer-events-none select-none overflow-x-hidden z-20 transition-all duration-700 ${
        isLampOn ? 'pt-2 pb-2' : 'min-h-[85vh] sm:min-h-screen pt-2 sm:pt-4 pb-12'
      }`}
      aria-label="Overhead Lamp Intro with Draggable String"
    >
      {/* Ceiling canopy mount */}
      <div className="w-20 h-3.5 bg-[#12231A] border-b border-[#9EB3A8]/20 rounded-b-lg shadow-xl z-30 shrink-0" />

      {/* Main Lamp Fixture Assembly */}
      <div
        ref={lampFixtureRef}
        className="relative flex flex-col items-center origin-top transition-transform ease-out shrink-0"
        style={{ transformOrigin: '50% 0px' }}
      >
        {/* Heavy Power Cable */}
        <div className={`w-2 bg-gradient-to-r from-[#0A130E] via-[#12231A] to-[#0A130E] shadow-inner transition-all duration-700 ${
          isLampOn ? 'h-[60px]' : 'h-[12vh] sm:h-[15vh] md:h-[18vh]'
        }`} />

        {/* Industrial Lamp Shade & Hardware Canvas */}
        <div className="relative flex items-center justify-center -mt-1">
          <svg
            className="w-[320px] sm:w-[460px] md:w-[560px] lg:w-[620px] h-[190px] sm:h-[240px] md:h-[280px] lg:h-[300px] overflow-visible drop-shadow-[0_25px_50px_rgba(10,19,14,0.95)]"
            viewBox="0 0 540 240"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Lamp Shade Exterior Gradient: Deep Wine Surface */}
              <linearGradient id="shadeExteriorGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#0A130E" />
                <stop offset="35%" stopColor="#12231A" />
                <stop offset="70%" stopColor="#12231A" />
                <stop offset="100%" stopColor="#0A130E" />
              </linearGradient>

              {/* Dusty Rose Shade Lip Rim */}
              <linearGradient id="chromeRimGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#12231A" />
                <stop offset="25%" stopColor="#9EB3A8" />
                <stop offset="50%" stopColor="#F0FAF5" />
                <stop offset="75%" stopColor="#9EB3A8" />
                <stop offset="100%" stopColor="#12231A" />
              </linearGradient>

              {/* Socket Collar Accent */}
              <linearGradient id="brassCollarGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#F0FAF5" />
                <stop offset="50%" stopColor="#009865" />
                <stop offset="100%" stopColor="#F0FAF5" />
              </linearGradient>

              {/* Interior Reflector Mirror Gradient */}
              <linearGradient id="interiorReflectorGrad" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor={isLit ? '#F0FAF5' : '#12231A'}
                  stopOpacity="0.9"
                />
                <stop
                  offset="100%"
                  stopColor={isLit ? '#009865' : '#0A130E'}
                  stopOpacity="0.5"
                />
              </linearGradient>

              {/* Glowing Filament Filter: Terracotta Core with Cream Halo */}
              <filter id="filamentGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation={isLit ? '6' : '1.5'} result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* 1. Turned Metal Socket Collar with cooling ridges */}
            <rect x="248" y="10" width="44" height="32" rx="4" fill="#12231A" stroke="#9EB3A8" strokeOpacity="0.3" strokeWidth="2" />
            <line x1="248" y1="18" x2="292" y2="18" stroke="#9EB3A8" strokeOpacity="0.25" strokeWidth="1.5" />
            <line x1="248" y1="28" x2="292" y2="28" stroke="#9EB3A8" strokeOpacity="0.25" strokeWidth="1.5" />

            {/* Socket Accent Ring */}
            <rect x="244" y="38" width="52" height="7" rx="2.5" fill="url(#brassCollarGrad)" />

            {/* 2. Horizontal Cast Support Bracket Arm for Pull-Cord Guide */}
            <path
              d="M 292 26 L 420 26 Q 430 26 430 36 L 430 46"
              stroke="#9EB3A8"
              strokeOpacity="0.4"
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
            />
            {/* Guide eyelet ring */}
            <circle cx="430" cy="48" r="6" stroke="url(#chromeRimGrad)" strokeWidth="3" fill="#0A130E" />

            {/* 3. Wide Flared Lamp Shade */}
            <path
              d="M 235 44 L 305 44 L 490 148 C 490 148 270 165 50 148 Z"
              fill="url(#shadeExteriorGrad)"
              stroke="#9EB3A8"
              strokeOpacity="0.25"
              strokeWidth="2"
            />

            {/* Ben-Day Ridge Lines on Shade */}
            <path d="M 252 44 L 120 149" stroke="#9EB3A8" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.2" />
            <path d="M 288 44 L 420 149" stroke="#9EB3A8" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.2" />

            {/* Lip Rim around Brim */}
            <ellipse cx="270" cy="148" rx="220" ry="16" fill="none" stroke="url(#chromeRimGrad)" strokeWidth="4" />

            {/* Interior Reflector Mirror Cavity */}
            <ellipse
              cx="270"
              cy="148"
              rx="214"
              ry="13"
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
                cx="270"
                cy="158"
                rx="36"
                ry="30"
                fill={isLit ? 'rgba(0, 152, 101, 0.15)' : 'rgba(158, 179, 168, 0.05)'}
                stroke={isLit ? 'rgba(0, 152, 101, 0.95)' : 'rgba(158, 179, 168, 0.35)'}
                strokeWidth="2"
                className="transition-all duration-300"
              />

              {/* Glowing Filament: Terracotta core */}
              <path
                ref={filamentRef}
                d="M 256 150 Q 263 170 270 150 Q 277 170 284 150"
                stroke={isLit ? '#009865' : '#9EB3A8'}
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
                filter="url(#filamentGlow)"
                className="transition-colors duration-200"
              />

              {/* Filament Support Leads */}
              <line x1="256" y1="142" x2="256" y2="150" stroke="#9EB3A8" strokeOpacity="0.4" strokeWidth="1.5" />
              <line x1="284" y1="142" x2="284" y2="150" stroke="#9EB3A8" strokeOpacity="0.4" strokeWidth="1.5" />

              {/* Center Hotspot: Cream core with Terracotta aura */}
              {isLit && (
                <circle
                  cx="270"
                  cy="156"
                  r="8"
                  fill="#F0FAF5"
                  filter="drop-shadow(0 0 20px #009865)"
                />
              )}
            </g>
          </svg>

          {/* 5. Soft Cream Halo under the lamp when lit */}
          {isLit && (
            <div
              ref={bulbHaloRef}
              className="absolute top-[135px] left-1/2 -translate-x-1/2 pointer-events-none transition-opacity duration-300"
              style={{
                opacity: Math.max(0.3, dragProgress),
              }}
            >
              <div className="w-48 h-32 -mt-8 rounded-full bg-gradient-to-b from-[#F0FAF5]/35 via-[#009865]/25 to-transparent blur-2xl" />
            </div>
          )}

          {/* ------------------------------------------------------------- */}
          {/* 6. PULL-CORD AND HANDLE (Dusty Rose with Terracotta Accents)   */}
          {/* ------------------------------------------------------------- */}
          <div
            ref={pullCordGroupRef}
            className="absolute top-[48px] left-[79%] sm:left-[79.5%] z-40 pointer-events-auto flex flex-col items-center select-none"
            style={{ touchAction: 'none' }}
          >
            {/* Ball-Chain Suspension Line: Dusty rose tones */}
            <div
              ref={chainRef}
              className="flex flex-col items-center origin-top w-3"
              style={{ transformOrigin: '50% 0px' }}
            >
              <div className="w-[2px] h-24 sm:h-32 bg-gradient-to-b from-[#F0FAF5] via-[#9EB3A8] to-[#009865] shadow-sm relative flex flex-col justify-between py-1">
                {Array.from({ length: 9 }).map((_, i) => (
                  <span
                    key={i}
                    className="w-2 h-2 rounded-full bg-gradient-to-tr from-[#009865] via-[#9EB3A8] to-[#F0FAF5] shadow-[0_1px_3px_rgba(10,19,14,0.7)] self-center -my-0.5"
                  />
                ))}
              </div>
            </div>

            {/* Draggable Weighted Pull Handle: Dusty Rose with Terracotta */}
            <div
              ref={handleRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onClick={handleDirectClick}
              onKeyDown={handleKeyDown}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="relative -mt-1 flex flex-col items-center cursor-grab active:cursor-grabbing group p-4 -m-4 touch-none"
              title="Drag down, click, or press Enter to enter the site"
              role="button"
              tabIndex={0}
              aria-label="Drag down or press Enter to enter the site"
              data-cursor-label="Pull"
            >
              {/* Eyelet Connector Ring */}
              <div className="w-3.5 h-3.5 rounded-full border-2 border-[#9EB3A8] bg-[#12231A]" />

              {/* Turned Weighted Cylinder */}
              <div className="w-4.5 h-10 bg-gradient-to-r from-[#12231A] via-[#009865] to-[#12231A] border border-[#9EB3A8]/60 rounded-sm shadow-[0_4px_8px_rgba(10,19,14,0.85)] flex flex-col justify-around py-1.5 my-0.5 group-hover:border-[#009865] transition-colors">
                <div className="w-full h-[1px] bg-[#9EB3A8]/40" />
                <div className="w-full h-[1px] bg-[#9EB3A8]/40" />
                <div className="w-full h-[1px] bg-[#9EB3A8]/40" />
              </div>

              {/* Bottom Bead: Dusty Rose to Cream */}
              <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-[#009865] via-[#9EB3A8] to-[#F0FAF5] shadow-[0_5px_10px_rgba(10,19,14,0.8)] group-hover:shadow-[0_0_16px_rgba(0,152,101,0.9)] transition-all" />

              {/* Floating Helper Prompter */}
              <div
                className={`absolute left-10 top-1/2 -translate-y-1/2 whitespace-nowrap pointer-events-none transition-all duration-300 ${
                  isHovered || dragProgress > 0
                    ? 'opacity-100 translate-x-0'
                    : 'opacity-85 translate-x-1'
                }`}
              >
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full clay-pill text-[#F0FAF5]">
                  <span className="w-2 h-2 rounded-full bg-[#009865] animate-pulse" />
                  <span className="font-mono text-xs uppercase tracking-wider text-[#F0FAF5] font-semibold">
                    {dragProgress > 0.35 ? 'RELEASE TO ENTER!' : 'DRAG STRING ↓'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Intro Mode Prompter, Title Card & Enter Site Button (only when lamp is OFF) */}
        {!isLampOn && (
          <div className="mt-6 sm:mt-10 flex flex-col items-center gap-3.5 text-center px-4 max-w-lg transition-all duration-700">
            {/* College & Fest Badging */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full clay-pill">
              <span className="w-2 h-2 rounded-full bg-[#009865] animate-ping" />
              <span className="font-mono text-[11px] sm:text-xs text-[#9EB3A8] tracking-widest uppercase font-semibold">
                HITAM • IUCEE-EWB
              </span>
            </div>

            {/* Title Wordmark (Cream Primary & Terracotta Accent) */}
            <h1 className="font-serif font-black text-4xl sm:text-6xl text-[#F0FAF5] tracking-tight leading-none drop-shadow-[0_6px_28px_rgba(10,19,14,0.95)]">
              INNO<span className="text-[#009865]">FIESTA</span> <span className="text-[#F0FAF5]">2026</span>
            </h1>

            <p className="font-mono text-xs sm:text-sm text-[#9EB3A8] tracking-widest uppercase">
              Where Ideas Get <span className="text-[#009865] font-bold">Real</span>.
            </p>

            {/* Visible "Enter site" button so site is reachable without lamp gesture */}
            <button
              onClick={handleDirectClick}
              data-cursor-label="Enter"
              className="craft-button !py-2.5 !px-6 text-xs uppercase tracking-wider inline-flex items-center gap-2 mt-2 cursor-pointer pointer-events-auto shadow-[4px_4px_0px_#0A130E]"
            >
              <span>Enter Site</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#F0FAF5]" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
