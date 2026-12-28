import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import { kanoniskTag } from './src/utils/taggar.ts';

/**
 * Redirect-stubbane er `noindex` og skal ikkje stå i sitemapen. Det gjeld alt
 * under /Blog/ (stor B), og tag-adresser som ikkje er sin eigen kanoniske slug.
 */
function erStubb(adresse) {
  const sti = decodeURIComponent(new URL(adresse).pathname);
  if (sti.startsWith('/Blog/')) return true;
  const tag = sti.match(/^\/blog\/tag\/([^/]+)\/$/)?.[1];
  return tag !== undefined && kanoniskTag(tag) !== tag;
}

export default defineConfig({
  site: 'https://hawk-on.github.io',
  trailingSlash: 'always',
  integrations: [react(), sitemap({ filter: side => !erStubb(side) })],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true
    }
  }
});
