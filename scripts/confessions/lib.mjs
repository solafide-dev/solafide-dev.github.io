// Shared helpers for building src/data/confessions/*.json from downloaded sources.
// Nothing here types creed text: every word comes from a parsed source file.
import fs from 'node:fs';
import path from 'node:path';

// ---------- minimal XML/ThML parser ----------
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0' };
export function decode(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
    return ENT[e] ?? m;
  });
}
function parseAttrs(s) {
  const a = {};
  for (const m of s.matchAll(/([\w:.-]+)\s*=\s*("([^"]*)"|'([^']*)')/g)) a[m[1]] = decode(m[3] ?? m[4]);
  return a;
}
export function parseXml(xml) {
  const root = { tag: '#root', attrs: {}, children: [] };
  const stack = [root];
  const re = /<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<![^>]*>|<\?[\s\S]*?\?>|<\/([\w:.-]+)\s*>|<([\w:.-]+)((?:\s+[\w:.-]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>|([^<]+)/g;
  let m;
  while ((m = re.exec(xml))) {
    const top = stack[stack.length - 1];
    if (m[5] !== undefined) { top.children.push(decode(m[5])); continue; }
    if (m[1]) {
      // close tag: pop to matching
      let i = stack.length - 1;
      while (i > 0 && stack[i].tag !== m[1]) i--;
      if (i > 0) stack.length = i;
      continue;
    }
    if (m[2]) {
      const node = { tag: m[2], attrs: parseAttrs(m[3] || ''), children: [], parent: top };
      top.children.push(node);
      if (!m[4]) stack.push(node);
    }
  }
  return root;
}
export function* walk(node) {
  yield node;
  if (node.children) for (const c of node.children) if (typeof c !== 'string') yield* walk(c);
}
export function findAll(node, pred) { const r = []; for (const n of walk(node)) if (pred(n)) r.push(n); return r; }
export function byId(node, id) { for (const n of walk(node)) if (n.attrs && n.attrs.id === id) return n; return null; }

// Text of a node. opts.notes: 'skip' (default) | 'mark' (call opts.onNote(noteNode) and insert its return)
export function textOf(node, opts = {}) {
  let out = '';
  const rec = (n) => {
    if (typeof n === 'string') { out += n; return; }
    if (n.tag === 'note') { if (opts.onNote) out += opts.onNote(n) ?? ''; return; }
    if (n.tag === 'pb') return;
    if (opts.skip && opts.skip(n)) return;
    if (n.tag === 'br') { out += ' '; return; }
    if (n.tag === 'p' && out && opts.paras) out += '\u2029';
    for (const c of n.children) rec(c);
  };
  for (const c of node.children) rec(c);
  return out;
}
export function norm(s) {
  return s.replace(/[\s\u00a0]+/g, ' ').replace(/\u2029 ?/g, '\u2029').trim();
}

// ---------- scripture references ----------
export const BOOKS = ['Gen','Exod','Lev','Num','Deut','Josh','Judg','Ruth','1Sam','2Sam','1Kgs','2Kgs','1Chr','2Chr','Ezra','Neh','Esth','Job','Ps','Prov','Eccl','Song','Isa','Jer','Lam','Ezek','Dan','Hos','Joel','Amos','Obad','Jonah','Mic','Nah','Hab','Zeph','Hag','Zech','Mal','Matt','Mark','Luke','John','Acts','Rom','1Cor','2Cor','Gal','Eph','Phil','Col','1Thess','2Thess','1Tim','2Tim','Titus','Phlm','Heb','Jas','1Pet','2Pet','1John','2John','3John','Jude','Rev'];
const ALIAS = { Psa: 'Ps', Psalm: 'Ps', Psalms: 'Ps', Cant: 'Song', Eccles: 'Eccl', Ecc: 'Eccl', Philem: 'Phlm', Jam: 'Jas', Prv: 'Prov', Isaiah: 'Isa', Ezk: 'Ezek', Jdg: 'Judg', Mat: 'Matt', Mk: 'Mark', Jn: 'John', Ex: 'Exod', Exo: 'Exod', Dt: 'Deut', Deu: 'Deut', Phi: 'Phil', Php: 'Phil', Tit: 'Titus' };
export function bookCode(b) { if (BOOKS.includes(b)) return b; return ALIAS[b] || null; }
export const REF_RE = new RegExp(`^(${BOOKS.join('|')})\\.\\d+(\\.\\d+)?(-(${BOOKS.join('|')})\\.\\d+(\\.\\d+)?)?$`);

// ThML scripRef: parsed="|Rom|2|14|2|15;|Rom|1|19|0|0" -> refs.
export function refsFromParsed(parsed) {
  const out = [];
  for (const part of parsed.split(';')) {
    const f = part.split('|');
    if (f.length < 6) continue;
    const b = bookCode(f[1]); if (!b) throw new Error('book? ' + parsed);
    const [c1, v1, c2, v2] = f.slice(2, 6).map(Number);
    if (!c1) continue;
    const a = v1 ? `${b}.${c1}.${v1}` : `${b}.${c1}`;
    if (c2 || v2) {
      const ec = c2 || c1;
      const z = v2 ? `${b}.${ec}.${v2}` : `${b}.${ec}`;
      out.push(z === a ? a : `${a}-${z}`);
    } else out.push(a);
  }
  return out;
}

// Roman numeral helper

export function writeJson(file, obj) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(obj, null, 2) + '\n');
}
export const OUT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '../../src/data/confessions');
export function srcDir() {
  const d = process.env.CONFESSIONS_SRC || process.argv[2];
  if (!d) throw new Error('set CONFESSIONS_SRC to the folder holding the downloaded sources');
  return d;
}

// The references of one ThML scripRef, from CCEL's `parsed` attribute. The four creeds
// have none in their English text; this is kept because schaff.mjs reads every cell alike.
export function refsFromNode(n) {
  return refsFromParsed(n.attrs.parsed);
}
