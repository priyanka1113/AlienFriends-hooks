import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/AlienFriends-hooks/',
  css: {
    // 2. Tell LightningCSS to bypass legacy IE CSS hacks like *zoom
    lightningcss: {
      errorRecovery: true
    }
  }
})
