import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
import { SITE_PAGES } from './pages.config.mjs';

// Multi-page build: each page ships its own static <title>, meta description and canonical URL,
// and 404.html is a real file that static hosts can serve with a 404 status.
// Internal pages come from pages.config.mjs (HTML shells written by `npm run pages`).
export default defineConfig({
  plugins: [react()],
  appType: 'mpa',
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'index.html'),
        privacy: resolve(__dirname, 'privacy-policy/index.html'),
        terms: resolve(__dirname, 'terms-of-use/index.html'),
        notFound: resolve(__dirname, '404.html'),
        ...Object.fromEntries(SITE_PAGES.map((p) => [p.page, resolve(__dirname, `${p.path}index.html`)])),
      },
    },
  },
});
