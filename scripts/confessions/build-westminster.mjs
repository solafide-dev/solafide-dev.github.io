// Builds the Westminster Confession, Shorter and Larger Catechisms and the 1689 Confession.
// Wording: the Creeds.json transcriptions (github.com/NonlinearFruit/Creeds.json), collated with Schaff and with
// old printings (verify-westminster.mjs, verify-old.mjs); the few readings where Creeds.json departs from the
// old printings are corrected from Schaff's text (ADOPTED below, each checked on the page image).
// American revisions: Schaff, Creeds of Christendom vols. 1 and 3 (CCEL ThML).
// usage: node build-westminster.mjs <source folder>
import fs from 'node:fs';
import path from 'node:path';
import { srcDir, writeJson, OUT, REF_RE, byId, findAll, textOf, norm } from './lib.mjs';
import { schaffDoc } from './schaff.mjs';
import { schaffWCF, schaffWSC, schaffWCFAmerican, schaffWCFAmNotes } from './schaff-westminster.mjs';
import { parseEnglishRefs } from './refs.mjs';
import { key } from './collate.mjs';
import { parseYaml } from './yaml-lite.mjs';
import { bookCode } from './lib.mjs';

const SRC = srcDir();
const J = (f) => JSON.parse(fs.readFileSync(path.join(SRC, f), 'utf8'));
const CJ = 'https://github.com/NonlinearFruit/Creeds.json';
const problems = [];
// reformed-standards/compendium (Apache-2.0): Scripture reference lists only, never wording.
const RS = 'https://github.com/reformed-standards/compendium';
const Y = (f) => parseYaml(fs.readFileSync(path.join(SRC, f), 'utf8'));

// Put a source's marks into our text, renumbered 1..n in order; marks that cannot be placed lose their place (mark null).
// reader: the source's answer with each mark as a separate token \u27e8k\u27e9; lists: [{ mark: k, refs }]
function markText(text, reader, lists) {
  const placed = lists.length ? placeMarks(text, reader) : null;
  if (!placed) return { text, proofs: lists.map((x) => ({ mark: null, refs: x.refs })), placed: false };
  const keys = new Set(lists.map((x) => x.mark));
  const clean = placed.replace(/\[(\d+)\]/g, (m, k) => (keys.has(k) ? m : ''));
  const order = [...new Set([...clean.matchAll(/\[(\d+)\]/g)].map((x) => x[1]))];
  const renum = new Map(order.map((k, i) => [k, String(i + 1)]));
  const proofs = lists.filter((x) => renum.has(x.mark)).map((x) => ({ mark: renum.get(x.mark), refs: x.refs }))
    .sort((x, y) => Number(x.mark) - Number(y.mark));
  for (const x of lists) if (!renum.has(x.mark)) proofs.push({ mark: null, refs: x.refs });
  return { text: clean.replace(/\[(\d+)\]/g, (_, k) => `[${renum.get(k)}]`), proofs, placed: true };
}

// Creeds.json sometimes joins two references with a comma ("Heb.9.12,Heb.9.25-Heb.9.26"): split them.
function cleanRefs(list, where) {
  const out = [];
  for (const r of list) for (const p of String(r).split(',')) {
    const t = p.trim(); if (!t) continue;
    if (!REF_RE.test(t)) problems.push(`${where}: reference "${t}" not in Book.c.v form, dropped`); else out.push(t);
  }
  return out;
}
function proofsOf(list, where) {
  return (list || []).map((p) => ({ mark: String(p.Id), refs: cleanRefs(p.References, where) }))
    .sort((a, b) => Number(a.mark) - Number(b.mark));
}

