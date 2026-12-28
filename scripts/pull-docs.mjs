// Copies each project's README and docs/ folder (with its folders, such as
// docs/providers/) from its GitHub repository into
// projects/<slug>/. The copy is committed, so the site builds without the network.
// Run with `npm run docs` after a project's guides change, then commit and push.
//
// A project lives at the top of its repository or in a folder of it (`path` in
// src/data/projects.js), so two projects can come from one repository. Each
// repository is cloned once. A project with no docs/ folder has only its README copied, and a
// guide a project names in `skip` is left out. Pictures in docs/ come with it, for the README to show.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { projects } from '../src/data/projects.js';

// DOCS_LOCAL="owner/repo=/a/folder" takes one repository from a folder, and leaves the rest as they stand here: the beta site's drafts.
const [localRepo, localFolder] = (process.env.DOCS_LOCAL ?? '').split('=');
const clones = new Map();
try {
  for (const { slug, repo, path = '', skip = [], icon } of projects) {
    if (localRepo && repo !== localRepo) continue;
    if (!clones.has(repo)) {
      const clone = mkdtempSync(join(tmpdir(), 'docs-'));
      clones.set(repo, clone);
      execFileSync('git', ['clone', '--quiet', '--depth', '1', repo === localRepo ? `file://${localFolder}` : `https://github.com/${repo}.git`, clone], { stdio: 'inherit' });
    }
    const from = join(clones.get(repo), path);
    const dest = join('projects', slug);
    rmSync(dest, { recursive: true, force: true });
    mkdirSync(dest, { recursive: true });
    if (existsSync(join(from, 'docs'))) cpSync(join(from, 'docs'), join(dest, 'docs'), { recursive: true });
    for (const name of skip) rmSync(join(dest, 'docs', `${name}.md`), { force: true });
    if (existsSync(join(from, 'README.md'))) cpSync(join(from, 'README.md'), join(dest, 'README.md'));
    // The project's own mark, for its card on the welcome page.
    if (icon) {
      if (!existsSync(join(from, icon))) throw new Error(`${repo} has no ${icon}`);
      mkdirSync(join('public', 'brand'), { recursive: true });
      cpSync(join(from, icon), join('public', 'brand', `${slug}.svg`));
    }
    console.log(`docs: ${repo}${path ? ' ' + path : ''} -> ${dest}`);
  }
} finally {
  for (const clone of clones.values()) rmSync(clone, { recursive: true, force: true, maxRetries: 3 });
}
