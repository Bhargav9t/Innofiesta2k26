/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        soundstage: '#0D0E11',
        charcoal: '#121316',
        weathered: '#27272A',
        terracotta: '#C2410C',
        filament: '#EA580C',
        lantern: '#D97706',
        moss: '#48A842',
        parchment: '#F4F1EA',
        mutedStone: '#A1A1AA',
        // Exact tokens as defined in specification
        'soundstage-void': '#0D0E11',
        'charcoal-slate': '#121316',
        'weathered-card': '#27272A',
        'burnt-terracotta': '#C2410C',
        'glowing-ember': '#EA580C',
        'lantern-gold': '#D97706',
        'botanical-moss': '#48A842',
        'parchment-text': '#F4F1EA',
        'muted-stone': '#A1A1AA',
      },
      boxShadow: {
        'cutout': '5px 5px 0px #0D0E11',
        'cutout-sm': '3px 3px 0px #0D0E11',
        'cutout-lg': '8px 8px 0px #0D0E11',
        'cutout-terracotta': '5px 5px 0px #C2410C',
        'cutout-lantern': '5px 5px 0px #D97706',
        'glow-ember': '0 0 25px rgba(234, 88, 12, 0.45)',
        'glow-lantern': '0 0 35px rgba(217, 119, 6, 0.5)',
        'glow-moss': '0 0 25px rgba(72, 168, 66, 0.4)',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        mono: ['"JetBrains Mono"', '"Courier New"', 'Courier', 'monospace'],
      },
    },
  },
  plugins: [],
}
