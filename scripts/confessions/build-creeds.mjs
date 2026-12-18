// Builds the four ancient creeds from Schaff, Creeds of Christendom vol. 2 (CCEL ThML).
// usage: node build-creeds.mjs <source-folder holding creeds2.xml>
import { byId, findAll, textOf, norm, writeJson, OUT, srcDir } from './lib.mjs';
import { schaffDoc, rows, join } from './schaff.mjs';
import { stripGlosses, logRemoved } from './glosses.mjs';
import path from 'node:path';

const SRC = srcDir();
const doc = schaffDoc(SRC, 2);
const V2 = 'Philip Schaff, The Creeds of Christendom, vol. 2: The Greek and Latin Creeds (New York: Harper, 1877; 6th ed. 1931), as transcribed by the Christian Classics Ethereal Library';

function item(id, label, text, refs = []) {
  return { id, label, question: null, text, proofs: refs.length ? [{ mark: null, refs }] : [], revision: null };
}
function creed(slug, title, year, original_language, url, translation, texts) {
  return {
    slug, title, year, kind: 'creed', original_language,
    source: { name: V2, url, translation },
    sections: [{ id: '1', title: null, items: texts }],
  };
}
// Paragraphs (from 'para'/'cont' cells) of the English column of a div.
function paras(divId, col) {
  const out = [];
  for (const r of rows(byId(doc, divId), col)) {
    if (r.kind === 'heading') continue;
    const t = norm(r.text);
    if (!t || /^—+$/.test(t)) continue;
    if (r.kind === 'para' || !out.length) out.push(t); else out[out.length - 1] = join(out[out.length - 1], t);
  }
  return out;
}

// 1. Apostles' Creed, received form: the English paragraphs after the heading "THE APOSTLES' CREED. (a) RECEIVED FORM."
{
  const div = byId(doc, 'iv.i.i.i');
  const ps = findAll(div, (n) => n.tag === 'p' && n.attrs.class === 'Continue').map((p) => norm(textOf(p)));
  const texts = ps.map((t, i) => item(String(i + 1), null, stripGlosses('apostles-creed', t)));
  writeJson(path.join(OUT, 'apostles-creed.json'), creed('apostles-creed', "The Apostles' Creed", '2nd century; final wording about 700', 'Latin',
    'https://ccel.org/ccel/schaff/creeds2.iv.i.i.i.html',
    "The traditional English of the Book of Common Prayer, as printed by Schaff ('Received Form')", texts));
}

// 2. Nicene Creed, received text of the Western church (Protestant column), with the Western additions Schaff prints in brackets.
{
  const ps = paras('iv.i.ii.ii', 1).filter((t) => !/^The Received Text/.test(t));
  const texts = ps.map((t, i) => item(String(i + 1), null, stripGlosses('nicene-creed', t)));
  writeJson(path.join(OUT, 'nicene-creed.json'), creed('nicene-creed', 'The Nicene Creed', '325; enlarged 381', 'Greek',
    'https://ccel.org/ccel/schaff/creeds2.iv.i.ii.ii.html',
    "The received English text of the Protestant churches (Book of Common Prayer), as printed by Schaff", texts));
}

// 3. Definition of Chalcedon: English column, one paragraph.
{
  const ps = paras('iv.i.iii', 1);
  if (ps.length !== 1) throw new Error('chalcedon paragraphs: ' + ps.length);
  writeJson(path.join(OUT, 'chalcedonian-definition.json'), creed('chalcedonian-definition', 'The Definition of Chalcedon', '451', 'Greek',
    'https://ccel.org/ccel/schaff/creeds2.iv.i.iii.html',
    'English translation printed by Schaff (1877)', [item('1', null, stripGlosses('chalcedonian-definition', ps[0]))]));
}

// 4. Athanasian Creed: the 44 numbered clauses of the English column ("Old Translation Revised").
{
  const ps = paras('iv.i.iv', 1).filter((t) => /^\d+\./.test(t));
  const texts = ps.map((t) => {
    const m = t.match(/^(\d+)\.\s*([\s\S]*)$/);
    return item(m[1], m[1], stripGlosses('athanasian-creed', m[2]));
  });
  writeJson(path.join(OUT, 'athanasian-creed.json'), creed('athanasian-creed', 'The Athanasian Creed', 'about 500', 'Latin',
    'https://ccel.org/ccel/schaff/creeds2.iv.i.iv.html',
    "The old English translation of the Book of Common Prayer, as revised and printed by Schaff ('Old Translation Revised', 1877)", texts));
}
logRemoved();
