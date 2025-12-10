import path from 'path';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import 'dotenv/config';

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'http://localhost:4321',
  output: 'static',
  base: '/',
  integrations: [react(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve('./src'),
      },
    },
    build: {
      cssCodeSplit: true,
    },
  },
  images: {
    remotePatterns: [{ protocol: 'https', hostname: '**.prismic.io' }],
    serviceEntryPoint: 'astro/assets/services/sharp',
    defaultFormats: ['webp'],
    quality: 75,
    cacheDir: './node_modules/.astro/cache/images',
  },
});
