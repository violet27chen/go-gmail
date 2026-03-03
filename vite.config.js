import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Use './' as base so Electron can load from the local filesystem in production
  base: './',
  server: {
    host: '127.0.0.1', // 强制绑定 IPv4
    port: 5173,
    strictPort: true
  },
  build: {
    rollupOptions: {
      output: {
        // Disable automatic code splitting to prevent silent Rollup crash
        manualChunks: undefined
      }
    }
  }
})
