import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { resolve } from 'path'

const root = resolve(import.meta.dirname, 'src')
const outDir = resolve(import.meta.dirname, 'dist')

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  root,
  plugins: [react()],
  build: {
    outDir,
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        register: resolve(root, 'register/index.html'),
        login: resolve(root, 'login/index.html'),
        dashboard: resolve(root, '/dashboard/index.html')
      }
    }
  }
})
