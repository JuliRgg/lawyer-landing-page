// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://estudiomyaguirre.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap()],
});
