import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://oliverbonhamcarter.com',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  redirects: {
    '/post': '/website-guide/',
    '/post/archetypes': '/website-guide/',
    '/post/config-file': '/website-guide/',
    '/post/define-specific-og-image': '/website-guide/',
    '/post/getting-started': '/website-guide/',
    '/post/portfolio-definition': '/website-guide/',
    '/resources/hugonetlify': '/website-guide/',
    '/resources/hugotutorial': '/website-guide/',
  },
  vite: {
    preview: {
      headers: {
        'Cross-Origin-Opener-Policy': 'same-origin',
        'Cross-Origin-Embedder-Policy': 'require-corp',
      },
    },
  },
  markdown: {
    processor: unified({ rehypePlugins: [() => (tree) => {
      function visit(node) {
        if (node.type === 'element' && node.tagName === 'a') {
          const href = node.properties?.href;
          if (typeof href === 'string' && (/^https?:\/\//i.test(href) || href.startsWith('//') || href.startsWith('/live/'))) {
            node.properties.target = '_blank';
            node.properties.rel = ['noopener', 'noreferrer'];
            node.children.push({ type: 'element', tagName: 'span', properties: { className: ['sr-only'] }, children: [{ type: 'text', value: ' (opens in a new tab)' }] });
          }
        }
        for (const child of node.children || []) visit(child);
      }
      visit(tree);
    }] }),
  },
});
