import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/fire2/',   // 👈 EXACTLY URL path
  plugins: [react()],
})
