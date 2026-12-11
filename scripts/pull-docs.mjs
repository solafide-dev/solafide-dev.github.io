// Copies each project's README and docs/ folder from its GitHub repository into
// projects/<slug>/. The copy is committed, so the site builds without the network.
// Run with `npm run docs`; the nightly workflow runs it and commits what changed.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { projects } from '../src/data/projects.js';

for (const { slug, repo } of projects) {
  const clone = mkdtempSync(join(tmpdir(), 'docs-'));
  try {
    execFileSync('git', ['clone', '--quiet', '--depth', '1', `https://github.com/${repo}.git`, clone], { stdio: 'inherit' });
    if (!existsSync(join(clone, 'docs'))) throw new Error(`${repo} has no docs/ folder`);
    const dest = join('projects', slug);
    rmSync(dest, { recursive: true, force: true });
    cpSync(join(clone, 'docs'), join(dest, 'docs'), { recursive: true });
    if (existsSync(join(clone, 'README.md'))) cpSync(join(clone, 'README.md'), join(dest, 'README.md'));
    console.log(`docs: ${repo} -> ${dest}`);
  } finally {
    rmSync(clone, { recursive: true, force: true, maxRetries: 3 });
  }
}