// ---- readings adopted from Schaff where Creeds.json departs from the old printings ----
// [document, item, Creeds.json reading, Schaff reading, evidence]; the Schaff reading must occur in Schaff's text of the item.
const ADOPTED = [
  ['wcf', '5.5', 'that they be humbled', 'that they may be humbled', 'Edinburgh 1647 (Evan Tyler), p. 11, archive.org/details/humbleadviceofas00west, page image n20'],
  ['wsc', '32', 'adoption, and sanctification', 'adoption, sanctification', 'London 1655, p. 173 (OCR: "adoption a, Sanctification")'],
  ['wsc', '43', 'which have brought thee', 'which brought thee', 'London 1655, p. 174/175 (OCR: "which brought thee out of the land of Egypt")'],
  ['wsc', '47', 'the giving of that worship', 'the giving that worship', 'London 1655, p. 175 (OCR: "the giving that wor-ship")'],
  ['wsc', '54', 'reverend use', 'reverent use', 'London 1655, p. 176 (OCR: "the holy and reverent use")'],
  ['wsc', '97q', 'required for the worthy', 'required to the worthy', 'London 1655, p. 185 (OCR: "required to the worthy receiving")'],
];
const sWCF = schaffWCF(SRC), sWSC = schaffWSC(SRC);
function adopt(doc, id, text, schaffText) {
  for (const [d, i, from, to] of ADOPTED) {
    if (d !== doc || i !== id) continue;
    if (!schaffText.replace(/\s+/g, ' ').includes(to)) throw new Error(`adopted reading "${to}" not found in Schaff ${doc} ${id}`);
    const n = text.split(from).length - 1;
    if (n !== 1) throw new Error(`adopted reading: "${from}" occurs ${n} times in ${doc} ${id}`);
    text = text.replace(from, to);
  }
  return text;
}

// ---- American revisions ----
const V1 = 'Philip Schaff, The Creeds of Christendom, vol. 1 (1877), § The Westminster Catechisms, https://ccel.org/ccel/schaff/creeds1.ix.viii.v.html';
const V3 = (sec) => `Philip Schaff, The Creeds of Christendom, vol. 3 (1877), Westminster Confession, ${sec}, https://ccel.org/ccel/schaff/creeds3.iv.xvii.ii.html`;
const am = schaffWCFAmerican(SRC);
const amById = (id) => am.find((x) => x.id === id).text;
const notes = schaffWCFAmNotes(SRC);
// Schaff's italics mark the words a note refers to: render them in quotation marks.
const noteText = (n) => {
  const node = notes.find((x) => x.n === n).node;
  let s = '';
  const rec = (c) => { if (typeof c === 'string') s += c; else if (c.tag === 'i') { s += '\u201c'; c.children.forEach(rec); s += '\u201d'; } else c.children.forEach(rec); };
  node.children.forEach(rec);
  return norm(s).replace(/^\[|\]$/g, '').replace(/\s+\u201d/g, '\u201d').replace(/\u201c\s+/g, '\u201c');
};
const strip = (s) => s.replace(/^\[(?:III\.\s*)?/, '').replace(/\]$/, '');
function revision1903() {
  const p = byId(schaffDoc(SRC, 3), 'vi.ii.iii-p11');
  const t = norm(textOf(p)); // notes are skipped by textOf
  return t.replace(/^XXV\.,\s*6\.\s*/, '');
}
const lcNote = (() => {
  const t = norm(textOf(byId(schaffDoc(SRC, 1), 'ix.viii.v-p5')));
  const m = t.match(/The textual variations[^]*?Question 109\./);
  if (!m) throw new Error('Schaff vol. 1 note on LC 109 not found');
  return m[0];
})();
const REVISIONS = {
  '20.4': { label: 'American revision, 1788', text: noteText('1665'), source: V3('ch. 20.4, note') },
  '23.3': { label: 'American revision, 1788', text: strip(amById('iv.xvii.ii-p8.1')), source: V3('ch. 23.3') },
  '25.6': { label: 'Omitted by some American churches, 1903', text: 'The Presbyterian Church in the U.S.A. in 1903 replaced this section with: ' + revision1903(), source: 'Revision of 1903, Minutes of the General Assembly of the Presbyterian Church in the U.S.A., 1903, pp. 123-26; text as printed in Schaff, The Creeds of Christendom, vol. 3 (6th ed., 1931), https://ccel.org/ccel/schaff/creeds3.vi.ii.iii.html' },
  '31.1': { label: 'American revision, 1788', text: amById('iv.xvii.ii-p10') + ' ' + amById('iv.xvii.ii-p11').replace(/^\[|\]$/g, ''), source: V3('ch. 31.1') },
  '31.2': { label: 'American revision, 1788', text: noteText('1995'), source: V3('ch. 31.2, note') },
};

