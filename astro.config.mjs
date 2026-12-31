import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://itzlicitt.dev',
  base: '/portfolio',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
