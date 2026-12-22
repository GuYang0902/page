import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://news.guyang.site',
  output: 'static',
  build: {
    format: 'directory',
  },
});
