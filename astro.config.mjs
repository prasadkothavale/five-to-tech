import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import { defineConfig } from 'astro/config';

const base = process.env.SITE_BASE ?? (process.env.GITHUB_ACTIONS ? '/five-to-tech' : '/');

export default defineConfig({
  site: 'https://prasadkothavale.github.io',
  base,
  integrations: [mdx()],
  vite: {
    plugins: [tailwindcss()],
  },
});
