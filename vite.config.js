import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalized = id.replace(/\\/g, '/')
          if (normalized.includes('/node_modules/')) {
            if (normalized.includes('/three/') || normalized.includes('/@react-three/')) {
              return 'three-vendor'
            }
            if (normalized.includes('/framer-motion/') || normalized.includes('/gsap/')) {
              return 'motion-vendor'
            }
            if (
              normalized.includes('/react/') ||
              normalized.includes('/react-dom/') ||
              normalized.includes('/react-router')
            ) {
              return 'react-vendor'
            }
          }
        },
      },
    },
  },
})
