// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://badalbabubhattarai.com.np',
  integrations: [sitemap()],
  trailingSlash: 'ignore',
  // Articles, videos and book notes now live together on The Ledger.
  redirects: {
    '/articles': '/ledger/#articles',
    '/videos': '/ledger/#videos',
    '/book-notes': '/ledger/#book-notes',
  },
});
