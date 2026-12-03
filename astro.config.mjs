// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

const { PUBLIC_SITE_URL } = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');

// https://astro.build/config
export default defineConfig({
  site: PUBLIC_SITE_URL || 'https://solutioncat.com',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [mdx(), sitemap()],
  // Old site URLs (static meta-refresh pages, work on any host).
  redirects: { '/team': '/about#team', '/career': '/careers', '/jobs': '/careers' },
  // Blog code blocks: light Shiki theme (copy button added by scripts/blog-post.ts).
  markdown: { shikiConfig: { theme: 'github-light' } },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  vite: {
    plugins: [tailwindcss()],
  },
});
