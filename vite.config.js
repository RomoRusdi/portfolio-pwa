import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'mask-icon.svg'],
      manifest: {
        name: 'Simple Portfolio PWA',
        short_name: 'Portfolio',
        description: 'Portfolio PWA Built with React Vite',
        theme_color: '#ffffff',
        icons: [
          {
            src: 'pwa-192x192.png', // Pastikan ada icon dummy di folder public
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png', // Pastikan ada icon dummy di folder public
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ],
})