import React, { useEffect, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ShieldCheck, ExternalLink, MapPin, Mail, Trophy, Phone } from 'lucide-react';
import { festMeta } from '../../data/innofiestaData';
import { cn } from '../../lib/utils';
import TextPressure from './TextPressure';

function LinkedinIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
    </svg>
  );
}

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
    ctx.fillStyle = '#F0FAF5';
    ctx.strokeStyle = '#F0FAF5';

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
    ctx.fillStyle = '#F0FAF5';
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
    ctx.fillStyle = '#F0FAF5';
    ctx.strokeStyle = '#F0FAF5';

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
    ctx.fillStyle = '#F0FAF5';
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

  const charColor = '#9EB3A8';
  const hoverColor = '#009865';
  const hoverCharColor = '#F0FAF5';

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
      if (chars.length > 0) {
        gsap.to(chars, {
          yPercent: 0,
          duration: 1,
          ease: 'power3.out',
          stagger: { each: 0.035, from: 'center' },
          overwrite: true,
        });
      }
    };

    const animateOut = () => {
      gsap.to(curtain, { offset: 120, duration: 0.45, ease: 'power2.in', overwrite: true });
      if (chars.length > 0) {
        gsap.to(chars, {
          yPercent: 125,
          duration: 0.45,
          ease: 'power2.in',
          stagger: { each: 0.01, from: 'center' },
          overwrite: true,
        });
      }
    };

    if (chars.length > 0) {
      gsap.set(chars, { yPercent: 125 });
    }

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
      if (curtain) gsap.killTweensOf(curtain);
      if (chars.length > 0) gsap.killTweensOf(chars);
    };
  }, [sig, revealOnScroll, columns, cellSize, fontSize]);

  return (
    <footer
      ref={rootRef}
      className={cn(
        'relative w-full overflow-hidden bg-[#12231A] text-[#9EB3A8] border-t border-[#9EB3A8]/20 pt-20 pb-12',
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
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-t from-[#F0FAF5]/5 via-[#009865]/10 to-transparent blur-3xl -z-10" />

      {/* ── Structured Footer Content ──────────────────────────────── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 lg:px-24">
        {/* Top Info Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-16 border-b border-[#9EB3A8]/20"
        >
          {/* Brand & Mission */}
          <div className="md:col-span-2 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#12231A]/90 border border-[#009865]/40 text-[#009865] font-mono text-xs uppercase tracking-widest backdrop-blur-sm shadow-[2px_2px_0px_#0A130E]">
              <span className="w-2 h-2 rounded-full bg-[#009865] lamp-filament-flicker" />
              <span>Where Ideas Get <strong className="text-[#F0FAF5]">Real</strong>.</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#12231A] border border-[#009865]/50 p-1 flex items-center justify-center shadow-[2px_2px_0px_#0A130E]">
                <img
                  src="/images/bulb-icon.png"
                  alt="Innofiesta Bulb Logo"
                  className="w-full h-full object-contain drop-shadow-[0_0_10px_rgba(0,152,101,0.6)]"
                />
              </div>
              <h3 className="font-serif font-black text-3xl sm:text-4xl text-[#F0FAF5] tracking-tight">
                INNO<span className="text-[#009865]">FIESTA</span> <span className="text-[#F0FAF5]">'26</span>
              </h3>
            </div>

            <p className="text-sm text-[#9EB3A8] max-w-md leading-relaxed font-sans">
              A national student innovation fest organized by{' '}
              <strong className="text-[#F0FAF5]">IUCEE-EWB HITAM</strong>. Three flagship tracks, zero eliminations — where ideas get real.
            </p>

            {/* Official Chapter Link Badge */}
            <div className="pt-2">
              <a
                href={festMeta.organizer.parentChapterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#12231A]/85 border border-[#009865]/40 hover:border-[#009865] text-[#F0FAF5] font-mono text-xs shadow-[3px_3px_0px_#0A130E] transition-all group backdrop-blur-md"
              >
                <ShieldCheck className="w-4 h-4 text-[#009865]" />
                <span>Visit Official IUCEE HITAM Chapter</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#009865] group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3 font-mono text-xs">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#009865] flex items-center gap-1.5">
              <Trophy className="w-3.5 h-3.5 text-[#009865]" />
              <span>Flagship Tracks</span>
            </h4>
            <ul className="space-y-2 text-[#9EB3A8]">
              <li>
                <a href="#rolex" className="hover:text-[#F0FAF5] hover:underline decoration-[#009865] underline-offset-4 transition-colors flex items-center gap-1.5">
                  <span className="text-[#009865]">▸</span> Rolex (AB Ground)
                </a>
              </li>
              <li>
                <a href="#final-word" className="hover:text-[#F0FAF5] hover:underline decoration-[#009865] underline-offset-4 transition-colors flex items-center gap-1.5">
                  <span className="text-[#009865]">▸</span> The Final Word (G04)
                </a>
              </li>
              <li>
                <a href="#simcrash" className="hover:text-[#F0FAF5] hover:underline decoration-[#009865] underline-offset-4 transition-colors flex items-center gap-1.5">
                  <span className="text-[#009865]">▸</span> SIM-CRASH (F09)
                </a>
              </li>
              <li>
                <a href="#schedule" className="hover:text-[#F0FAF5] hover:underline decoration-[#009865] underline-offset-4 transition-colors flex items-center gap-1.5">
                  <span className="text-[#009865]">▸</span> Master Timeline
                </a>
              </li>
            </ul>
          </div>

          {/* Venue & Coordinates */}
          <div className="space-y-3 font-mono text-xs">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#009865] flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#009865]" />
              <span>Campus Venue</span>
            </h4>
            <div className="text-[#9EB3A8] leading-relaxed">
              {festMeta.venue.college}
              <br />
              {festMeta.venue.location}
            </div>
            <div className="text-[11px] text-[#009865] font-semibold pt-1">
              ● UGC Autonomous • NAAC A+ • NBA Accredited • JNTUH
            </div>
            <div className="flex items-center gap-2 pt-2 text-[#9EB3A8]">
              <Mail className="w-3.5 h-3.5 text-[#009865]" />
              <a href={`mailto:${festMeta.organizer.email}`} className="hover:text-[#F0FAF5]">
                {festMeta.organizer.email}
              </a>
            </div>
          </div>
        </motion.div>

        {/* ── Contact Us // Chapter Leadership & Mentors ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="pt-10 pb-12 border-t border-[#9EB3A8]/20"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#12231A] border border-[#009865]/40 text-[#009865] font-mono text-[10px] uppercase tracking-widest mb-2 shadow-[2px_2px_0px_#0A130E]">
                <Phone className="w-3 h-3 text-[#009865]" />
                <span>Chapter Secretariat // IUCEE-EWB HITAM</span>
              </div>
              <h3 className="font-serif font-black text-2xl sm:text-3xl text-[#F0FAF5]">
                Contact <span className="text-[#009865]">Us</span>
              </h3>
            </div>
            <p className="font-mono text-xs text-[#9EB3A8] max-w-sm sm:text-right">
              Direct point of contact for external delegations, university approvals & inquiries.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
            {festMeta.organizer.contacts.map((contact, idx) => (
              <motion.div
                key={contact.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="clay-card !p-5 border border-[#9EB3A8]/20 flex flex-col justify-between group hover:border-[#009865]/60 transition-colors"
              >
                <div>
                  <span className="font-mono text-[10px] text-[#009865] font-bold uppercase tracking-wider block mb-1.5">
                    {contact.role}
                  </span>
                  <h4 className="font-serif font-bold text-base text-[#F0FAF5] leading-snug group-hover:text-[#F0FAF5] hover:underline decoration-[#009865] underline-offset-4 transition-colors">
                    {contact.name}
                  </h4>
                </div>

                <div className="pt-3 mt-4 border-t border-[#9EB3A8]/15 space-y-2">
                  <a
                    href={`tel:${contact.tel}`}
                    className="flex items-center gap-2 font-mono text-xs text-[#9EB3A8] hover:text-[#F0FAF5] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#009865] shrink-0" />
                    <span>{contact.phone}</span>
                  </a>

                  {contact.linkedin ? (
                    <a
                      href={contact.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-mono text-xs text-[#9EB3A8] hover:text-[#F0FAF5] hover:underline decoration-[#009865] underline-offset-4 transition-colors"
                    >
                      <LinkedinIcon className="w-3.5 h-3.5 text-[#009865] shrink-0" />
                      <span>LinkedIn Profile</span>
                    </a>
                  ) : (
                    <div className="font-mono text-[11px] text-[#9EB3A8]/80 flex items-center gap-1.5 pt-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#009865]" />
                      <span>{contact.designation || contact.role}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Interactive TextPressure from React Bits: INNOFIESTA 2026 ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="pt-10 pb-6 flex flex-col items-center justify-center w-full overflow-hidden"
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
              textColor="#F0FAF5"
              pressureColor="#22B380"
              strokeColor="#009865"
              strokeWidth={2}
              minFontSize={32}
            />
          </div>
        </motion.div>

        {/* ── Copyright & Signature Bar ─────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="pt-6 border-t border-[#9EB3A8]/20 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-[#9EB3A8]/70"
        >
          <div>
            © 2026 {festMeta.title} • {festMeta.organizer.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-3">
            <span className="text-amber-300 font-semibold">EVENT POSTPONED • New Dates TBA</span>
            <span>•</span>
            <span className="text-[#009865]">IUCEE EWB HITAM</span>
            <span>•</span>
            <span className="text-[#F0FAF5]">Where Ideas Get Real</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
