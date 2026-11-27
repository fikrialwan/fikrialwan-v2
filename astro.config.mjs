import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://fikrialwan.com',
  // One small stylesheet: inline it so the first paint does not wait on a second request.
  build: { inlineStylesheets: 'always' },
  vite: { plugins: [tailwindcss()] },
});
