import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const localProxy = {
  '/api': {
    target: 'http://127.0.0.1:5001',
    changeOrigin: true,
  },
  '/mock-api': {
    target: 'http://127.0.0.1:3001',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/mock-api/, ''),
  },
}

export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: false,
    proxy: localProxy,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
    proxy: localProxy,
  },
})
