import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base must match the GitHub Pages path: https://<user>.github.io/th_staff_app/
export default defineConfig({
  plugins: [react()],
  base: '/th_staff_app/',
})
