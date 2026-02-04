import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  server: {
    // This is the most permissive setting for Vite 6+
    allowedHosts: true, 
    
    // Explicitly binding to 0.0.0.0 helps ngrok find the local process
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
  }
})