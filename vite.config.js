import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    proxy: {
      '/covers/': {
        target: 'https://media.kitsu.app',
        changeOrigin: true,
        rewrite: path => path.replace(/^\/covers\//, '/anime/'),
      },
    },
  },
  plugins: [
    react(),
    tailwindcss(), // <--- Aquí activamos el motor de Tailwind v4
  ],
})