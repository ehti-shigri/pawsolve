import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://pawsolve-beta.vercel.app',
  integrations: [tailwind(), react()],
  outDir: 'dist',
});
