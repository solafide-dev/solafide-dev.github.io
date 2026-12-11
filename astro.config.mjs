import { defineConfig } from 'astro/config';

// The guides link to each other by file name ("sources.md"). On the site each guide is
// a folder, so those links are rewritten to "../sources/".
function guideLinks() {
  const walk = (node) => {
    const href = node.properties?.href;
    if (node.tagName === 'a' && typeof href === 'string') {
      const m = href.match(/^([\w-]+)\.md(#.*)?$/);
      if (m) node.properties.href = `../${m[1]}/${m[2] ?? ''}`;
    }
    node.children?.forEach(walk);
  };
  return (tree) => { walk(tree); };
}

export default defineConfig({
  site: 'https://solafide.dev',
  trailingSlash: 'always',
  markdown: {
    syntaxHighlight: false,
    rehypePlugins: [guideLinks],
  },
});
