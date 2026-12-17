// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// Static "vetrina" site, deployed on Cloudflare Pages.
export default defineConfig({
  site: 'https://mvca.ch',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [tailwind(), react(), sitemap()],
  devToolbar: { enabled: false },
});
