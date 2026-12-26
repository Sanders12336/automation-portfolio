
// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'uk', 'ru'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});