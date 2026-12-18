// Schaff vol. 3's Westminster Confession (English column) and Shorter Catechism, read from the CCEL ThML.
import { byId, findAll, textOf, norm, roman } from './lib.mjs';
import { schaffDoc, rows, join } from './schaff.mjs';

export function schaffWCF(src) {
  const div = byId(schaffDoc(src, 3), 'iv.xvii.ii');
  const ch = []; let c = null, s = null;
  for (const r of rows(div, 0)) {
    const t = norm(r.text);
    if (r.kind === 'heading') {
      const m = t.match(/^Chapter ([IVXL]+)\.$/);
      if (m) { c = { n: roman(m[1]), title: null, secs: [] }; ch.push(c); s = null; }
      else if (c && !c.title && !c.secs.length) c.title = t;
      continue;
    }
    if (!c || !t) continue;
    const m = t.match(/^([IVXL]+)\.\s+(?:\[[IVXL]+\.\]\s*)?([\s\S]*)$/);
    if (m) { s = { n: roman(m[1]), text: m[2] }; c.secs.push(s); } else if (s) s.text = join(s.text, t);
  }
  for (const x of ch) for (const y of x.secs) y.text = y.text.replace(/&/g, '').replace(/\s+([,;:.])/g, '$1');
  return ch;
}

// The paragraphs Schaff prints between the tables: the American text of 23.3 and the addition to 31.
export function schaffWCFAmerican(src) {
  const div = byId(schaffDoc(src, 3), 'iv.xvii.ii');
  const ps = div.children.filter((x) => typeof x !== 'string' && (x.tag === 'p' || x.tag === 'div') && !findAll(x, (y) => y.tag === 'table').length);
  return ps.map((p) => ({ id: p.attrs.id, text: norm(textOf(p)) }));
}
// Schaff's footnotes on the English column that record the American edition's readings.
export function schaffWCFAmNotes(src) {
  const div = byId(schaffDoc(src, 3), 'iv.xvii.ii');
  return findAll(div, (n) => n.tag === 'note').map((n) => ({ n: n.attrs.n, text: norm(textOf(n)), node: n }))
    .filter((x) => /Am\. ed\./.test(x.text));
}

export function schaffWSC(src) {
  const div = byId(schaffDoc(src, 3), 'iv.xviii');
  const qs = []; let cur = null, field = null;
  for (const r of rows(div, 0)) {
    const t = norm(r.text);
    if (r.kind === 'heading' || !t) continue;
    let m = t.match(/^(?:Question|Ques)\.\s*(\d+)\.\s*([\s\S]*)$/);
    if (m) { cur = { n: Number(m[1]), q: m[2], a: '' }; qs.push(cur); field = 'q'; continue; }
    m = t.match(/^(?:Answer|Ans)\.\s*([\s\S]*)$/);
    if (m && cur) { cur.a = m[1]; field = 'a'; continue; }
    if (!cur) continue;
    if (r.kind === 'para' && field === 'a') cur.a += '\n\n' + t; else cur[field] = join(cur[field], t);
  }
  return qs;
}
