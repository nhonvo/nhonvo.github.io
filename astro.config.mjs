import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://nhonvo.github.io',
  output: 'static',
  build: {
    // Outputs dist/index.html and dist/cv.html so existing /cv.html bookmarks stay valid
    format: 'file',
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
