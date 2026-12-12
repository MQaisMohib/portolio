import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Default base: '/' for Vercel and root domain deployments.
// For GitHub Pages (e.g. https://<user>.github.io/<repo>/), change base to '/<repo>/'.
export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'three-vendor': ['three', '@react-three/fiber', '@react-three/drei'],
          'motion-vendor': ['framer-motion', 'gsap'],
        },
      },
    },
  },
});