// ---------------- Westminster Confession ----------------
{
  const w = J('westminster_confession_of_faith.json');
  const sections = w.Data.map((c) => ({
    id: String(c.Chapter), title: c.Title,
    items: c.Sections.map((s) => {
      const id = `${c.Chapter}.${s.Section}`;
      const sc = sWCF.find((x) => x.n === Number(c.Chapter))?.secs.find((x) => x.n === Number(s.Section));
      return {
        id, label: String(s.Section), question: null,
        text: adopt('wcf', id, s.ContentWithProofs || s.Content, sc ? sc.text : ''),
        proofs: proofsOf(s.Proofs, `WCF ${id}`),
        revision: REVISIONS[id] || null,
      };
    }),
  }));
  writeJson(path.join(OUT, 'westminster-confession.json'), {
    slug: 'westminster-confession', title: 'The Westminster Confession of Faith', year: '1646', kind: 'confession', original_language: 'English',
    source: {
      name: 'The text of the Westminster Assembly (1646; Edinburgh edition, Evan Tyler, 1647) with its Scripture proofs, as transcribed in Creeds.json, collated with Schaff, The Creeds of Christendom vol. 3 (1877); spelling as in that transcription (modernised)',
      url: CJ, translation: 'Original English',
    },
    sections,
  });
}

// ---------------- Shorter Catechism ----------------
{
  const w = J('westminster_shorter_catechism.json');
  const rsw = Y('rs-wsc.yaml').questions;
  const items = w.Data.map((q) => {
    const sq = sWSC.find((x) => x.n === q.Number) || { q: '', a: '' };
    let text = adopt('wsc', String(q.Number), q.Answer.trim(), sq.a), proofs = [];
    const rq = rsw.find((x) => x.number === q.Number);
    if (!rq) throw new Error('reformed-standards WSC lacks Q.' + q.Number);
    const verses = rq.verses || {};
    const letters = Object.keys(verses);
    if (letters.length) {
      // a letter the source puts in two places cannot become one mark: its list is given unplaced
      const uses = {};
      for (const m of rq.answer.matchAll(/\[([a-z]+)\]/g)) uses[m[1]] = (uses[m[1]] || 0) + 1;
      const dup = letters.filter((k) => uses[k] > 1);
      if (dup.length) problems.push(`wsc ${q.Number}: the source repeats [${dup.join('], [')}]; that list is given unplaced`);
      const lists = letters.filter((k) => !dup.includes(k)).map((k) => ({ mark: String(letters.indexOf(k) + 1), refs: verses[k] }));
      for (const k of letters) for (const r of verses[k]) if (!REF_RE.test(r)) problems.push(`wsc ${q.Number}: bad ref ${r}`);
      const reader = rq.answer.replace(/\s*\[([a-z]+)\]/g, (_, k) => (dup.includes(k) ? ' ' : ` \u27e8${letters.indexOf(k) + 1}\u27e9 `));
      const r = markText(text, reader, lists);
      if (!r.placed) problems.push(`wsc ${q.Number}: marks could not be placed; proofs listed unplaced`);
      text = r.text; proofs = [...r.proofs, ...dup.map((k) => ({ mark: null, refs: verses[k] }))];
    } else problems.push(`wsc ${q.Number}: no proofs in the reformed-standards file`);
    return {
      id: String(q.Number), label: String(q.Number),
      question: adopt('wsc', `${q.Number}q`, q.Question, sq.q),
      text, proofs, revision: null,
    };
  });
  writeJson(path.join(OUT, 'westminster-shorter-catechism.json'), {
    slug: 'westminster-shorter-catechism', title: 'The Westminster Shorter Catechism', year: '1647', kind: 'catechism', original_language: 'English',
    source: {
      name: 'The text of the Westminster Assembly (1647), as transcribed in Creeds.json, collated with Schaff, The Creeds of Christendom vol. 3 (1877) and the London edition of 1655; spelling as in that transcription (modernised)',
      url: CJ, translation: 'Original English',
    },
    sections: [{ id: '1', title: null, items }],
  });
}

