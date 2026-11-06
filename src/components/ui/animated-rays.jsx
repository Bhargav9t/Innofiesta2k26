import React, { useEffect, useState } from 'react';
import { cn } from '../../lib/utils';

/**
 * AnimatedRays - Vengeance UI component
 * Ported from https://raw.githubusercontent.com/Ashutoshx7/VengeanceUI/main/public/r/animated-rays.json
 * Enhanced with support for intensity, mask origin, active state, and brand theme accents.
 */
export function AnimatedRays({
  className = '',
  children,
  active = true,
  intensity = 1,
  maskOrigin = '50% 0%',
  variant = 'brand', // 'brand' | 'rainbow' | 'aurora'
}) {
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark') || true
      : true
  );

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark') || true);
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, []);

  // Stripes layer
  const stripes = `repeating-linear-gradient(
    100deg,
    var(--stripe-color, #000) 0%,
    var(--stripe-color, #000) 7%,
    transparent 10%,
    transparent 12%,
    var(--stripe-color, #000) 16%
  )`;

  // Palette options: Vengeance UI rainbow vs INNOFIESTA Brand spectrum
  const rainbow =
    variant === 'brand'
      ? `repeating-linear-gradient(
          105deg,
          #F04820 8%,
          #C82038 14%,
          #9F1239 20%,
          #0A9574 26%,
          #F04820 32%
        )`
      : `repeating-linear-gradient(
          100deg,
          #60a5fa 10%,
          #e879f9 15%,
          #60a5fa 20%,
          #5eead4 25%,
          #60a5fa 30%
        )`;

  const effectiveOpacity = active ? Math.max(0.15, Math.min(1, intensity)) : 0;

  return (
    <div
      className={cn(
        'relative w-full h-full overflow-hidden transition-opacity duration-700 pointer-events-none',
        className
      )}
      style={{ opacity: effectiveOpacity }}
      aria-hidden="true"
    >
      {/* Aurora Background — matches Vengeance UI .hero */}
      <div
        className="absolute inset-0 transition-all duration-500 will-change-transform transform-gpu"
        style={{
          backgroundImage: `${stripes}, ${rainbow}`,
          backgroundSize: '300%, 200%',
          backgroundPosition: '50% 50%, 50% 50%',
          filter: isDark
            ? 'blur(8px) opacity(60%) saturate(180%)'
            : 'blur(8px) invert(100%)',
          maskImage: `radial-gradient(ellipse at ${maskOrigin}, black 45%, transparent 75%)`,
          WebkitMaskImage: `radial-gradient(ellipse at ${maskOrigin}, black 45%, transparent 75%)`,
        }}
      >
        {/* Animated overlay — GPU accelerated; hidden on mobile (<640px) to prevent GPU thermal throttling */}
        <div
          className="hidden sm:block absolute inset-0 animate-aurora-bg will-change-transform transform-gpu"
          style={{
            backgroundImage: `${stripes}, ${rainbow}`,
            backgroundSize: '200%, 100%',
            mixBlendMode: 'difference',
          }}
        />
      </div>

      {children && (
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center pointer-events-auto">
          {children}
        </div>
      )}
    </div>
  );
}

export default AnimatedRays;
