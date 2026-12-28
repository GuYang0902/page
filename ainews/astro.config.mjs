import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ainews.guyang.site',
  output: 'static',
  build: {
    format: 'directory',
    inlineStylesheets: 'always',
  },
});
