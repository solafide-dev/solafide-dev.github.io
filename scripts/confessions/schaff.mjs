// Reading Schaff's Creeds of Christendom (CCEL ThML) two-column tables.
import fs from 'node:fs';
import path from 'node:path';
import { parseXml, byId, findAll, textOf, norm, refsFromParsed } from './lib.mjs';

const cache = {};
export function schaffDoc(src, vol) {
  return (cache[vol] ??= parseXml(fs.readFileSync(path.join(src, `creeds${vol}.xml`), 'utf8')));
}

const isEl = (c) => typeof c !== 'string';
const cellsOf = (tr) => tr.children.filter((c) => isEl(c) && (c.tag === 'td' || c.tag === 'th'));

// Text of an English cell: notes removed (Schaff's footnotes), scripRefs outside notes collected.
export function cellText(node) {
  const refs = [];
  for (const n of findAll(node, (n) => n.tag === 'scripRef')) {
    let p = n.parent, inNote = false;
    while (p && p !== node) { if (p.tag === 'note') inNote = true; p = p.parent; }
    if (!inNote && n.attrs.parsed) refs.push(...refsFromParsed(n.attrs.parsed));
  }
  const noteRefs = [];
  for (const n of findAll(node, (n) => n.tag === 'note')) {
    for (const s of findAll(n, (x) => x.tag === 'scripRef')) if (s.attrs.parsed) noteRefs.push(...refsFromParsed(s.attrs.parsed));
  }
  return { text: textOf(node), refs, noteRefs };
}

// Iterate the rows of every table in a div, in document order, yielding the cell in column `col`
// with a classification: 'heading' | 'para' (new paragraph) | 'cont' (continues the previous paragraph).
export function* rows(div, col) {
  for (const tr of findAll(div, (n) => n.tag === 'tr')) {
    const cells = cellsOf(tr);
    if (cells.length < 2) continue; // only two-column rows carry parallel texts
    const c = cells[col];
    if (!c) continue;
    const firstP = c.children.find((x) => isEl(x) && x.tag === 'p');
    const st = (c.attrs.style || '') + ';' + (tr.attrs.style || '') + ';' + ((firstP && firstP.attrs.style) || '');
    let kind;
    if (c.tag === 'th' || /text-align:\s*center/.test(st)) kind = 'heading';
    else if (/text-indent/.test(st)) kind = 'para';
    else kind = 'cont';
    yield { kind, cell: c, ...cellText(c), other: cells[col === 0 ? 1 : 0] };
  }
}

// Join a continuation onto the text so far (page breaks split cells mid-sentence).
export function join(a, b) {
  a = a.replace(/[\s\u00a0]+$/, ''); b = b.replace(/^[\s\u00a0]+/, '');
  if (!a) return b;
  if (/-$/.test(a) && /^[a-z]/.test(b)) throw new Error('hyphen split across cells: ' + a.slice(-40) + ' | ' + b.slice(0, 40));
  return a + ' ' + b;
}
export { norm };
