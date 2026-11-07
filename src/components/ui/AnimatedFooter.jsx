import React, { useEffect, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ShieldCheck, ExternalLink, MapPin, Mail, Trophy } from 'lucide-react';
import { festMeta } from '../../data/innofiestaData';
import { cn } from '../../lib/utils';
import TextPressure from './TextPressure';

const DEFAULT_ASCII_CHARS = '........:::=+xX#0369';
const HIGHLIGHT_LIFETIME = 320;
const CLUSTER_SIZE = 12;
const PARALLAX_EASE = 0.05;

/**
 * Procedurally generates high-contrast silhouette graphic data URLs for the ASCII sampler.
 * Left: Precision Clockwork Gear & Caliper
 * Right: Botanical Leaf & Wind Turbine
 */
function createProceduralSilhouette(type) {
  if (typeof document === 'undefined') return '';
  const canvas = document.createElement('canvas');
  canvas.width = 240;
  canvas.height = 240;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Background: Pure black (translates to whitespace in ASCII)
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, 240, 240);

  const cx = 120;
  const cy = 120;

  if (type === 'gear') {
    // Mechanical Gear + Caliper Silhouette
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#FFFFFF';

    // Outer gear rim with teeth
    const teeth = 12;
    const outerR = 90;
    const innerR = 72;
    ctx.beginPath();
    for (let i = 0; i < teeth; i++) {
      const a1 = (i * 2 * Math.PI) / teeth;
      const a2 = a1 + Math.PI / teeth / 2;
      const a3 = a1 + Math.PI / teeth;
      const a4 = a1 + (Math.PI * 1.5) / teeth;

      ctx.lineTo(cx + Math.cos(a1) * outerR, cy + Math.sin(a1) * outerR);
      ctx.lineTo(cx + Math.cos(a2) * outerR, cy + Math.sin(a2) * outerR);
      ctx.lineTo(cx + Math.cos(a3) * innerR, cy + Math.sin(a3) * innerR);
      ctx.lineTo(cx + Math.cos(a4) * innerR, cy + Math.sin(a4) * innerR);
    }
    ctx.closePath();
    ctx.fill();

    // Cut out inner ring
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.arc(cx, cy, 52, 0, Math.PI * 2);
    ctx.fill();

    // Central hub & spokes
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(cx, cy, 24, 0, Math.PI * 2);
    ctx.fill();

    ctx.lineWidth = 14;
    for (let s = 0; s < 4; s++) {
      const angle = (s * Math.PI) / 2 + Math.PI / 4;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(angle) * 65, cy + Math.sin(angle) * 65);
      ctx.stroke();
    }

    // Small axle hole
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Sustainable Wind Turbine + Leaf Silhouette
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#FFFFFF';

    // 3 Aerodynamic curved blades radiating outward
    for (let b = 0; b < 3; b++) {
      const angle = (b * 2 * Math.PI) / 3 - Math.PI / 2;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(28, -50, 6, -95);
      ctx.quadraticCurveTo(-14, -60, 0, 0);
      ctx.fill();
      ctx.restore();
    }

    // Central turbine spinner hub
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(cx, cy, 20, 0, Math.PI * 2);
    ctx.fill();

    // Stylized botanical leaf overlay
    ctx.save();
    ctx.translate(cx, cy + 28);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(40, 20, 35, 75, 0, 85);
    ctx.bezierCurveTo(-35, 75, -40, 20, 0, 0);
    ctx.fill();

    // Leaf center vein
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 80);
    ctx.stroke();
    ctx.restore();
  }

  return canvas.toDataURL('image/png');
}

