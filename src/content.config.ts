import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

// Every project's guides, read from the copies in projects/ (see scripts/pull-docs.mjs).
// An entry's id is "<project>/docs/<guide>".
const docs = defineCollection({
  loader: glob({ pattern: '*/docs/*.md', base: './projects' }),
});

export const collections = { docs };
