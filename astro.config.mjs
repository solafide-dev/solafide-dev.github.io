import { defineConfig } from 'astro/config';
import { projects } from './src/data/projects.js';

// A project's README and guides are written to be read on GitHub, so their links are
// paths inside the project's repository. On the site each guide is a page and each
// README is a project's front page, so every relative link is rewritten:
//
//   a link to a guide of any project on the site  ->  that guide's page
//   a link to a project's README                  ->  that project's front page
//   a link to anything else in the repository     ->  that file on GitHub
//
// Two projects can share a repository (the Sermon Indexer ships inside Sermon Kit), so a
// link is first worked out as a path from the top of the repository, and then matched
// against every project that lives there.
function repoLinks() {
  const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
  // "docs/../flows/examples/weekly.md" -> "flows/examples/weekly.md"
  const tidy = (path) => {
    const out = [];
    for (const part of path.split('/')) {
      if (part === '..') out.pop();
      else if (part && part !== '.') out.push(part);
    }
    return out.join('/');
  };
  const inside = (project) => (project.path ? `${project.path}/` : '');
  // The page on the site for a file of a repository, if it has one.
  const pageFor = (repo, path) => {
    // The project in the deepest folder is tried first, so a product's files are its own.
    const here = projects.filter((p) => p.repo === repo).sort((a, b) => inside(b).length - inside(a).length);
    for (const project of here) {
      if (!path.startsWith(inside(project))) continue;
      const rest = path.slice(inside(project).length);
      if (rest === 'README.md') return `/${project.slug}/`;
      const guide = rest.match(/^docs\/([\w-]+)\.md$/);
      if (guide) return `/${project.slug}/${guide[1]}/`;
    }
  };
  return (tree, file) => {
    const where = String(file.path ?? file.history?.[0] ?? '').replace(/\\/g, '/');
    const m = where.match(/projects\/([\w-]+)\/(README\.md|docs\/[\w-]+\.md)$/);
    if (!m || !bySlug[m[1]]) return;
    const project = bySlug[m[1]];
    const folder = inside(project) + (m[2] === 'README.md' ? '' : 'docs/');
    const walk = (node) => {
      const href = node.properties?.href;
      if (node.tagName === 'a' && typeof href === 'string' && !/^([a-z][a-z0-9+.-]*:|#|\/)/i.test(href)) {
        const [target, hash = ''] = href.split(/(?=#)/);
        const path = tidy(folder + target);
        const page = pageFor(project.repo, path);
        node.properties.href = page ? page + hash : `https://github.com/${project.repo}/blob/main/${path}${hash}`;
      }
      node.children?.forEach(walk);
    };
    walk(tree);
  };
}

// Addresses that have moved. Each old one sends its reader to where that subject is now.
const moved = {
  // The project was called Sermon Indexer, at /sermon-index/, before it became Sermon Kit.
  // The website has its own guides again, as the Sermon Indexer, at /sermon-indexer/.
  '/sermon-index': '/sermon-indexer/',
  '/sermon-index/getting-started': '/sermon-kit/start/',
  '/sermon-index/sources': '/sermon-kit/website-from-posts/',
  '/sermon-index/backfill': '/sermon-kit/old-recordings/',
  '/sermon-index/weekly': '/sermon-kit/automate-the-week/',
  '/sermon-index/fixing-things': '/sermon-kit/fixing-things/',
  '/sermon-index/updating': '/sermon-kit/updating/',
  '/sermon-index/data-format': '/sermon-kit/data-format/',
  '/sermon-index/look': '/sermon-indexer/look/',
  // The agent guide was briefly docs/agents.md.
  '/sermon-kit/agents': '/sermon-kit/ai-agents/',
  // Guides replaced when the kit was rebuilt around tasks, tools and flows (version 0.2).
  '/sermon-kit/getting-started': '/sermon-kit/start/',
  '/sermon-kit/setups': '/sermon-kit/',
  '/sermon-kit/sources': '/sermon-kit/website-from-posts/',
  '/sermon-kit/weekly': '/sermon-kit/automate-the-week/',
  '/sermon-kit/backfill': '/sermon-kit/old-recordings/',
  // Version 0.3: the website's guide became the Sermon Indexer's own guides, and the
  // guide to writing a tool became the guide to everything a church makes for itself.
  '/sermon-kit/website': '/sermon-indexer/',
  '/sermon-kit/contributing': '/sermon-kit/custom/',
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
