import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import adminApiPlugin from './adminApiPlugin.js';

export default defineConfig({
  plugins: [react(), adminApiPlugin()],
  server: {
    port: 6190,
    host: true,
    allowedHosts: [
      'horse.growithcp.live',
      'vicronoverseas.com',
      '.vicronoverseas.com'
    ]
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
          icons: ['lucide-react']
        }
      }
    }
  }
});
