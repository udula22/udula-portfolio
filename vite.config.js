import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Vite plugins run in order: React handles JSX, Tailwind generates the CSS.
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
