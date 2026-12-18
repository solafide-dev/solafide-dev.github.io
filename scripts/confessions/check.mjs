// Checks the eleven files in src/data/confessions. Prints every failure and exits 1 if there are any.
// Usage: node scripts/confessions/check.mjs
import fs from 'node:fs';
import path from 'node:path';
import { OUT, REF_RE } from './lib.mjs';

const FILES = ['apostles-creed', 'nicene-creed', 'chalcedonian-definition', 'athanasian-creed', 'belgic-confession',
  'heidelberg-catechism', 'canons-of-dort', 'westminster-confession', 'westminster-shorter-catechism',
  'westminster-larger-catechism', 'london-baptist-1689'];
const KINDS = ['creed', 'confession', 'catechism', 'canons'];
const COUNTS = { // [what is counted, expected]
  'belgic-confession': ['sections', 37], 'heidelberg-catechism': ['items', 129], 'westminster-confession': ['sections', 33],
  'westminster-shorter-catechism': ['items', 107], 'westminster-larger-catechism': ['items', 196],
  'london-baptist-1689': ['sections', 32], 'athanasian-creed': ['items', 44],
};
// Words that are not English and would show a column of the original left in the text.
const FOREIGN = /\b(und|ist|nicht|sind|nous|croyons|sont|une|les|est|sunt|credimus|quod|Deus|Dei|Domini|Christus)\b/;
const GREEK = /[\u0370-\u03ff\u1f00-\u1fff]/;
const GERMAN = /[äöüßÄÖÜ]/;
const FRENCH = /[éèêàçù]/;
const FOOT = /[\u00b9\u00b2\u00b3\u2070-\u209f]|[a-z]\d|\*|\u2020|\u2021|\(\d+\)|\{\d+\}/;

let failures = 0;
const fail = (f, where, msg) => { failures++; console.log(`FAIL ${f} ${where}: ${msg}`); };

for (const f of FILES) {
  const file = path.join(OUT, f + '.json');
  let d;
  try { d = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { fail(f, '-', 'does not parse: ' + e.message); continue; }
  for (const k of ['slug', 'title', 'year', 'kind', 'original_language', 'source', 'sections']) if (!(k in d)) fail(f, '-', 'missing ' + k);
  if (d.slug !== f) fail(f, '-', 'slug is ' + d.slug);
  if (!KINDS.includes(d.kind)) fail(f, '-', 'kind ' + d.kind);
  for (const k of ['name', 'url', 'translation']) if (!d.source || !(k in d.source)) fail(f, '-', 'source lacks ' + k);
  let items = 0, proofs = 0, ids = new Set();
  for (const s of d.sections) {
    if (!('id' in s) || !('title' in s) || !Array.isArray(s.items)) fail(f, s.id, 'section shape');
    for (const it of s.items) {
      items++;
      const w = it.id;
      if (ids.has(w)) fail(f, w, 'duplicate id'); ids.add(w);
      for (const k of ['id', 'label', 'question', 'text', 'proofs', 'revision']) if (!(k in it)) fail(f, w, 'missing ' + k);
      if (d.kind === 'catechism' && (!it.question || !it.label)) fail(f, w, 'catechism item without question or label');
      const all = [it.question || '', it.text || '', it.revision ? it.revision.text : ''].join('\n');
      if (/<\/?[a-z][^>]*>|&[a-z]+;|&#\d+;/i.test(all)) fail(f, w, 'HTML left in text');
      const textNoMarks = all.replace(/\[\d+\]/g, '');
      const fm = textNoMarks.match(FOOT); if (fm) fail(f, w, `footnote-like mark "${fm[0]}"`);
      for (const re of [GREEK, GERMAN, FRENCH, FOREIGN]) { const m = all.match(re); if (m) fail(f, w, `non-English fragment "${m[0]}"`); }
      // marks <-> proofs, both ways
      const inText = [...(it.text || '').matchAll(/\[(\d+)\]/g)].map((m) => m[1]);
      const pm = (it.proofs || []).filter((p) => p.mark !== null).map((p) => String(p.mark).replace(/^\[|\]$/g, ''));
      for (const m of inText) if (!pm.includes(m)) fail(f, w, `mark [${m}] has no proof`);
      for (const m of pm) if (!inText.includes(m)) fail(f, w, `proof mark ${m} not in text`);
      if (new Set(inText).size !== inText.length) fail(f, w, 'a mark is repeated in the text');
      for (const p of it.proofs || []) {
        proofs++;
        if (!Array.isArray(p.refs) || !p.refs.length) fail(f, w, 'proof with no refs');
        for (const r of p.refs || []) if (!REF_RE.test(r)) fail(f, w, `bad ref "${r}"`);
      }
      if (it.revision !== null && it.revision !== undefined) {
        for (const k of ['label', 'text', 'source']) if (!it.revision[k]) fail(f, w, 'revision lacks ' + k);
      }
    }
  }
  const c = COUNTS[f];
  if (c) { const got = c[0] === 'sections' ? d.sections.length : items; if (got !== c[1]) fail(f, '-', `${c[1]} ${c[0]} expected, ${got} found`); }
  if (f === 'heidelberg-catechism') {
    if (d.sections.length !== 52) fail(f, '-', `52 Lord's Days expected, ${d.sections.length} found`);
    d.sections.forEach((s, i) => { if (s.title !== `Lord's Day ${i + 1}`) fail(f, s.id, 'title ' + s.title); });
  }
  if (d.kind === 'creed' && (d.sections.length !== 1 || d.sections[0].title !== null)) fail(f, '-', 'a creed is one untitled section');
  if (/westminster-(shorter|larger)/.test(f) && d.sections.length !== 1) fail(f, '-', 'catechism should be one section');
  const revs = d.sections.flatMap((s) => s.items).filter((i) => i.revision).map((i) => i.id);
  console.log(`ok   ${f}: ${d.sections.length} sections, ${items} items, ${proofs} proofs${revs.length ? ', revisions at ' + revs.join(' ') : ''}`);
}
console.log(failures ? `\n${failures} failure(s)` : '\nall checks passed');
process.exit(failures ? 1 : 0);
