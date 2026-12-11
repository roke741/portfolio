import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  srcDir: './exposiciones/src',
  publicDir: './exposiciones/public',
  outDir: './exposiciones/dist',
  cacheDir: './node_modules/.astro-expo',
  redirects: {
    '/laboratorio-sql': '/tool/lab-sql',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
