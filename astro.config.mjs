import { defineConfig } from 'astro/config';
import { projects } from './src/data/projects.js';

// A project's README and guides are written to be read on GitHub, so their links are
// paths inside the project's repository. On the site each guide is a folder and the
// README is the project's front page, so every relative link is rewritten:
//
//   a link to a guide (docs/<name>.md)   ->  that guide's page
//   a link to anything else in the repo  ->  that file on GitHub
function repoLinks() {
  const repos = Object.fromEntries(projects.map((p) => [p.slug, p.repo]));
  // "docs/../flows/examples/weekly.md" -> "flows/examples/weekly.md"
  const tidy = (path) => {
    const out = [];
    for (const part of path.split('/')) {
      if (part === '..') out.pop();
      else if (part && part !== '.') out.push(part);
    }
    return out.join('/');
  };
  return (tree, file) => {
    const where = String(file.path ?? file.history?.[0] ?? '').replace(/\\/g, '/');
    const m = where.match(/projects\/([\w-]+)\/(README\.md|docs\/[\w-]+\.md)$/);
    if (!m || !repos[m[1]]) return;
    const [, slug, page] = m;
    const readme = page === 'README.md';
    const walk = (node) => {
      const href = node.properties?.href;
      if (node.tagName === 'a' && typeof href === 'string' && !/^([a-z][a-z0-9+.-]*:|#|\/)/i.test(href)) {
        const [target, hash = ''] = href.split(/(?=#)/);
        const path = tidy((readme ? '' : 'docs/') + target);
        const guide = path.match(/^docs\/([\w-]+)\.md$/);
        node.properties.href = guide
          ? `${readme ? '' : '../'}${guide[1]}/${hash}`
          : `https://github.com/${repos[slug]}/blob/main/${path}${hash}`;
      }
      node.children?.forEach(walk);
    };
    walk(tree);
  };
}

// Addresses that have moved. Each old one sends its reader to where that subject is now.
const moved = {
  // The project was called Sermon Indexer, at /sermon-index/, before it became Sermon Kit.
  '/sermon-index': '/sermon-kit/',
  '/sermon-index/getting-started': '/sermon-kit/start/',
  '/sermon-index/sources': '/sermon-kit/website-from-posts/',
  '/sermon-index/backfill': '/sermon-kit/old-recordings/',
  '/sermon-index/weekly': '/sermon-kit/automate-the-week/',
  '/sermon-index/fixing-things': '/sermon-kit/fixing-things/',
  '/sermon-index/updating': '/sermon-kit/updating/',
  '/sermon-index/data-format': '/sermon-kit/data-format/',
  '/sermon-index/look': '/sermon-kit/website/',
  // The agent guide was briefly docs/agents.md.
  '/sermon-kit/agents': '/sermon-kit/ai-agents/',
  // Guides replaced when the kit was rebuilt around tasks, tools and flows (version 0.2).
  '/sermon-kit/getting-started': '/sermon-kit/start/',
  '/sermon-kit/setups': '/sermon-kit/',
  '/sermon-kit/sources': '/sermon-kit/website-from-posts/',
  '/sermon-kit/weekly': '/sermon-kit/automate-the-week/',
  '/sermon-kit/backfill': '/sermon-kit/old-recordings/',
};

export default defineConfig({
  site: 'https://solafide.dev',
  trailingSlash: 'always',
  redirects: moved,
  markdown: {
    syntaxHighlight: false,
    rehypePlugins: [repoLinks],
  },
});
