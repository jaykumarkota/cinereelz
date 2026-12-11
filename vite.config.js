import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'hyderabad-dev-route',
      configureServer(server) {
        server.middlewares.use((request, _response, next) => {
          if (/^\/reel-shooting-hyderabad\/?(?:\?|$)/.test(request.url || '')) {
            request.url = request.url.replace(/^\/reel-shooting-hyderabad\/?/, '/reel-shooting-hyderabad.html')
          }
          next()
        })
      }
    }
  ],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        hyderabad: resolve(import.meta.dirname, 'reel-shooting-hyderabad.html')
      }
    }
  }
})
