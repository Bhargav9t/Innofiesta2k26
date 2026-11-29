/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Converted IUCEE EWB HITAM Palette
        pine: '#0A130E',
        surface: '#12231A',
        ice: '#F0FAF5',
        sage: '#9EB3A8',
        emerald: '#009865',
        jade: '#22B380',
        leaf: '#4CAF3B',
        mint: '#DDF2EB',
        
        // Aliases for seamless component compatibility
        wine: '#0A130E',
        'wine-surface': '#12231A',
        cream: '#F0FAF5',
        rose: '#9EB3A8',
        terracotta: '#009865',
        moss: '#4CAF3B',
      },
      boxShadow: {
        'cutout': '4px 4px 0px #0A130E',
        'cutout-sm': '2px 2px 0px #0A130E',
        'cutout-lg': '6px 6px 0px #0A130E',
        'cutout-emerald': '4px 4px 0px #009865',
        'glow-emerald': '0 0 25px rgba(0, 152, 101, 0.45)',
        'glow-mint': '0 0 25px rgba(221, 242, 235, 0.35)',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        mono: ['"JetBrains Mono"', '"Courier New"', 'Courier', 'monospace'],
      },
    },
  },
  plugins: [],
}
