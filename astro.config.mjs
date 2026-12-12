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
  // The project was called Sermon Indexer, at /sermon-index/, before it became Sermon Kit.
  redirects: {
    '/sermon-index': '/sermon-kit/',
    ...Object.fromEntries(
      ['getting-started', 'sources', 'backfill', 'weekly', 'fixing-things', 'updating', 'data-format']
        .map((g) => [`/sermon-index/${g}`, `/sermon-kit/${g}/`]),
    ),
    '/sermon-index/look': '/sermon-kit/website/',
    // The agent guide was briefly docs/agents.md.
    '/sermon-kit/agents': '/sermon-kit/ai-agents/',
  },
  markdown: {
    syntaxHighlight: false,
    rehypePlugins: [guideLinks],
  },
});
