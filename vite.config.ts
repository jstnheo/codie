import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// The app is published at https://jstnheo.github.io/codie/, so every path starts with /codie/.
export default defineConfig({
  base: '/codie/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg', 'apple-touch-icon.png'],
      workbox: { globPatterns: ['**/*.{js,css,html,svg,png,woff2}'] },
      manifest: {
        name: 'Codie',
        short_name: 'Codie',
        description: 'Letter tracing and color-by-number for Codie.',
        display: 'fullscreen',
        orientation: 'any',
        background_color: '#4fb3ff',
        theme_color: '#4fb3ff',
        icons: [{ src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }],
      },
    }),
  ],
});
