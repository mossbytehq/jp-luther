import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base: the build works at username.github.io/any-repo-name/ unchanged.
export default defineConfig({
  base: './',
  plugins: [react()],
})