/** Build the ASCII cell grid for one image by sampling its brightness */
function buildHandCells(image, columns, asciiChars) {
  const aspect = (image.naturalWidth || 240) / (image.naturalHeight || 240) || 1;
  const rows = Math.max(1, Math.round(columns / aspect));

  const sampler = document.createElement('canvas');
  sampler.width = columns;
  sampler.height = rows;
  const sampleCtx = sampler.getContext('2d');
  const cells = new Map();
  if (!sampleCtx) return { rows, cells };

  sampleCtx.drawImage(image, 0, 0, columns, rows);
  const pixels = sampleCtx.getImageData(0, 0, columns, rows).data;
  const backgroundCharIndex = asciiChars.lastIndexOf('.');

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
      const offset = (row * columns + col) * 4;
      const brightness =
        (pixels[offset] * 0.299 + pixels[offset + 1] * 0.587 + pixels[offset + 2] * 0.114) / 255;
      const charIndex = Math.min(
        asciiChars.length - 1,
        Math.floor((1 - brightness) * asciiChars.length)
      );
      if (charIndex <= backgroundCharIndex) continue;

      cells.set(`${col},${row}`, {
        col,
        row,
        char: asciiChars[charIndex],
        highlightEndTime: 0,
      });
    }
  }

  return { rows, cells };
}

/** Light up a wandering cluster of cells starting from startCell */
function highlightCluster(cells, startCell) {
  const now = Date.now();
  startCell.highlightEndTime = now + HIGHLIGHT_LIFETIME;

  const steps = Math.floor(Math.random() * CLUSTER_SIZE) + 1;
  const litCells = [startCell];
  let current = startCell;

  for (let step = 0; step < steps; step++) {
    const neighbours = [];
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (dx === 0 && dy === 0) continue;
        const neighbour = cells.get(`${current.col + dx},${current.row + dy}`);
        if (neighbour && !litCells.includes(neighbour)) neighbours.push(neighbour);
      }
    }
    if (neighbours.length === 0) break;

    const next = neighbours[Math.floor(Math.random() * neighbours.length)];
    next.highlightEndTime = now + HIGHLIGHT_LIFETIME + step * 12;
    litCells.push(next);
    current = next;
  }
}

