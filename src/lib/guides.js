import { readFileSync, existsSync } from 'node:fs';
import { getCollection } from 'astro:content';

// A project's guides in reading order, each with its title, a one-line description,
// the group it belongs to and its content entry. All of that comes from the tables of
// guides in the project's README: rows like "| [Title](docs/name.md) | What it covers |",
// under a heading that names the group ("### Setting up"). A guide the README does not
// list is added at the end, titled by its first heading. A guide's name is its path
// inside docs/ without ".md": "start", or "providers/facebook" for one in a folder, which
// is also its address under the project.
export async function guidesFor(project) {
  const entries = (await getCollection('docs')).filter((e) => e.id.startsWith(`${project.slug}/docs/`));
  const byName = new Map(entries.map((e) => [e.id.slice(`${project.slug}/docs/`.length), e]));

  const readme = `projects/${project.slug}/README.md`;
  const text = existsSync(readme) ? readFileSync(readme, 'utf8') : '';
  const guides = [];
  let group = '';
  for (const line of text.split(/\r?\n/)) {
    const heading = line.match(/^#{2,4}\s+(.+?)\s*$/);
    if (heading) group = heading[1];
    const row = line.match(/^\|\s*\[([^\]]+)\]\(docs\/([\w/-]+)\.md\)\s*\|\s*([^|]*?)\s*\|/);
    const entry = row && byName.get(row[2]);
    if (!entry) continue;
    guides.push({ name: row[2], title: row[1], about: row[3], group, entry });
    byName.delete(row[2]);
  }
  for (const [name, entry] of [...byName].sort()) {
    const heading = entry.body?.match(/^#\s+(.+)$/m);
    // How the kit works inside, page by page: a group of its own, with a page for each command and provider.
    const hood = name.match(/^under-the-hood\/(?:(commands|providers)\/)?/);
    const group = hood ? `Under the hood${hood[1] ? `: ${hood[1]}` : ''}` : 'More';
    guides.push({ name, title: heading ? heading[1].replace(/`/g, '') : name, about: '', group, entry });
  }
  return guides;
}

// The same guides, gathered under their groups in the order the README has them:
// [{ name: 'Setting up', guides: [...] }, ...]
export function grouped(guides) {
  const groups = [];
  for (const guide of guides) {
    let group = groups.find((g) => g.name === guide.group);
    if (!group) groups.push((group = { name: guide.group, guides: [] }));
    group.guides.push(guide);
  }
  return groups;
}

// The project's README, which is its front page on the site. Undefined when the
// project has none.
export async function readmeFor(project) {
  return (await getCollection('readmes')).find((e) => e.id.split('/')[0] === project.slug);
}
