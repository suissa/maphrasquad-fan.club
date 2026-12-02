import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { mtlsDpopProxyPlugin } from './mtlsDpopProxy.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), mtlsDpopProxyPlugin()],
  server: {
    watch: {
      usePolling: true,
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
  },
})
