/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        soundstage: '#0B0C10',
        charcoal: '#12131A',
        weathered: '#25202B',
        terracotta: '#C82038',
        filament: '#F04820',
        lantern: '#9F1239',
        teal: '#0A9574',
        moss: '#0A9574',
        parchment: '#F8FAFC',
        mutedStone: '#94A3B8',
        // Exact tokens aligned to the official INNOFIESTA logo
        'soundstage-void': '#0B0C10',
        'charcoal-slate': '#12131A',
        'weathered-card': '#25202B',
        'burnt-terracotta': '#C82038',
        'glowing-ember': '#F04820',
        'lantern-gold': '#9F1239',
        'botanical-moss': '#0A9574',
        'parchment-text': '#F8FAFC',
        'muted-stone': '#94A3B8',
        // Logo specific tokens: Orange -> Crimson -> Magenta + Emerald Teal
        'logo-orange': '#F04820',
        'logo-crimson': '#C82038',
        'logo-magenta': '#9F1239',
        'logo-teal': '#0A9574',
      },
      boxShadow: {
        'cutout': '5px 5px 0px #0B0C10',
        'cutout-sm': '3px 3px 0px #0B0C10',
        'cutout-lg': '8px 8px 0px #0B0C10',
        'cutout-terracotta': '5px 5px 0px #C82038',
        'cutout-lantern': '5px 5px 0px #9F1239',
        'glow-ember': '0 0 25px rgba(240, 72, 32, 0.45)',
        'glow-crimson': '0 0 30px rgba(200, 32, 56, 0.45)',
        'glow-lantern': '0 0 35px rgba(159, 18, 57, 0.5)',
        'glow-teal': '0 0 25px rgba(10, 149, 116, 0.45)',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        mono: ['"JetBrains Mono"', '"Courier New"', 'Courier', 'monospace'],
      },
    },
  },
  plugins: [],
}
