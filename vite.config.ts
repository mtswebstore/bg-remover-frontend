import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration for the MTS Background Remover SPA.
// Kept intentionally minimal — no deployment-specific values are hardcoded here.
// Environment-specific values (API base URL, etc.) live in .env files and are
// read via import.meta.env through src/config/env.ts.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: false,
  },
  build: {
    target: 'esnext',
    sourcemap: true,
    // Split the heavy three.js/R3F stack into its own chunk so the initial
    // HTML/CSS/UI bundle can paint before the 3D scene finishes loading.
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three', '@react-three/fiber', '@react-three/drei'],
          motion: ['framer-motion'],
        },
      },
    },
  },
});