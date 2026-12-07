import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// base: nombre del repo para que cargue bien en GitHub Pages
export default defineConfig({
  plugins: [react()],
  base: '/api-jsonplaceholder/',
})
