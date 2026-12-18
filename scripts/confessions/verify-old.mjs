// Checks the Creeds.json Westminster Standards and 1689 Confession against the OCR of old printings on
// archive.org. Each item is aligned word by word with the printing (align.mjs); the report gives the share
// of words found, and for every item the words of the transcription that have no counterpart in the
// printing ("extra") and the printed words the transcription lacks ("missing"). OCR noise produces some
// of both; the rest are read on the page images.
// usage: node verify-old.mjs <source folder> [doc-name-filter]
import fs from 'node:fs';
import path from 'node:path';
import { srcDir } from './lib.mjs';
import { Printing, wnorm } from './align.mjs';

const SRC = srcDir();
const filter = process.argv[3] || '';
const J = (f) => JSON.parse(fs.readFileSync(path.join(SRC, f), 'utf8'));
const docs = [
  { name: 'Westminster Confession', ocr: ['wcf1647_djvu.txt', 'westminster1655_djvu.txt'],
    items: () => J('westminster_confession_of_faith.json').Data.flatMap((c) => c.Sections.map((s) => [`${c.Chapter}.${s.Section}`, s.Content])) },
  { name: 'Shorter Catechism', ocr: ['westminster1655_djvu.txt'],
    items: () => J('westminster_shorter_catechism.json').Data.map((q) => [`Q${q.Number}`, q.Question + ' ' + q.Answer]) },
  { name: 'Larger Catechism', ocr: ['wlc1647_djvu.txt', 'westminster1655_djvu.txt', 'wlc1658_djvu.txt'],
    items: () => J('westminster_larger_catechism.json').Data.map((q) => [`Q${q.Number}`, q.Question + ' ' + q.Answer]) },
  { name: 'London Baptist Confession 1689', ocr: ['lbc1719_djvu.txt'],
    items: () => J('london_baptist_1689.json').Data.flatMap((c) => c.Sections.map((s) => [`${c.Chapter}.${s.Section}`, s.Content])) },
];
for (const d of docs.filter((x) => x.name.includes(filter))) {
  const printing = new Printing(d.ocr.map((f) => path.join(SRC, f)));
  let tot = 0, hit = 0; const rows = [];
  for (const [id, text] of d.items()) {
    const r = printing.align(text);
    tot += r.total; hit += r.matched;
    rows.push({ id, ...r });
  }
  console.log(`== ${d.name}: ${rows.length} items, ${hit}/${tot} words (${(100 * hit / tot).toFixed(1)}%) aligned with ${d.ocr.join(' + ')}`);
  for (const r of rows) {
    const pct = r.total ? r.matched / r.total : 0;
    const shortMissing = r.missing.filter((w) => w.length >= 2);
    if (process.env.ALL || pct < 0.9 || r.extra.length) console.log(`  ${r.id} ${(100 * pct).toFixed(0)}%${r.found ? '' : ' NOT LOCATED'}  extra: [${r.extra.join(' ')}]  missing: [${shortMissing.join(' ')}]`);
  }
}
