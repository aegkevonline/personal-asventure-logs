import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // MapLibre alone is ~1 MB minified; it is already split into its own lazily loaded chunk.
    chunkSizeWarningLimit: 1500,
  },
})
