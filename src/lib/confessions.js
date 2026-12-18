import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { intros } from '../data/confessions/intros.js';

// The creeds and confessions shown at /creeds-and-confessions/. Each document is one JSON
// file, src/data/confessions/<slug>.json (made by scripts/confessions/; the format is in
// README.md). This file says how they are grouped, in what order, and what each is called
// in the list beside every page. A file whose name starts with "_" is a fixture for
// working on the pages, and is left out unless CONFESSION_SAMPLES=1 is set.
// CONFESSIONS_DIR points the build at another folder of documents, for trying them out.

export const groups = [
  {
    id: 'the-creeds',
    name: 'The creeds',
    about:
      'Four statements from the early church, held in common by most Christians: what the church believes about God, and about Christ, who is both God and man.',
    docs: [
      ['apostles-creed', "The Apostles' Creed"],
      ['nicene-creed', 'The Nicene Creed'],
      ['chalcedonian-definition', 'The Definition of Chalcedon'],
      ['athanasian-creed', 'The Athanasian Creed'],
    ],
  },
  {
    id: 'westminster-standards',
    name: 'The Westminster Standards',
    about:
      'A confession and two catechisms written in London in the 1640s by the Westminster Assembly, for the churches of England, Scotland and Ireland.',
    docs: [
      ['westminster-confession', 'The Westminster Confession'],
      ['westminster-shorter-catechism', 'The Shorter Catechism'],
      ['westminster-larger-catechism', 'The Larger Catechism'],
    ],
  },
  {
    id: 'london-baptist',
    name: 'The Second London Baptist Confession',
    about:
      'The confession of the Particular Baptist churches of England and Wales, published in 1689, which follows the Westminster Confession closely and differs from it on baptism and on how churches are governed.',
    docs: [['london-baptist-1689', 'The London Baptist Confession of 1689']],
  },
  {
    id: 'three-forms-of-unity',
    name: 'The Three Forms of Unity',
    about:
      'Three documents of the Reformed churches of the Netherlands and Germany, held together as one standard since the Synod of Dort in 1618-1619.',
    docs: [
      ['belgic-confession', 'The Belgic Confession'],
      ['heidelberg-catechism', 'The Heidelberg Catechism'],
      ['canons-of-dort', 'The Canons of Dort'],
    ],
  },
];

export const BASE = '/creeds-and-confessions/';
export const href = (slug) => `${BASE}${slug}/`;

const dir = process.env.CONFESSIONS_DIR ?? join(process.cwd(), 'src/data/confessions');
const samples = process.env.CONFESSION_SAMPLES === '1';

let cache;
// Every document there is a file for: { slug: document }
export function documents() {
  if (cache) return cache;
  cache = {};
  if (!existsSync(dir)) return cache;
  for (const file of readdirSync(dir).sort()) {
    if (!file.endsWith('.json') || (file.startsWith('_') && !samples)) continue;
    const doc = JSON.parse(readFileSync(join(dir, file), 'utf8'));
    const slug = file.startsWith('_') ? file.slice(0, -5).replace(/^_+/, '') : doc.slug;
    if (!file.startsWith('_') && slug !== file.slice(0, -5)) {
      throw new Error(`${file}: its slug is "${doc.slug}"; the file must be named <slug>.json`);
    }
    cache[slug] = { ...doc, slug };
  }
  const known = new Set(groups.flatMap((g) => g.docs.map(([s]) => s)));
  const missing = [...known].filter((s) => !cache[s]);
  if (missing.length) console.warn(`[creeds and confessions] no file yet for: ${missing.join(', ')}`);
  return cache;
}

// The groups, each with the documents there are files for, in order. A document that
// is in no group (a sample) is put in a group of its own at the end.
export function listed() {
  const docs = documents();
  const out = groups
    .map((g) => ({ ...g, docs: g.docs.filter(([slug]) => docs[slug]).map(([slug, short]) => ({ slug, short, doc: docs[slug], intro: intros[slug] })) }))
    .filter((g) => g.docs.length);
  const placed = new Set(groups.flatMap((g) => g.docs.map(([s]) => s)));
  const others = Object.keys(docs).filter((s) => !placed.has(s));
  if (others.length) {
    out.push({
      id: 'samples',
      name: 'Samples',
      about: 'Fixtures for working on these pages. Not published.',
      docs: others.map((slug) => ({ slug, short: docs[slug].title, doc: docs[slug], intro: intros[slug] })),
    });
  }
  return out;
}

// --- Rendering a document's text -------------------------------------------------------

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// The id an item is linked by: "1.1" for a chapter's paragraph, "q80" for a question.
export function itemId(doc, item) {
  if (doc.kind === 'catechism') {
    const n = String(item.label ?? item.id);
    return /^q/i.test(n) ? n.toLowerCase() : `q${n}`;
  }
  return String(item.id);
}
export const sectionId = (section) => `section-${section.id}`;
export const proofId = (id, mark) => `${id}-p${mark}`;

// An item's text as HTML: paragraphs, with each proof mark "[1]" made a superscript link
// to its proof texts (the popup opens on it; without scripting it goes to the list of
// proofs under the item). A mark with no proof is left as it is.
export function textHtml(text, proofs, id) {
  const marks = new Map((proofs ?? []).filter((p) => p.mark != null).map((p) => [String(p.mark), p]));
  return String(text ?? '')
    .split(/\n{2,}/)
    .map((para) =>
      escape(para.trim()).replace(/\[([^\]\s]{1,4})\]/g, (whole, mark) => {
        const proof = marks.get(mark);
        if (!proof) return whole;
        // The references are on the proof's line below (its data-r); the popup reads them there.
        return `<sup><a class="pm" href="#${escape(proofId(id, mark))}">${escape(mark)}</a></sup>`;
      }),
    )
    .filter(Boolean)
    .map((p) => `<p>${p}</p>`)
    .join('');
}

export const plainHtml = (text) => textHtml(text, [], '');

// Is the document long enough to want a table of contents?
export const wantsContents = (doc) => doc.sections.filter((s) => s.title || doc.sections.length > 1).length > 2;
