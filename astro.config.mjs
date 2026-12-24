import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// ```py title="train.py"  -> shows the filename on top of the block
const codeTitle = {
  name: 'code-title',
  pre(node) {
    const title = this.options.meta?.__raw?.match(/title="([^"]+)"/)?.[1];
    if (title) node.properties['data-title'] = title;
  },
  // the themes comment grey is too faint on our dark blocks
  span(node) {
    if (typeof node.properties.style === 'string') node.properties.style = node.properties.style.replace(/#859289/i, '#a3a5ae');
  },
};

// keeps a full stop or comma on the same line as the inline math before it
const mathPunctuation = () => (tree) => {
  const walk = (node) => {
    node.children?.forEach((kid, i) => {
      const next = node.children[i + 1];
      const mark = next?.type === 'text' && next.value.match(/^[.,;:!?)]+/)?.[0];
      if (kid.properties?.className?.includes?.('katex') && mark) {
        next.value = next.value.slice(mark.length);
        node.children[i] = { type: 'element', tagName: 'span', properties: { className: ['keep'] }, children: [kid, { type: 'text', value: mark }] };
      } else walk(kid);
    });
  };
  walk(tree);
};

export default defineConfig({
  site: 'https://dhruvarao10.github.io',
  trailingSlash: 'always',
  integrations: [mdx(), sitemap()],
  // old urls from the previous site
  redirects: { '/research': '/work/', '/code': '/work/' },
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex, mathPunctuation],
    }),
    shikiConfig: { theme: 'everforest-dark', transformers: [codeTitle] },
  },
});