// ---------------- Larger Catechism ----------------
{
  const w = J('westminster_larger_catechism.json');
  const items = w.Data.map((q) => ({
    id: String(q.Number), label: String(q.Number), question: q.Question,
    text: (q.AnswerWithProofs || q.Answer).trim(),
    proofs: proofsOf(q.Proofs, `WLC ${q.Number}`),
    revision: q.Number === 109 ? { label: 'American revision, 1788', text: lcNote, source: V1 } : null,
  }));
  writeJson(path.join(OUT, 'westminster-larger-catechism.json'), {
    slug: 'westminster-larger-catechism', title: 'The Westminster Larger Catechism', year: '1647', kind: 'catechism', original_language: 'English',
    source: {
      name: 'The text of the Westminster Assembly (1647; proofs as added in 1648), as transcribed in Creeds.json, checked against the editions of 1647, 1655 and 1658 on archive.org; spelling as in that transcription (modernised)',
      url: CJ, translation: 'Original English',
    },
    sections: [{ id: '1', title: null, items }],
  });
}

// ---------------- 1689 ----------------
// Proof marks and references from The Reformed Reader's edition (modern spelling; only the references and
// the places of the marks are taken from it, never its wording), carried onto the original-spelling text by
// aligning the two word by word.
function readerChapter(n) {
  const html = fs.readFileSync(path.join(SRC, 'reformedreader', `ch${String(n).padStart(2, '0')}.htm`), 'utf8');
  const flat = html.replace(/\s+/g, ' ').replace(/<sup>\s*(\d+)\s*<\/sup>/gi, ' \u27e8$1\u27e9 ').replace(/<br\s*\/?>/gi, '\n').replace(/<\/p>/gi, '\n')
    .replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"');
  const lines = flat.split('\n').map((l) => l.replace(/\s+/g, ' ').trim()).filter(Boolean);
  const ti = lines.findIndex((l) => /^Chapter\s+\d+\s*:/.test(l));
  let title = lines[ti].replace(/^Chapter\s+\d+\s*:\s*/, '');
  const inl = title.match(/^(.*?)\s+(1\.\s[\s\S]*)$/); // ch.4: title and first paragraph on one line
  if (inl) { title = inl[1]; lines.splice(ti + 1, 0, inl[2]); }
  const paras = []; let cur = null;
  for (const l of lines.slice(ti + 1)) {
    if (/^Share This Page/.test(l)) break;
    const isMarkedRefs = /^\u27e8\d+\u27e9\s*(?:[123]|I{1,3}\s)?\s*[A-Z][a-z]+/.test(l) && /\d+:\d+|\d+\s*$|;/.test(l);
    if (/^\(.*\)$/.test(l) && cur) { cur.plain.push(l.slice(1, -1)); continue; }
    if (isMarkedRefs && cur) { cur.marked += ' ' + l; continue; }
    const m = l.match(/^(\d{1,2})\.\s+([\s\S]*)$/);
    if (m) { cur = { n: Number(m[1]), text: m[2], marked: '', plain: [] }; paras.push(cur); continue; }
    if (!cur) { cur = { n: 1, text: l, marked: '', plain: [] }; paras.push(cur); continue; } // a chapter of one unnumbered paragraph
    cur.text += ' ' + l; // "Of the Old Testament." etc.
  }
  for (const p of paras) {
    p.refs = {};
    for (const r of p.marked.split(/(?=\u27e8\d+\u27e9)/)) { const rm = r.match(/^\u27e8(\d+)\u27e9([\s\S]*)$/); if (rm) p.refs[rm[1]] = rm[2].trim(); }
  }
  return { title, paras };
}
function placeMarks(orig, reader) {
  // tokens of the reader text, remembering after which word each mark stands
  const rw = [], marksAfter = [];
  for (const tok of reader.split(/\s+/).filter(Boolean)) {
    const m = tok.match(/^\u27e8(\d+)\u27e9$/);
    if (m) { marksAfter.push([rw.length - 1, m[1]]); continue; }
    rw.push(tok);
  }
  const ow = orig.split(/\s+/).filter(Boolean);
  const a = rw.map(key), b = ow.map(key);
  const n = a.length, m = b.length;
  const dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = a[i] && a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const map = new Array(n).fill(-1);
  for (let i = 0, j = 0; i < n && j < m;) {
    if (a[i] && a[i] === b[j]) { map[i] = j; i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++;
  }
  const matched = map.filter((x) => x >= 0).length;
  if (matched < 0.8 * Math.min(n, m)) return null; // the two do not line up: leave the proofs unplaced
  const at = new Map();
  for (const [ri, mark] of marksAfter) {
    let i = ri; while (i >= 0 && map[i] < 0) i--;
    const j = i < 0 ? -1 : map[i];
    if (j < 0) return null;
    if (!at.has(j)) at.set(j, []);
    at.get(j).push(mark);
  }
  return ow.map((w, j) => w + (at.get(j) || []).map((k) => `[${k}]`).join('')).join(' ');
}
{
  const w = J('london_baptist_1689.json');
  const rs89 = Y('rs-1689.yaml').chapters;
  const rsVerses = (c, a) => ((rs89.find((x) => x.number === Number(c)) || { articles: [] }).articles.find((x) => x.number === Number(a)) || {}).verses || [];
  const dropped = {};
  const LONG = { Chronicles: 'Chr', Samuel: 'Sam', Kings: 'Kgs', Corinthians: 'Cor', Thessalonians: 'Thess', Timothy: 'Tim', Peter: 'Pet', Canticles: 'Song', Romans: 'Rom', Galatians: 'Gal', Exodus: 'Exod' };
  // "Rom 8:30 Romans 9:11" -> ['Rom.8.30', 'Rom.9.11']; "Psalms 107" -> ['Ps.107']; "3John 8-10" -> ['3John.1.8'] (one-chapter book).
  // A book named without a number ("Rom etc") gives nothing, since it cannot say which references were meant.
  const ONE = ['Obad', 'Phlm', '2John', '3John', 'Jude'];
  const startsIn = (str) => [...str.matchAll(/([123])?\s?([A-Z][a-z]+)\.?\s+(\d+)(?::(\d+))?(?=[-:,;)]|\s*$)/g)].map((m) => {
    const name = LONG[m[2]] || m[2];
    const b = bookCode((m[1] || '') + name) || bookCode(name);
    if (!b) return null;
    if (ONE.includes(b) && !m[4]) return `${b}.1.${m[3]}`;
    return m[4] ? `${b}.${m[3]}.${m[4]}` : `${b}.${m[3]}`;
  }).filter(Boolean);
  const sections = [];
  for (const c of w.Data) {
    const rr = readerChapter(Number(c.Chapter));
    const items = c.Sections.map((s) => {
      const id = `${c.Chapter}.${s.Section}`;
      const p = rr.paras.find((x) => x.n === Number(s.Section));
      let text = s.Content.trim(), proofs = [];
      if (p) {
        const parsed = Object.entries(p.refs).map(([k, v]) => {
          const r = parseEnglishRefs(v);
          for (const b of r.bad) { problems.push(`1689 ${id} proof ${k}: could not read "${b}"`); (dropped[id] ||= []).push(b); }
          return { mark: k, refs: r.refs };
        });
        const plain = p.plain.map((v) => { const r = parseEnglishRefs(v); for (const b of r.bad) { problems.push(`1689 ${id} proofs: could not read "${b}"`); (dropped[id] ||= []).push(b); } return { mark: null, refs: r.refs }; });
        let placed = parsed.length ? placeMarks(text, p.text) : null;
        if (placed) {
          // a mark the page shows with no matching reference list is not carried over
          const keys = new Set(parsed.map((x) => x.mark));
          placed = placed.replace(/\[(\d+)\]/g, (m, k) => (keys.has(k) ? m : ''));
          // renumber the marks 1, 2, 3 ... within the item
          const order = [...placed.matchAll(/\[(\d+)\]/g)].map((x) => x[1]);
          const renum = new Map(order.map((k, i) => [k, String(i + 1)]));
          text = placed.replace(/\[(\d+)\]/g, (_, k) => `[${renum.get(k)}]`);
          proofs = parsed.filter((x) => renum.has(x.mark)).map((x) => ({ mark: renum.get(x.mark), refs: x.refs }))
            .sort((x, y) => Number(x.mark) - Number(y.mark));
          for (const x of parsed) if (!renum.has(x.mark)) proofs.push({ mark: null, refs: x.refs });
          proofs.push(...plain);
        } else {
          if (parsed.length) problems.push(`1689 ${id}: proof marks could not be placed; proofs listed unplaced`);
          proofs = [...parsed.map((x) => ({ mark: null, refs: x.refs })), ...plain];
        }
        proofs = proofs.filter((x) => x.refs.length);
        for (const x of proofs) for (const r of x.refs) if (!REF_RE.test(r)) problems.push(`1689 ${id}: bad ref ${r}`);
      } else problems.push(`1689 ${id}: no paragraph in the Reformed Reader edition; no proofs`);
      const rsv = rsVerses(c.Chapter, s.Section);
      for (const r of rsv) if (!REF_RE.test(r)) throw new Error(`reformed-standards 1689 ${id}: bad ref ${r}`);
      if (!proofs.length) {
        if (rsv.length) { proofs = [{ mark: null, refs: rsv }]; problems.push(`1689 ${id}: proofs taken from reformed-standards: ${rsv.join(' ')}`); }
        else problems.push(`1689 ${id}: no proofs in reformed-standards either`);
      } else if (dropped[id]) {
        const starts = dropped[id].flatMap(startsIn);
        const have = new Set(proofs.flatMap((x) => x.refs));
        const add = rsv.filter((r) => { const st = r.split('-')[0]; return starts.some((x) => st === x || (x.split('.').length === 2 && st.startsWith(x + '.'))) && !have.has(r); });
        if (add.length) proofs.push({ mark: null, refs: add });
        problems.push(`1689 ${id}: for unreadable ${JSON.stringify(dropped[id])} added from reformed-standards: ${add.join(' ') || '(nothing)'}`);
      }
      return { id, label: String(s.Section), question: null, text, proofs, revision: null };
    });
    sections.push({ id: String(c.Chapter), title: rr.title, items });
  }
  writeJson(path.join(OUT, 'london-baptist-1689.json'), {
    slug: 'london-baptist-1689', title: 'The Second London Baptist Confession of Faith', year: '1677/1689', kind: 'confession', original_language: 'English',
    source: {
      name: 'A Confession of Faith put forth by the Elders and Brethren of many Congregations of Christians (baptized upon Profession of their Faith) in London and the Country (1677; adopted 1689), in its original spelling, as transcribed in Creeds.json, checked against the London edition of 1719 on archive.org; proof references from The Reformed Reader (reformedreader.org)',
      url: CJ, translation: 'Original English',
    },
    sections,
  });
}
for (const p of problems) console.log('note:', p);
