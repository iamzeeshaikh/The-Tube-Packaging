// @ts-check
import { defineConfig } from 'astro/config';
import { flatSitemap } from './src/lib/sitemap-integration.mjs';
import { perfFixes } from './src/lib/perf-integration.mjs';
import { secondPhone } from './src/lib/second-phone-integration.mjs';

// SITE_ORIGIN lets the QA harness build a copy whose absolute asset URLs point
// at localhost. Production builds must always use the real domain.
const site = process.env.SITE_ORIGIN || 'https://thetubepackaging.com';

export default defineConfig({
  site,
  // one flat /sitemap.xml, generated from the build output rather than kept by
  // hand; see src/lib/sitemap-integration.mjs
  // perfFixes rewrites the finished HTML (load order, one stylesheet bundle);
  // see src/lib/perf-integration.mjs
  // secondPhone adds (980) 460-5994 beside the old number in the visible
  // contact spots; see src/lib/second-phone-integration.mjs
  integrations: [
    flatSitemap({ fallbackDate: '2026-08-29T00:00:00+00:00' }),
    secondPhone(),
    perfFixes(),
  ],
  outDir: process.env.OUT_DIR || './dist',
  trailingSlash: 'always',
  build: { format: 'directory' },
  compressHTML: false,
  devToolbar: { enabled: false },
  vite: {
    build: { assetsInlineLimit: 0 },
  },
});
