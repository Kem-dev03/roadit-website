import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Relative asset paths: the build works at any URL, including a
  // GitHub Pages project address like https://user.github.io/repo/.
  base: './',
})
