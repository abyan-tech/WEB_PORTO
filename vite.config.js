
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/WEB_PORTO/',
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
})
