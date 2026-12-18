// Builds the Heidelberg Catechism, the Belgic Confession and the Canons of Dort from the English of
// Schaff, Creeds of Christendom vol. 3 (CCEL ThML).
// usage: node build-reformed.mjs <source folder: creeds3.xml, the two Lord's Day OCR texts, heidelberg_catechism.json>
import fs from 'node:fs';
import path from 'node:path';
import { byId, findAll, textOf, norm, writeJson, OUT, srcDir, roman, refsFromParsed, REF_RE } from './lib.mjs';
import { schaffDoc, rows, join, cellText } from './schaff.mjs';
import { stripGlosses, logRemoved } from './glosses.mjs';
import { lordsDays } from './lords-days.mjs';

const SRC = srcDir();
const doc = schaffDoc(SRC, 3);
const V3 = 'Philip Schaff, The Creeds of Christendom, vol. 3: The Evangelical Protestant Creeds (New York: Harper, 1877; 6th ed. 1931), as transcribed by the Christian Classics Ethereal Library';
const uniq = (a) => [...new Set(a)];
const nullProof = (refs) => (refs.length ? [{ mark: null, refs: uniq(refs) }] : []);

// ---------------- Heidelberg Catechism ----------------
{
  const qs = [];
  let cur = null, field = null;
  for (const r of rows(byId(doc, 'iv.vi'), 1)) {
    const t = norm(r.text);
    if (r.kind === 'heading') {
      const m = t.match(/^\(?Question\s*(\d+)\.$/);
      if (m) { cur = { n: Number(m[1]), q: [], a: [], refs: [] }; qs.push(cur); field = 'q'; continue; }
      if (/^Answer\.$/.test(t)) { field = 'a'; continue; }
      // Q.92 prints the Decalogue with a centred line before each commandment ("FIRST COMMANDMENT."): part of the answer
      if (field === 'a' && cur && cur.n === 92 && /COMMANDMENT\.$/.test(t)) { cur.a.push(t); continue; }
      field = null; // part headings ("THE FIRST PART.", "OF GOD THE SON.") are not part of the questions
      continue;
    }
    if (!cur || !field) { if (t) throw new Error('heidelberg: text outside a question: ' + t.slice(0, 60)); continue; }
    if (!t) continue;
    const arr = cur[field];
    if (r.kind === 'para' || !arr.length) arr.push(t); else arr[arr.length - 1] = join(arr[arr.length - 1], t);
    cur.refs.push(...r.refs);
  }
  qs.forEach((q, i) => { if (q.n !== i + 1) throw new Error('heidelberg numbering at ' + q.n); });
  // Scripture references (facts, not wording) from the Creeds.json Heidelberg; its modern wording is not used.
  const cj = JSON.parse(fs.readFileSync(path.join(SRC, 'heidelberg_catechism.json'), 'utf8'));
  const cjRefs = {};
  for (const d of cj.Data) cjRefs[d.Number] = (d.Proofs || []).map((p) => p.References.flatMap((r) => r.split(',')));
  // Creeds.json joins some references with commas; they are split here, and any that is still not a reference fails the check script.
  const { starts } = lordsDays(SRC);
  const sections = [];
  for (let d = 1; d <= 52; d++) {
    const from = starts[d], to = d === 52 ? 129 : starts[d + 1] - 1;
    sections.push({
      id: String(d), title: `Lord's Day ${d}`,
      items: qs.slice(from - 1, to).map((q) => ({
        id: String(q.n), label: String(q.n),
        question: stripGlosses('heidelberg-catechism', q.q.join('\n\n')),
        text: stripGlosses('heidelberg-catechism', q.a.join('\n\n')),
        proofs: [...nullProof(q.refs), ...(cjRefs[q.n] || []).map((refs) => ({ mark: null, refs }))],
        revision: null,
      })),
    });
  }
  writeJson(path.join(OUT, 'heidelberg-catechism.json'), {
    slug: 'heidelberg-catechism', title: 'The Heidelberg Catechism', year: '1563', kind: 'catechism', original_language: 'German',
    source: {
      name: V3, url: 'https://ccel.org/ccel/schaff/creeds3.iv.vi.html',
      translation: 'The tercentenary English translation (New York, 1863), prepared for the German Reformed Church in the United States, as printed by Schaff',
    },
    sections,
  });
}

// ---------------- Belgic Confession ----------------
{
  const arts = [];
  let cur = null, expectTitle = false;
  for (const r of rows(byId(doc, 'iv.viii'), 1)) {
    const t = norm(r.text);
    if (r.kind === 'heading') {
      const m = t.match(/^Art\.\s*([IVXL]+)\.?$/);
      if (m) { cur = { n: roman(m[1]), title: null, paras: [], refs: [], frRefs: [] }; arts.push(cur); expectTitle = true; continue; }
      if (cur && expectTitle) { cur.title = t; expectTitle = false; continue; }
      if (!cur) continue; // the title rows of the confession itself
      throw new Error('belgic: unexpected heading ' + t);
    }
    if (!cur) continue; // "Revised in the National Synod, held at Dordrecht..."
    if (!t) continue;
    if (r.kind === 'para' || !cur.paras.length) cur.paras.push(t); else cur.paras[cur.paras.length - 1] = join(cur.paras[cur.paras.length - 1], t);
    cur.refs.push(...r.refs);
    // the proof texts Schaff prints are footnotes to the French column of the same row
    if (r.other) cur.frRefs.push(...cellText(r.other).noteRefs);
  }
  arts.forEach((a, i) => { if (a.n !== i + 1) throw new Error('belgic numbering at ' + a.n); });
  writeJson(path.join(OUT, 'belgic-confession.json'), {
    slug: 'belgic-confession', title: 'The Belgic Confession', year: '1561', kind: 'confession', original_language: 'French',
    source: {
      name: V3, url: 'https://ccel.org/ccel/schaff/creeds3.iv.viii.html',
      translation: "The English text authorized by the Reformed (Dutch) Church in America and printed in its Constitution (translated from the Latin of the Synod of Dort's revision, 1619), as printed by Schaff",
    },
    sections: arts.map((a) => ({
      id: String(a.n), title: a.title,
      items: [{
        id: `${a.n}.1`, label: null, question: null,
        text: stripGlosses('belgic-confession', a.paras.join('\n\n')),
        proofs: [...nullProof(a.refs), ...nullProof(a.frRefs.filter((r) => !a.refs.includes(r)))],
        revision: null,
      }],
    })),
  });
}

// ---------------- Canons of Dort ----------------
{
  const div = byId(doc, 'iv.xvi');
  const start = findAll(div, (n) => n.attrs && n.attrs.id === 'iv.xvi-p355.1')[0];
  // the English begins after Schaff's heading "The Canons of the Synod of Dort, As held by the Reformed [Dutch] Church in America."
  const kids = div.children.filter((c) => typeof c !== 'string');
  const from = kids.indexOf(start);
  const heads = [];
  let cur = null, art = null, lastWasHead = false;
  for (const p of kids.slice(from + 1)) {
    if (p.tag !== 'p') continue;
    const st = p.attrs.style || '';
    const t = norm(textOf(p));
    if (!t || /font-size:smaller/.test(st) && !/text-align:center/.test(st)) continue; // Schaff's editorial notes, the subscription line
    if (/margin-left:\.25in/.test(st)) continue; // "Here follow the names ..."
    if (/text-align:center/.test(st)) {
      if (/HEADS? OF DOCTRINE/.test(t)) { cur = { name: t, title: null, items: [] }; heads.push(cur); art = null; lastWasHead = true; continue; }
      if (/^Conclusion\.$/i.test(t)) { cur = { name: 'Conclusion', title: null, items: [], conclusion: true }; heads.push(cur); art = null; continue; }
      if (cur && lastWasHead) { cur.title = t; lastWasHead = false; continue; }
      if (!cur) continue; // "As held by the Reformed [Dutch] Church in America."
      throw new Error('canons: unexpected centred line ' + t);
    }
    lastWasHead = false;
    if (!cur) continue;
    const refs = findAll(p, (n) => n.tag === 'scripRef' && n.attrs.parsed).flatMap((n) => refsFromParsed(n.attrs.parsed));
    const m = t.match(/^A[a-z]t\.\s*([IVXL]+)\.\s*([\s\S]*)$/);
    if (m && !cur.conclusion) { art = { n: roman(m[1]), paras: [m[2]], refs: [...refs] }; cur.items.push(art); continue; }
    if (cur.conclusion) { cur.items.push({ n: cur.items.length + 1, paras: [t], refs }); continue; }
    if (!art) throw new Error('canons: paragraph before first article: ' + t.slice(0, 50));
    art.paras.push(t); art.refs.push(...refs);
  }
  const ids = ['1', '2', '3-4', '5', 'conclusion'];
  heads.forEach((h, i) => { if (!h.conclusion) h.items.forEach((a, j) => { if (a.n !== j + 1) throw new Error(`canons ${h.name} numbering at ${a.n}`); }); });
  writeJson(path.join(OUT, 'canons-of-dort.json'), {
    slug: 'canons-of-dort', title: 'The Canons of Dort', year: '1619', kind: 'canons', original_language: 'Latin',
    source: {
      name: V3, url: 'https://ccel.org/ccel/schaff/creeds3.iv.xvi.html',
      translation: 'The English text of the Constitution of the Reformed (Dutch) Church in America, as printed by Schaff; it contains the positive articles and the Conclusion, without the rejections of errors',
    },
    sections: heads.map((h, i) => ({
      id: ids[i],
      title: h.conclusion ? h.name : `${h.name} ${h.title}`,
      items: h.items.map((a) => ({
        id: `${ids[i]}.${a.n}`, label: h.conclusion ? null : `Article ${a.n}`, question: null,
        text: stripGlosses('canons-of-dort', a.paras.join('\n\n')),
        proofs: nullProof(a.refs), revision: null,
      })),
    })),
  });
}
logRemoved();
