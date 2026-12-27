// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Links to other websites in articles and book notes open in a new tab.
function externalLinksInNewTab() {
  const walk = (node) => {
    if (node.type === 'element' && node.tagName === 'a' && /^https?:\/\//.test(node.properties?.href ?? '')) {
      node.properties.target = '_blank';
      node.properties.rel = ['noopener'];
    }
    node.children?.forEach(walk);
  };
  return (tree) => walk(tree);
}

export default defineConfig({
  site: 'https://badalbabubhattarai.com.np',
  integrations: [sitemap()],
  trailingSlash: 'ignore',
  markdown: { rehypePlugins: [externalLinksInNewTab] },
});
