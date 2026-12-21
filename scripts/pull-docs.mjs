// Copies each project's README and docs/ folder (with its folders, such as
// docs/providers/) from its GitHub repository into
// projects/<slug>/. The copy is committed, so the site builds without the network.
// Run with `npm run docs` after a project's guides change, then commit and push.
//
// A project lives at the top of its repository or in a folder of it (`path` in
// src/data/projects.js), so two projects can come from one repository. Each
// repository is cloned once. A project with `guides: false`, or with no docs/ folder,
// has only its README copied. Pictures in docs/ come with it, for the README to show.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { projects } from '../src/data/projects.js';

const clones = new Map();
try {
  for (const { slug, repo, path = '', guides = true } of projects) {
    if (!clones.has(repo)) {
      const clone = mkdtempSync(join(tmpdir(), 'docs-'));
      clones.set(repo, clone);
      execFileSync('git', ['clone', '--quiet', '--depth', '1', `https://github.com/${repo}.git`, clone], { stdio: 'inherit' });
    }
    const from = join(clones.get(repo), path);
    const dest = join('projects', slug);
    rmSync(dest, { recursive: true, force: true });
    mkdirSync(dest, { recursive: true });
    if (guides && existsSync(join(from, 'docs'))) cpSync(join(from, 'docs'), join(dest, 'docs'), { recursive: true });
    if (existsSync(join(from, 'README.md'))) cpSync(join(from, 'README.md'), join(dest, 'README.md'));
    console.log(`docs: ${repo}${path ? ' ' + path : ''} -> ${dest}`);
  }
} finally {
  for (const clone of clones.values()) rmSync(clone, { recursive: true, force: true, maxRetries: 3 });
}