export default function AnimatedFooter({
  headingLines = ['INNOFIESTA', '2026'],
  columns = 70,
  cellSize = 18,
  fontSize = 15,
  parallaxStrength = 18,
  hoverRadius = 7,
  revealOnScroll = true,
  className,
}) {
  const rootRef = useRef(null);
  const leftWrapRef = useRef(null);
  const rightWrapRef = useRef(null);
  const leftCanvasRef = useRef(null);
  const rightCanvasRef = useRef(null);

  const charColor = '#C2410C';
  const hoverColor = '#EA580C';
  const hoverCharColor = '#0D0E11';

  // Live tunable values for animation loop
  const liveRef = useRef({ charColor, hoverColor, hoverCharColor, parallaxStrength, hoverRadius });
  useEffect(() => {
    liveRef.current = { charColor, hoverColor, hoverCharColor, parallaxStrength, hoverRadius };
  }, [charColor, hoverColor, hoverCharColor, parallaxStrength, hoverRadius]);

  const sig = useMemo(
    () =>
      JSON.stringify({
        columns,
        cellSize,
        fontSize,
        revealOnScroll,
        headingLines,
      }),
    [columns, cellSize, fontSize, revealOnScroll, headingLines]
  );

  useEffect(() => {
    const root = rootRef.current;
    const leftWrap = leftWrapRef.current;
    const rightWrap = rightWrapRef.current;
    if (!root || !leftWrap || !rightWrap) return;

    const hands = [];
    const wrappers = [leftWrap, rightWrap];

    // Setup ASCII grid on canvas
    const setupHand = (image, canvas, direction) => {
      const { rows, cells } = buildHandCells(image, columns, DEFAULT_ASCII_CHARS);
      if (cells.size === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = columns * cellSize * dpr;
      canvas.height = rows * cellSize * dpr;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `${fontSize}px monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';

      const metrics = ctx.measureText('X');
      const glyphHeight = metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent;
      const baselineOffset = cellSize / 2 + glyphHeight / 2 - metrics.actualBoundingBoxDescent;

      hands.push({
        canvas,
        ctx,
        cells,
        cellList: [...cells.values()],
        rows,
        columns,
        cellSize,
        baselineOffset,
        direction,
      });
    };

    const loadSilhouette = (dataUri, canvas, direction) => {
      if (!dataUri || !canvas) return;
      const image = new Image();
      image.onload = () => {
        setupHand(image, canvas, direction);
      };
      image.src = dataUri;
    };

    // Load procedural high-contrast emblems
    const leftData = createProceduralSilhouette('gear');
    const rightData = createProceduralSilhouette('turbine');
    loadSilhouette(leftData, leftCanvasRef.current, 1);
    loadSilhouette(rightData, rightCanvasRef.current, -1);

    const renderHand = (hand, now) => {
      const { ctx, cellList, cellSize: cs, baselineOffset, columns: cols, rows } = hand;
      const { charColor: cc, hoverColor: hc, hoverCharColor: hcc } = liveRef.current;
      ctx.clearRect(0, 0, cols * cs, rows * cs);

      for (const cell of cellList) {
        const x = cell.col * cs;
        const y = cell.row * cs;
        const isHighlighted = cell.highlightEndTime > now;

        if (isHighlighted) {
          ctx.fillStyle = hc;
          ctx.fillRect(x, y, cs, cs);
        }
        ctx.fillStyle = isHighlighted ? hcc : cc;
        ctx.fillText(cell.char, x + cs / 2, y + baselineOffset);
      }
    };

    // Pointer hover & parallax target
    const pointer = { x: 0, y: 0 };
    const drift = { x: 0, y: 0 };
    const curtain = { offset: revealOnScroll ? 120 : 0 };

    const hoverHand = (hand, clientX, clientY) => {
      const rect = hand.canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const mouseCol = ((clientX - rect.left) / rect.width) * hand.columns;
      const mouseRow = ((clientY - rect.top) / rect.height) * hand.rows;

      let closest = null;
      let closestDist = Infinity;
      for (const cell of hand.cellList) {
        const dx = mouseCol - cell.col;
        const dy = mouseRow - cell.row;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < closestDist) {
          closestDist = dist;
          closest = cell;
        }
      }
      if (closest && closestDist <= liveRef.current.hoverRadius) {
        highlightCluster(hand.cells, closest);
      }
    };

    const onMouseMove = (event) => {
      const strength = liveRef.current.parallaxStrength;
      const rect = root.getBoundingClientRect();
      const w = rect.width || 1;
      const h = rect.height || 1;
      pointer.x = ((event.clientX - rect.left) / w - 0.5) * strength * 2;
      pointer.y = ((event.clientY - rect.top) / h - 0.5) * strength * 2;
      for (const hand of hands) hoverHand(hand, event.clientX, event.clientY);
    };
    window.addEventListener('mousemove', onMouseMove);

    // RAF Loop
    let rafId = 0;
    const frame = () => {
      const now = Date.now();
      for (const hand of hands) renderHand(hand, now);

      drift.x += (pointer.x - drift.x) * PARALLAX_EASE;
      drift.y += (pointer.y - drift.y) * PARALLAX_EASE;
      const strength = liveRef.current.parallaxStrength;
      const scale = 1 + (strength * 2) / 200;

      wrappers.forEach((wrapper, i) => {
        const dir = i === 0 ? 1 : -1;
        const revealX = i === 0 ? -curtain.offset : curtain.offset;
        const x = drift.x * dir || 0;
        const y = -drift.y || 0;
        wrapper.style.transform = `translateX(${revealX}%) translate(${x}px, ${y}px) scale(${scale})`;
      });

      rafId = requestAnimationFrame(frame);
    };
    rafId = requestAnimationFrame(frame);

    // Reveal animations
    const chars = gsap.utils.toArray(root.querySelectorAll('[data-af-char]'));

    const animateIn = () => {
      gsap.to(curtain, { offset: 0, duration: 1.1, ease: 'power3.out', overwrite: true });
      gsap.to(chars, {
        yPercent: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: { each: 0.035, from: 'center' },
        overwrite: true,
      });
    };

    const animateOut = () => {
      gsap.to(curtain, { offset: 120, duration: 0.45, ease: 'power2.in', overwrite: true });
      gsap.to(chars, {
        yPercent: 125,
        duration: 0.45,
        ease: 'power2.in',
        stagger: { each: 0.01, from: 'center' },
        overwrite: true,
      });
    };

    gsap.set(chars, { yPercent: 125 });

    let observer = null;
    let isRevealed = false;
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !isRevealed) {
            isRevealed = true;
            animateIn();
          } else if (!entry.isIntersecting && isRevealed) {
            isRevealed = false;
            animateOut();
          }
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(root);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      observer?.disconnect();
      gsap.killTweensOf([curtain, ...chars]);
    };
  }, [sig, revealOnScroll, columns, cellSize, fontSize]);

  return (
    <footer
      ref={rootRef}
      className={cn(
        'relative w-full overflow-hidden bg-[#0D0E11] text-[#F4F1EA] border-t border-[#27272A]/80 pt-20 pb-12',
        className
      )}
      style={{ containerType: 'inline-size' }}
    >
      {/* ── Background ASCII Art Emblems ───────────────────────────── */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-between opacity-35 sm:opacity-45">
        <div
          ref={leftWrapRef}
          className="relative w-1/3 min-w-[180px] max-w-[320px] will-change-transform"
          style={{ transform: 'translateX(-120%)' }}
        >
          <canvas ref={leftCanvasRef} className="block h-auto w-full" />
        </div>
        <div
          ref={rightWrapRef}
          className="relative w-1/3 min-w-[180px] max-w-[320px] will-change-transform"
          style={{ transform: 'translateX(120%)' }}
        >
          <canvas ref={rightCanvasRef} className="block h-auto w-full" />
        </div>
      </div>

      {/* ── Ambient Radial Glow ────────────────────────────────────── */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-t from-[#C82038]/20 via-[#F04820]/10 to-transparent blur-3xl -z-10" />

      {/* ── Structured Footer Content ──────────────────────────────── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 lg:px-24">
        {/* Top Info Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-16 border-b border-[#25202B]/80"
        >
          {/* Brand & Mission */}
          <div className="md:col-span-2 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14131B]/90 border border-[#C82038]/40 text-[#F04820] font-mono text-xs uppercase tracking-widest backdrop-blur-sm shadow-[2px_2px_0px_#0B0C10]">
              <span className="w-2 h-2 rounded-full bg-[#F04820] lamp-filament-flicker" />
              <span>Where Ideas Get <strong className="text-[#0A9574]">Real</strong>.</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#14131B] border border-[#C82038]/50 p-1 flex items-center justify-center shadow-[2px_2px_0px_#0B0C10]">
                <img
                  src="/images/bulb-icon.png"
                  alt="Innofiesta Bulb Logo"
                  className="w-full h-full object-contain drop-shadow-[0_0_10px_rgba(240,72,32,0.85)]"
                />
              </div>
              <h3 className="font-serif font-black text-3xl sm:text-4xl text-[#F8FAFC] tracking-tight">
                INNO<span className="bg-gradient-to-r from-[#F04820] via-[#C82038] to-[#9F1239] bg-clip-text text-transparent">FIESTA</span> <span className="text-[#F04820]">'26</span>
              </h3>
            </div>

            <p className="text-sm text-[#94A3B8] max-w-md leading-relaxed font-sans">
              The premier engineering & sustainability fest organized by{' '}
              <strong className="text-[#F8FAFC]">IUCEE-EWB HITAM Student Chapter</strong>. Three distinct arena tracks (AB Ground, F04/G04, F09), zero virtual points, and 100% non-elimination.
            </p>

            {/* Official Chapter Link Badge */}
            <div className="pt-2">
              <a
                href={festMeta.organizer.parentChapterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#14131B]/85 border border-[#C82038]/40 hover:border-[#F04820] text-[#F8FAFC] font-mono text-xs shadow-[3px_3px_0px_#0B0C10] transition-all group backdrop-blur-md"
              >
                <ShieldCheck className="w-4 h-4 text-[#0A9574]" />
                <span>Visit Official IUCEE HITAM Chapter</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#F04820] group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3 font-mono text-xs">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#F04820] flex items-center gap-1.5">
              <Trophy className="w-3.5 h-3.5 text-[#F04820]" />
              <span>Flagship Tracks</span>
            </h4>
            <ul className="space-y-2 text-[#94A3B8]">
              <li>
                <a href="#rolex" className="hover:text-[#F04820] transition-colors flex items-center gap-1.5">
                  <span className="text-[#F04820]">▸</span> Rolex (AB Ground)
                </a>
              </li>
              <li>
                <a href="#final-word" className="hover:text-[#F04820] transition-colors flex items-center gap-1.5">
                  <span className="text-[#C82038]">▸</span> The Final Word (F04/G04)
                </a>
              </li>
              <li>
                <a href="#simcrash" className="hover:text-[#F04820] transition-colors flex items-center gap-1.5">
                  <span className="text-[#0A9574]">▸</span> SIM-CRASH (F09)
                </a>
              </li>
              <li>
                <a href="#schedule" className="hover:text-[#F04820] transition-colors flex items-center gap-1.5">
                  <span className="text-[#F04820]">▸</span> Master Timeline
                </a>
              </li>
            </ul>
          </div>

          {/* Venue & Coordinates */}
          <div className="space-y-3 font-mono text-xs">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#F04820] flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#F04820]" />
              <span>Campus Venue</span>
            </h4>
            <div className="text-[#94A3B8] leading-relaxed">
              {festMeta.venue.college}
              <br />
              {festMeta.venue.location}
            </div>
            <div className="text-[11px] text-[#0A9574] font-semibold pt-1">
              ● India's First Green Campus (LEED & IGBC Gold)
            </div>
            <div className="flex items-center gap-2 pt-2 text-[#94A3B8]">
              <Mail className="w-3.5 h-3.5 text-[#F04820]" />
              <a href={`mailto:${festMeta.organizer.email}`} className="hover:text-[#F8FAFC]">
                {festMeta.organizer.email}
              </a>
            </div>
          </div>
        </motion.div>

        {/* ── Interactive TextPressure from React Bits: INNOFIESTA 2026 ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="pt-12 pb-6 flex flex-col items-center justify-center w-full overflow-hidden"
        >
          <div className="w-full h-[80px] sm:h-[130px] md:h-[180px] lg:h-[220px] relative select-none">
            <TextPressure
              text="INNOFIESTA 2026"
              flex={true}
              alpha={false}
              stroke={true}
              width={true}
              weight={true}
              italic={true}
              radius={0.35}
              smoothing={0.4}
              idle="wave"
              idleSpeed={1.2}
              clickRipple={true}
              textColor="#F8FAFC"
              pressureColor="#F04820"
              strokeColor="#C82038"
              strokeWidth={2}
              minFontSize={32}
            />
          </div>

          {/* Interactive Hint & Non-Elimination Seal Bar */}
          <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 mt-4 pt-3 border-t border-white/5 font-mono text-xs text-[#94A3B8]">
            <span className="text-[10px] text-[#94A3B8]/75 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F04820] animate-pulse" />
              Hover & click the title to trigger kinetic variable font pressure waves
            </span>

            {/* Non-Elimination Seal */}
            <div className="shrink-0 flex items-center gap-3 px-3.5 py-1.5 rounded-xl bg-[#14131B]/85 border border-[#0A9574]/40 shadow-[2px_2px_0px_#0B0C10] font-mono text-xs backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#0A9574]" />
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#F8FAFC]">100% Non-Elimination</span>
                <span className="text-[10px] text-[#94A3B8]">● All Teams Play All Rounds</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Copyright & Signature Bar ─────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="pt-6 border-t border-[#25202B]/60 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-[#71717A]"
        >
          <div>
            © 2026 {festMeta.title} • {festMeta.organizer.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[#F04820]">Official Innofiesta Palette</span>
            <span>•</span>
            <span className="text-[#0A9574]">Where Ideas Get Real</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
