// Writes the Bible the Scripture popups read: one file per book, public/bible/bsb/<code>.json
// (codes as in src/lib/scripture.js: Gen, Ps, 1John), each a list of chapters and each
// chapter a list of its verses' text. A popup fetches a book's file the first time a
// reader opens a reference in that book, so no page carries the whole Bible.
//
// The text is the Berean Standard Bible, which is in the public domain. The source is the
// copy the Sermon Indexer ships (products/sermon-index/bible/bsb.json in ChurchKit's
// repository): { "Genesis": [[verse, ...], ...], ... }. Give its path, or set BSB_JSON:
//
//   node scripts/bible.mjs ../church-kit/products/sermon-index/bible/bsb.json
//
// A few verses the confessions cite are not in the Berean Standard Bible's text, because
// the earliest manuscripts do not have them (Acts 8:37, Matthew 23:14, Mark 9:44 and 46 and
// others). Give the King James Version's file as a second path (products/sermon-index/
// bible/kjv.json, public domain) and each such verse is written as { "kjv": "..." } in
// place of an empty string, so the popup can show it and say where it is from. Nothing
// else is taken from the King James Version.
//
//   node scripts/bible.mjs <bsb.json> <kjv.json>
//
// Commit what it writes: the site is built only from what is committed. No other
// translation is to be added here: only text the site may publish, and never the ESV.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { BOOKS } from '../src/lib/scripture.js';

const from = process.argv[2] ?? process.env.BSB_JSON;
if (!from) {
  console.error('Give the path of bsb.json: node scripts/bible.mjs <path>');
  process.exit(1);
}
const bible = JSON.parse(readFileSync(from, 'utf8'));
const kjvFrom = process.argv[3] ?? process.env.KJV_JSON;
const kjv = kjvFrom ? JSON.parse(readFileSync(kjvFrom, 'utf8')) : null;
let filled = 0;
const out = new URL('../public/bible/bsb/', import.meta.url);
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

let total = 0;
for (const book of BOOKS) {
  const chapters = bible[book.bsb];
  if (!Array.isArray(chapters)) throw new Error(`${book.bsb} is not in ${from}`);
  if (kjv) {
    chapters.forEach((verses, c) => verses.forEach((verse, v) => {
      const other = kjv[book.bsb]?.[c]?.[v];
      if (!verse && other) { verses[v] = { kjv: other }; filled++; }
    }));
  }
  const text = JSON.stringify(chapters);
  writeFileSync(new URL(`${book.code}.json`, out), text);
  total += text.length;
}
const extra = Object.keys(bible).filter((name) => !BOOKS.some((b) => b.bsb === name));
if (extra.length) console.warn(`Not written (no code for them): ${extra.join(', ')}`);
if (kjv) console.log(`${filled} verses the Berean Standard Bible leaves out are given from the King James Version.`);
console.log(`Wrote ${BOOKS.length} books, ${(total / 1024 / 1024).toFixed(2)} MB, to public/bible/bsb/.`);
