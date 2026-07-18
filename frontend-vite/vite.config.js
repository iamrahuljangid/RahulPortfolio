import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      external: ['fsevents'],
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('framer-motion')) return 'vendor_framer';
            if (id.includes('react-icons')) return 'vendor_icons';
            if (id.includes('react-router-dom') || id.includes('react-router')) return 'vendor_router';
            if (id.includes('gsap')) return 'vendor_gsap';
            if (id.includes('axios')) return 'vendor_axios';
            return 'vendor';
          }
        }
      }
    }
  }
})