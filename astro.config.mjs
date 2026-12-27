// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { defaultLocale, locales } from './src/i18n/locales.mjs';

export default defineConfig({
  site: 'https://gotrasio.cz',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // No syntax colours: code blocks use the design tokens (global.css).
  markdown: { syntaxHighlight: false },
  i18n: {
    locales,
    defaultLocale,
    // Every language has its own prefix (/cs/, /en/). The root page picks
    // the language, see src/pages/index.astro.
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  vite: {
    build: {
      // Vite's default writes media queries as (width<=820px). Browsers from
      // before 2023 do not know that and drop every phone style.
      cssTarget: ['chrome87', 'edge88', 'firefox78', 'safari14', 'ios14'],
    },
  },
  integrations: [
    sitemap({
      // The root page only redirects to a language, so it is not listed.
      filter: (page) => page !== 'https://gotrasio.cz/',
      i18n: {
        defaultLocale,
        locales: Object.fromEntries(locales.map((l) => [l, l])),
      },
    }),
  ],
});
