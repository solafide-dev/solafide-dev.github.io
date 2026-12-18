// Looks up readings in the OCR text of an old printing. Both the OCR and the phrase are reduced to a
// letter skeleton (long s, u/v, i/j, doubled letters, final e and punctuation levelled out), so that
// "reverend use" matches "reverend uſe" and "worshipped" matches "worſhiped".
import fs from 'node:fs';

export function skeleton(s) {
  return s.toLowerCase()
    .replace(/ſ/g, 's').replace(/[æ]/g, 'ae').replace(/[œ]/g, 'oe')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/(\w)-\s*\n\s*(\w)/g, '$1$2') // words broken at line ends
    .replace(/[^a-z]+/g, ' ')
    .split(' ').filter(Boolean)
    .map((w) => w.replace(/v/g, 'u').replace(/j/g, 'i').replace(/y/g, 'i').replace(/(.)\1+/g, '$1').replace(/e$/, '').replace(/ck/g, 'k'))
    .join('');
}
const cache = {};
export function ocr(file) { return (cache[file] ??= skeleton(fs.readFileSync(file, 'utf8'))); }
export function count(file, phrase) {
  const t = ocr(file), p = skeleton(phrase);
  if (p.length < 8) return null;
  let n = 0, i = -1;
  while ((i = t.indexOf(p, i + 1)) !== -1) n++;
  return n;
}
