import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

// Every project's guides and its README, read from the copies in projects/ (see
// scripts/pull-docs.mjs). A guide's id is "<project>/docs/<guide>"; a README's is
// "<project>/readme". A guide may be in a folder of docs/ (ChurchKit's providers are in
// docs/providers/), and its id then keeps the folder: "<project>/docs/providers/facebook".
const docs = defineCollection({
  loader: glob({ pattern: '*/docs/**/*.md', base: './projects' }),
});
const readmes = defineCollection({
  loader: glob({ pattern: '*/README.md', base: './projects' }),
});

// The statement of faith, What We Confess, at /what-we-confess/. Written in the site
// repository, not copied from a project. Its Scripture references become buttons that
// open the passage (scriptureRefs in astro.config.mjs).
const confess = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/confess' }),
});

export const collections = { docs, readmes, confess };
