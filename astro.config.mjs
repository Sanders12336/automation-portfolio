// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://automation-portfolio-3os.pages.dev',

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'uk', 'ru'],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  integrations: [sitemap()],
});