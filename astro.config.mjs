// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  site: 'https://jhordie.me',
  compressHTML: true,
  redirects: {
    '/laboratorio-sql': '/tool/lab-sql',
  },
  integrations: [
    react(),
    sitemap({ filter: (page) => !/^\/(expo|tool|laboratorio-sql)(\/|$)/.test(new URL(page).pathname) }),
  ],
  adapter: vercel(),
  vite: {
    plugins: [tailwindcss()]
  }
});
