import { defineConfig } from 'astro/config';
import { projects } from './src/data/projects.js';
import { findRefs } from './src/lib/scripture.js';

// A project's README and guides are written to be read on GitHub, so their links are
// paths inside the project's repository. On the site each guide is a page and each
// README is a project's front page, so every relative link is rewritten:
//
//   a link to a guide of any project on the site  ->  that guide's page
//   a link to a project's README                  ->  that project's front page
//   a link to anything else in the repository     ->  that file on GitHub
//   a picture written as HTML (<img src="docs/images/banner.png">)  ->  that file on
//   GitHub. A picture written as Markdown is found by Astro in the copy in projects/.
//
// Two projects can share a repository (the Sermon Indexer ships inside ChurchKit), so a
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
      const guide = rest.match(/^docs\/([\w/-]+)\.md$/);
      if (guide && !(project.skip ?? []).includes(guide[1])) return `/${project.slug}/${guide[1].toLowerCase()}/`; // Astro's addresses are lower case (docs/README.md)
    }
  };
  return (tree, file) => {
    const where = String(file.path ?? file.history?.[0] ?? '').replace(/\\/g, '/');
    const m = where.match(/projects\/([\w-]+)\/(README\.md|docs\/[\w/-]+\.md)$/);
    if (!m || !bySlug[m[1]]) return;
    const project = bySlug[m[1]];
    // The folder the page is in: links are written from there (docs/, or docs/providers/).
    const folder = inside(project) + m[2].replace(/[^/]*$/, '');
    const walk = (node) => {
      const href = node.properties?.href;
      if (node.tagName === 'a' && typeof href === 'string' && !/^([a-z][a-z0-9+.-]*:|#|\/)/i.test(href)) {
        const [target, hash = ''] = href.split(/(?=#)/);
        const path = tidy(folder + target);
        const page = pageFor(project.repo, path);
        node.properties.href = page ? page + hash : `https://github.com/${project.repo}/blob/${(project.repo === 'solafide-dev/church-kit' && process.env.BETA) || 'main'}/${path}${hash}`;
      }
      // HTML written in the Markdown is still text here, so its pictures are found in it.
      if (node.type === 'raw' && typeof node.value === 'string') {
        node.value = node.value.replace(/(<img\b[^>]*?\ssrc=")([^"]+)(")/gi, (all, before, src, after) =>
          /^([a-z][a-z0-9+.-]*:|\/)/i.test(src)
            ? all
            : `${before}https://raw.githubusercontent.com/${project.repo}/main/${tidy(folder + src)}${after}`);
      }
      node.children?.forEach(walk);
    };
    walk(tree);
  };
}

// The statement of faith (src/content/confess/) writes its Scripture references in the
// prose: "(Genesis 1:26-27, Ephesians 2:1-3)". Each one is wrapped in a span that names
// the passage; the popup's script (src/components/Scripture.astro) makes it a button that
// opens the verses. Without scripting it stays plain text. Only these pages: the
// projects' guides keep their references as they are.
function scriptureRefs() {
  const skip = new Set(['a', 'code', 'pre', 'h1', 'h2', 'h3', 'h4']);
  const walk = (node) => {
    const next = [];
    for (const child of node.children ?? []) {
      if (child.type !== 'text') {
        if (child.type === 'element' && !skip.has(child.tagName)) walk(child);
        next.push(child);
        continue;
      }
      let at = 0;
      for (const ref of findRefs(child.value)) {
        if (ref.index > at) next.push({ type: 'text', value: child.value.slice(at, ref.index) });
        next.push({
          type: 'element',
          tagName: 'span',
          properties: { className: ['r'], dataR: ref.code },
          children: [{ type: 'text', value: ref.text }],
        });
        at = ref.index + ref.length;
      }
      if (at < child.value.length) next.push(at ? { type: 'text', value: child.value.slice(at) } : child);
    }
    node.children = next;
  };
  return (tree, file) => {
    const where = String(file.path ?? file.history?.[0] ?? '').replace(/\\/g, '/');
    if (where.includes('src/content/confess/')) walk(tree);
  };
}

// Addresses that have moved. Each old one sends its reader to where that subject is now.
const moved = {
  // The project was called Sermon Indexer, at /sermon-index/, before it became Sermon Kit, which became ChurchKit.
  // The website has its own guides again, as the Sermon Indexer, at /sermon-indexer/.
  '/sermon-index': '/sermon-indexer/',
  '/sermon-index/getting-started': '/church-kit/start/',
  '/sermon-index/sources': '/church-kit/website-from-posts/',
  '/sermon-index/backfill': '/church-kit/old-recordings/',
  '/sermon-index/weekly': '/church-kit/automate-the-week/',
  '/sermon-index/fixing-things': '/church-kit/fixing-things/',
  '/sermon-index/updating': '/church-kit/updating/',
  '/sermon-index/data-format': '/church-kit/data-format/',
  '/sermon-index/look': '/sermon-indexer/look/',
  // The agent guide was briefly docs/agents.md.
  '/sermon-kit/agents': '/church-kit/ai-agents/',
  // Guides replaced when the kit was rebuilt around tasks, tools and flows (version 0.2).
  '/sermon-kit/getting-started': '/church-kit/start/',
  '/sermon-kit/setups': '/church-kit/',
  '/sermon-kit/sources': '/church-kit/website-from-posts/',
  '/sermon-kit/weekly': '/church-kit/automate-the-week/',
  '/sermon-kit/backfill': '/church-kit/old-recordings/',
  // Version 0.3: the website's guide became the Sermon Indexer's own guides, and the
  // guide to writing a tool became the guide to everything a church makes for itself.
  '/sermon-kit/website': '/sermon-indexer/',
  '/sermon-kit/contributing': '/church-kit/custom/',
  // Version 0.5: Sermon Kit became ChurchKit, at /church-kit/. Every guide kept its name.
  '/sermon-kit': '/church-kit/',
  '/sermon-kit/ai-agents': '/church-kit/ai-agents/',
  '/sermon-kit/automate-the-week': '/church-kit/automate-the-week/',
  '/sermon-kit/by-yourself': '/church-kit/by-yourself/',
  '/sermon-kit/checks': '/church-kit/checks/',
  '/sermon-kit/custom': '/church-kit/custom/',
  '/sermon-kit/data-format': '/church-kit/data-format/',
  '/sermon-kit/fill-the-gaps': '/church-kit/fill-the-gaps/',
  '/sermon-kit/fixing-things': '/church-kit/fixing-things/',
  '/sermon-kit/flows': '/church-kit/flows/',
  '/sermon-kit/from-a-live-stream': '/church-kit/from-a-live-stream/',
  '/sermon-kit/how-it-works': '/church-kit/how-it-works/',
  '/sermon-kit/old-recordings': '/church-kit/old-recordings/',
  '/sermon-kit/on-a-schedule': '/church-kit/on-a-schedule/',
  '/sermon-kit/podcast-to-video': '/church-kit/podcast-to-video/',
  '/sermon-kit/publishing': '/church-kit/publishing/',
  '/sermon-kit/settings': '/church-kit/settings/',
  '/sermon-kit/start': '/church-kit/start/',
  '/sermon-kit/tasks': '/church-kit/tasks/',
  '/sermon-kit/tools': '/church-kit/tools/',
  '/sermon-kit/updating': '/church-kit/updating/',
  '/sermon-kit/website-from-posts': '/church-kit/website-from-posts/',
  '/sermon-kit/with-grokbot': '/church-kit/ai-agents/',
  '/sermon-kit/with-muse': '/church-kit/ai-agents/',
  '/sermon-kit/your-own-flow': '/church-kit/your-own-flow/',
  // Version 0.6.2: the notes for one agent each were removed. What an agent needs is where
  // the kit shows it, and what is true of a kind of agent is in Working with an AI agent.
  // Version 0.10.1: a recording with nothing else known is a part of the whole week's guide.
  '/church-kit/from-a-file': '/church-kit/automate-the-week/',
  '/church-kit/with-grokbot': '/church-kit/ai-agents/',
  '/church-kit/with-muse': '/church-kit/ai-agents/',
};

export default defineConfig({
  // The beta site (scripts/beta.sh) is the same site with drafts in it, at its own address.
  site: process.env.BETA ? 'https://beta.solafide.dev' : 'https://solafide.dev',
  trailingSlash: 'always',
  redirects: moved,
  markdown: {
    syntaxHighlight: false,
    rehypePlugins: [repoLinks, scriptureRefs],
  },
});
