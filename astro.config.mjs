// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// Static "vetrina" site, deployed on Cloudflare Pages.
export default defineConfig({
  site: 'https://mvca.ch',
  // '' on mvca.ch, '/mvca-site' on the provisional GitHub Pages address (set by the workflow).
  base: process.env.BASE_PATH || '/',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [tailwind(), react(), sitemap()],
  devToolbar: { enabled: false },
});
