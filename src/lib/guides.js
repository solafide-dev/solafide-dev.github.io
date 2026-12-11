import { readFileSync, existsSync } from 'node:fs';
import { getCollection } from 'astro:content';

// A project's guides in reading order, each with its title, a one-line description
// and its content entry. Order and descriptions come from the README's table of
// guides (rows like "| [Title](docs/name.md) | What it covers |"). A guide the README
// does not list is added at the end, titled by its first heading.
export async function guidesFor(project) {
  const entries = (await getCollection('docs')).filter((e) => e.id.startsWith(`${project.slug}/docs/`));
  const byName = new Map(entries.map((e) => [e.id.split('/').pop(), e]));

  const readme = `projects/${project.slug}/README.md`;
  const text = existsSync(readme) ? readFileSync(readme, 'utf8') : '';
  const guides = [];
  for (const m of text.matchAll(/^\|\s*\[([^\]]+)\]\(docs\/([\w-]+)\.md\)\s*\|\s*([^|]*?)\s*\|/gm)) {
    const entry = byName.get(m[2]);
    if (!entry) continue;
    guides.push({ name: m[2], title: m[1], about: m[3], entry });
    byName.delete(m[2]);
  }
  for (const [name, entry] of [...byName].sort()) {
    const heading = entry.body?.match(/^#\s+(.+)$/m);
    guides.push({ name, title: heading ? heading[1] : name, about: '', entry });
  }
  return guides;
}
