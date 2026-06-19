import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // During dev: proxy /api calls to Django on port 8000
  server: {
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
      '/media': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
    },
  },
  // Production build goes into Django's templates folder
  build: {
    outDir: '../templates',
    emptyOutDir: false,
    rollupOptions: {
      output: {
        // Put JS/CSS into Django's static folder
        assetFileNames: '../static/assets/[name]-[hash][extname]',
        chunkFileNames: '../static/assets/[name]-[hash].js',
        entryFileNames: '../static/assets/[name]-[hash].js',
      },
    },
  },
})
