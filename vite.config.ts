import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          mui: [
            '@mui/material',
            '@mui/icons-material',
            '@mui/system',
            '@emotion/react',
            '@emotion/styled',
            '@emotion/cache'
          ],
          i18n: ['i18next', 'react-i18next', 'i18next-browser-languagedetector'],
          axios: ['axios']
        }
      }
    },
    chunkSizeWarningLimit: 300,
    minify: 'esbuild',
    sourcemap: false
  }
})