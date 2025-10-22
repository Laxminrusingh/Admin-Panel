import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['pdfjs-dist']
  },
  build: {
    rollupOptions: {
      external: [],
      output: {
        manualChunks: {
          'pdf-worker': ['pdfjs-dist/build/pdf.worker.entry']
        }
      }
    }
  },
  assetsInclude: ['**/*.worker.js']
})
