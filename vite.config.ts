import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (/[\\/](three|@react-three)[\\/]/.test(id)) return 'three'
            if (/[\\/](gsap|@gsap|lenis)[\\/]/.test(id)) return 'motion-gsap'
            if (/[\\/](framer-motion|motion-dom|motion-utils)[\\/]/.test(id)) return 'motion-framer'
            if (/[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/.test(id)) return 'react'
          }
        },
      },
    },
  },
})
