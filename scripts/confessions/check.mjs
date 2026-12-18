// Checks the four creeds in src/data/confessions. Prints every failure and exits 1 if there are any.
// Usage: node scripts/confessions/check.mjs
import fs from 'node:fs';
import path from 'node:path';
import { OUT } from './lib.mjs';

const FILES = ['apostles-creed', 'nicene-creed', 'chalcedonian-definition', 'athanasian-creed'];
const COUNTS = { 'apostles-creed': 3, 'nicene-creed': 3, 'chalcedonian-definition': 1, 'athanasian-creed': 44 }; // items expected
// Words that are not English and would show a column of the original left in the text.
const FOREIGN = /\b(und|ist|nicht|sind|nous|croyons|sont|une|les|est|sunt|credimus|quod|Deus|Dei|Domini|Christus)\b/;
const GREEK = /[\u0370-\u03ff\u1f00-\u1fff]/;
const FOOT = /[\u00b9\u00b2\u00b3\u2070-\u209f]|[a-z]\d|\*|\u2020|\u2021|\(\d+\)|\{\d+\}/;

let failures = 0;
const fail = (f, where, msg) => { failures++; console.log(`FAIL ${f} ${where}: ${msg}`); };

for (const f of FILES) {
  const file = path.join(OUT, f + '.json');
  let d;
  try { d = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { fail(f, '-', 'does not parse: ' + e.message); continue; }
  for (const k of ['slug', 'title', 'year', 'kind', 'original_language', 'source', 'sections']) if (!(k in d)) fail(f, '-', 'missing ' + k);
  if (d.slug !== f) fail(f, '-', 'slug is ' + d.slug);
  if (d.kind !== 'creed') fail(f, '-', 'kind ' + d.kind);
  if (/\bc\./.test(d.year)) fail(f, '-', `year "${d.year}": write "about", not "c."`);
  for (const k of ['name', 'url', 'translation']) if (!d.source || !(k in d.source)) fail(f, '-', 'source lacks ' + k);
  if (d.sections?.length !== 1 || d.sections[0].title !== null) fail(f, '-', 'a creed is one untitled section');
  const items = d.sections?.flatMap((s) => s.items) ?? [];
  const ids = new Set();
  for (const it of items) {
    const w = it.id;
    if (ids.has(w)) fail(f, w, 'duplicate id'); ids.add(w);
    if (!it.text) fail(f, w, 'no text');
    const all = it.text || '';
    if (/<\/?[a-z][^>]*>|&[a-z]+;|&#\d+;/i.test(all)) fail(f, w, 'HTML left in text');
    const fm = all.match(FOOT); if (fm) fail(f, w, `footnote-like mark "${fm[0]}"`);
    for (const re of [GREEK, FOREIGN]) { const m = all.match(re); if (m) fail(f, w, `non-English fragment "${m[0]}"`); }
  }
  if (items.length !== COUNTS[f]) fail(f, '-', `${COUNTS[f]} items expected, ${items.length} found`);
  console.log(`ok   ${f}: ${items.length} items`);
}
console.log(failures ? `\n${failures} failure(s)` : '\nall checks passed');
process.exit(failures ? 1 : 0);
