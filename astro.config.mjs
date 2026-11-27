import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://example.com', // placeholder, will be replaced by real URL after deployment
  integrations: [tailwind(), react()],
  outDir: 'dist',
  build: {
    // generate sitemap, robots, etc.
    sitemap: true,
  },
  contentCollection: {
    // Content collections are defined in src/content/collections/*.ts
  },
});
