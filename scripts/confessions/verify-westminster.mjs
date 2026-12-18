// Collates the Creeds.json Westminster Confession and Shorter Catechism with Schaff's printing (1877),
// section by section, and prints every difference of wording (spelling and punctuation ignored).
// usage: node verify-westminster.mjs <source folder>
import fs from 'node:fs';
import path from 'node:path';
import { srcDir } from './lib.mjs';
import { schaffWCF, schaffWSC } from './schaff-westminster.mjs';
import { collate } from './collate.mjs';

const SRC = srcDir();
const wcf = JSON.parse(fs.readFileSync(path.join(SRC, 'westminster_confession_of_faith.json'), 'utf8'));
const sw = schaffWCF(SRC);
let n = 0, secs = 0;
console.log('== Westminster Confession: Creeds.json (A) vs Schaff 1877 (B)');
for (const c of wcf.Data) {
  const sc = sw.find((x) => x.n === Number(c.Chapter));
  for (const s of c.Sections) {
    const ss = sc && sc.secs.find((x) => x.n === Number(s.Section));
    if (!ss) { console.log(`${c.Chapter}.${s.Section}  not found in Schaff`); continue; }
    secs++;
    for (const d of collate(s.Content, ss.text)) { n++; console.log(`${c.Chapter}.${s.Section}  A: "${d.a}"  B: "${d.b}"   after "${d.ctx}"`); }
  }
}
console.log(`compared ${secs} sections, ${n} differences of wording`);

const wsc = JSON.parse(fs.readFileSync(path.join(SRC, 'westminster_shorter_catechism.json'), 'utf8'));
const ss = schaffWSC(SRC);
n = 0;
console.log('== Shorter Catechism: Creeds.json (A) vs Schaff 1877 (B)');
for (const q of wsc.Data) {
  const s = ss.find((x) => x.n === q.Number);
  if (!s) { console.log(`Q${q.Number} not found in Schaff`); continue; }
  for (const d of [...collate(q.Question, s.q), ...collate(q.Answer, s.a)]) { n++; console.log(`Q${q.Number}  A: "${d.a}"  B: "${d.b}"   after "${d.ctx}"`); }
}
console.log(`compared ${ss.length} Schaff questions, ${n} differences of wording`);
