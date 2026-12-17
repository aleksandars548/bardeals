import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://bardeals.at',
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  redirects: {
    '/bars.html': '/bars/',
    '/de/bars.html': '/de/bars/',
    '/blog.html': '/blog/',
    '/de/blog.html': '/de/blog/',
    '/for-bars.html': '/for-bars/',
    '/de/for-bars.html': '/de/fuer-bars/',
    '/clubs.html': '/vienna/late-night-happy-hour/',
    '/de/clubs.html': '/de/wien/late-night-bars/',
    '/belushis.html': '/bars/belushis/',
    '/bars/bar-template.html': '/bars/',
    '/bars/belushis.html': '/bars/belushis/',
    '/bars/the-long-hall.html': '/bars/the-long-hall/',
    '/bars/the-short-hall.html': '/bars/the-short-hall/',
    '/bars/bukowski-the-pub.html': '/bars/bukowski-the-pub/',
    '/bars/charlie-ps.html': '/bars/charlie-ps/',
    '/bars/jo-and-joe-vienna.html': '/bars/jo-and-joe-vienna/',
    '/bars/hard-rock-cafe-vienna.html': '/bars/hard-rock-cafe-vienna/',
    '/bars/meinz-sportsbar.html': '/bars/meinz-sportsbar/',
    '/bars/daiquiri-shotothek.html': '/bars/daiquiri-shotothek/',
    '/bars/santos-wieden.html': '/bars/santos-wieden/',
    '/bars/admiral-arena-prater.html': '/bars/admiral-arena-prater/',
    '/bars/matiki-bar.html': '/bars/matiki-bar/',
    '/de/bars/belushis.html': '/de/bars/belushis/',
    '/de/bars/the-long-hall.html': '/de/bars/the-long-hall/',
    '/de/bars/the-short-hall.html': '/de/bars/the-short-hall/',
    '/de/bars/bukowski-the-pub.html': '/de/bars/bukowski-the-pub/',
    '/de/bars/charlie-ps.html': '/de/bars/charlie-ps/',
    '/de/bars/jo-and-joe-vienna.html': '/de/bars/jo-and-joe-vienna/',
    '/de/bars/hard-rock-cafe-vienna.html': '/de/bars/hard-rock-cafe-vienna/',
    '/de/bars/meinz-sportsbar.html': '/de/bars/meinz-sportsbar/',
    '/de/bars/daiquiri-shotothek.html': '/de/bars/daiquiri-shotothek/',
    '/de/bars/santos-wieden.html': '/de/bars/santos-wieden/',
    '/de/bars/admiral-arena-prater.html': '/de/bars/admiral-arena-prater/',
    '/de/bars/matiki-bar.html': '/de/bars/matiki-bar/',
    '/blog/best-happy-hours-vienna.html': '/blog/best-happy-hours-vienna/',
    '/de/blog/beste-happy-hours-wien.html': '/de/blog/beste-happy-hours-wien/',
    '/blog/best-sports-bars-vienna-world-cup-2026.html': '/blog/best-sports-bars-vienna/',
    '/de/blog/beste-sportsbars-wien-world-cup-2026.html': '/de/blog/beste-sportsbars-wien/',
    '/de/blog/best-sports-bars-vienna-world-cup-2026.html': '/de/blog/beste-sportsbars-wien/',
    '/blog/where-to-watch-eurovision-2026-vienna.html': '/blog/best-happy-hours-vienna/',
    '/de/blog/wo-eurovision-2026-in-wien-schauen.html': '/de/blog/beste-happy-hours-wien/',
    '/de/blog/where-to-watch-eurovision-2026-vienna.html': '/de/blog/beste-happy-hours-wien/',
  },
  integrations: [
    sitemap({
      lastmod: new Date(),
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          de: 'de-AT',
        },
      },
      filter: (page) =>
        !page.includes('/404') &&
        !page.includes('/impressum') &&
        !page.includes('/privacy') &&
        !page.includes('/datenschutz') &&
        !page.endsWith('.html'),
    }),
  ],
});
