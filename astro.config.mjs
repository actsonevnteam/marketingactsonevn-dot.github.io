import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';

const pages = process.env.HUB_TARGET === 'pages';
const base = process.env.HUB_BASE_PATH || (pages ? '/marketingactsonevn-dot.github.io/' : '/');

export default defineConfig({
  output: 'static',
  base,
  outDir: pages ? './dist-pages' : './dist',
  trailingSlash: 'always',
  integrations: [svelte()],
});
