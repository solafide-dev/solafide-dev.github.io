import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { intros } from '../data/confessions/intros.js';

// The creeds and confessions at /creeds-and-confessions/: how they are grouped, in what
// order, and what each is called in the list beside every page.
//
// The four creeds are read here: each has its historic text in
// src/data/confessions/<slug>.json (made by scripts/confessions/build-creeds.mjs) and our
// modern English in src/data/confessions/modern.js. The seven confessions are not hosted:
// each page is a short history and a link to a church's own edition, all from
// src/data/confessions/intros.js.

export const groups = [
  {
    id: 'the-creeds',
    name: 'The creeds',
    about:
      'Four statements from the early church, held in common by most Christians: what the church believes about God, and about Christ, who is both God and man. Each can be read here, in modern English and in its original English.',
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
      'A confession and two catechisms written in London in the 1640s by the Westminster Assembly. Each page here is a short history, with a link to read it in full.',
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
      'The confession of the Particular Baptist churches of England and Wales, endorsed in 1689, which follows the Westminster Confession closely and differs from it chiefly on baptism and the church. The page here is a short history, with a link to read it in full.',
    docs: [['london-baptist-1689', 'The London Baptist Confession of 1689']],
  },
  {
    id: 'three-forms-of-unity',
    name: 'The Three Forms of Unity',
    about:
      'Three documents of the Reformed churches of the Netherlands and Germany, held together as one standard since the Synod of Dort in 1618-1619. Each page here is a short history, with a link to read it in full.',
    docs: [
      ['belgic-confession', 'The Belgic Confession'],
      ['heidelberg-catechism', 'The Heidelberg Catechism'],
      ['canons-of-dort', 'The Canons of Dort'],
    ],
  },
];

export const BASE = '/creeds-and-confessions/';
export const href = (slug) => `${BASE}${slug}/`;

// A creed's historic text, read from its JSON file.
const dir = join(process.cwd(), 'src/data/confessions');
const texts = {};
export function creedText(slug) {
  return (texts[slug] ??= JSON.parse(readFileSync(join(dir, `${slug}.json`), 'utf8')));
}

// Every document, in order: { slug, short, title, date, hosted, intro, group }. `hosted`
// is true for a creed, whose text is on its page.
export function all() {
  return groups.flatMap((group) =>
    group.docs.map(([slug, short]) => {
      const intro = intros[slug];
      if (!intro) throw new Error(`src/data/confessions/intros.js has nothing for ${slug}`);
      const hosted = group.id === 'the-creeds';
      if (!hosted && !intro.read?.href) throw new Error(`${slug}: no link to read it (read.href in intros.js)`);
      const title = hosted ? creedText(slug).title : intro.title;
      return { slug, short, title, date: intro.date, hosted, intro, group: group.id };
    }),
  );
}

// The groups, each with its documents.
export function listed() {
  const docs = all();
  return groups.map((g) => ({ ...g, docs: docs.filter((d) => d.group === g.id) }));
}
