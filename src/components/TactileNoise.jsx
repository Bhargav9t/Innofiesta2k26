import React from 'react';

/**
 * TactileNoise
 * Global overlay component delivering subtle stop-motion film and paper grain.
 * Uses an inline SVG feTurbulence fixed across the viewport at opacity-[0.04] with pointer-events-none.
 */
export default function TactileNoise() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-50 opacity-[0.04] overflow-hidden select-none"
    >
      <svg
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
      >
        <filter id="tactile-noise-filter" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="3"
            stitchTiles="stitch"
            result="noise"
          />
          <feColorMatrix
            type="matrix"
            values="1 0 0 0 0
                    0 1 0 0 0
                    0 0 1 0 0
                    0 0 0 1 0"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#tactile-noise-filter)" />
      </svg>
    </div>
  );
}

