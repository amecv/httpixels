import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://httpixels.com',
  output: 'static',
  build: {
    inlineStylesheets: 'auto',
  },
});
