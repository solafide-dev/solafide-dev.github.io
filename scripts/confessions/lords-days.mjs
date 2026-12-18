// The division of the Heidelberg Catechism into 52 Lord's Days, read from two old printings on archive.org
// (Schaff prints the questions without the Lord's Day headings). Returns the first question of each Lord's Day.
//  A: The Heidelberg Catechism (Reformed Church in the U.S., 1879), archive.org/details/heidelbergcatech00refo
//  B: The Commentary of Dr. Zacharias Ursinus on the Heidelberg Catechism, tr. G. W. Williard (1852),
//     archive.org/details/commentaryofdrza00ursi
// Both are OCR; each Lord's Day start is taken where it can be read, and where both can be read they must agree.
import fs from 'node:fs';
import path from 'node:path';

const ORD = ['', 'FIRST', 'SECOND', 'THIRD', 'FOURTH', 'FIFTH', 'SIXTH', 'SEVENTH', 'EIGHTH', 'NINTH', 'TENTH', 'ELEVENTH', 'TWELFTH', 'THIRTEENTH', 'FOURTEENTH', 'FIFTEENTH', 'SIXTEENTH', 'SEVENTEENTH', 'EIGHTEENTH', 'NINETEENTH'];
const TENS = { TWENTY: 20, THIRTY: 30, FORTY: 40, FIFTY: 50 };
function ordinal(w) {
  w = w.toUpperCase().replace(/\s+/g, '');
  const i = ORD.indexOf(w); if (i > 0) return i;
  const m = w.match(/^(TWENTY|THIRTY|FORTY|FIFTY)-?(\w*)$/); if (!m) return null;
  if (!m[2]) return null; // "TWENTIETH" etc
  const u = ORD.indexOf(m[2]); return u > 0 ? TENS[m[1]] + u : null;
}
const ORD_EXACT = { TWENTIETH: 20, THIRTIETH: 30, FORTIETH: 40, FIFTIETH: 50 };

function firstQAfter(lines, i, re) {
  for (let j = i + 1; j < Math.min(lines.length, i + 8); j++) {
    if (!lines[j].trim()) continue;
    if (/^[A-Z ,.'-]+$/.test(lines[j].trim())) continue; // a subtitle such as "OF PRAYER."
    const m = lines[j].match(re); return m ? Number(m[1]) : null;
  }
  return null;
}
export function lordsDays(src) {
  const a = fs.readFileSync(path.join(src, 'heidelbergcatech00refo_djvu.txt'), 'utf8').split('\n');
  const b = fs.readFileSync(path.join(src, 'commentaryofdrza00ursi_djvu.txt'), 'utf8').split('\n');
  const A = {}, B = {};
  a.forEach((l, i) => {
    const m = l.match(/^(\d+)[.,]?\s+LORD.S\s+DAY/); if (!m) return;
    const q = firstQAfter(a, i, /^[*^\s]*(?:Question\s+)?(\d+)\s*[.,—-]/); if (q) A[m[1]] = q;
  });
  b.forEach((l, i) => {
    const m = l.match(/^([A-Z-]+(?:\s*-\s*[A-Z]+)?)\s+LORD.S\s+DAY/); if (!m) return;
    const n = ordinal(m[1]) ?? ORD_EXACT[m[1].toUpperCase()]; if (!n) return;
    const q = firstQAfter(b, i, /^Question\s+(\d+)[\s.,]/); if (q) B[n] = q;
  });
  const starts = [];
  const log = [];
  for (let d = 1; d <= 52; d++) {
    const x = A[d], y = B[d];
    if (x && y && x !== y) throw new Error(`Lord's Day ${d}: sources disagree (${x} vs ${y})`);
    starts[d] = x || y;
    log.push(`${d}:${x ?? '-'}/${y ?? '-'}`);
  }
  // Starts that neither OCR text yields: inferred only when the neighbours leave a single possibility.
  for (let d = 1; d <= 52; d++) {
    if (starts[d]) continue;
    const prev = starts[d - 1], next = d === 52 ? 130 : starts[d + 1];
    if (prev && next && next - prev === 2) { starts[d] = prev + 1; log.push(`${d}: inferred ${prev + 1} (only question between ${prev} and ${next})`); }
    else throw new Error(`Lord's Day ${d}: start not found in either source`);
  }
  for (let d = 2; d <= 52; d++) if (!(starts[d] > starts[d - 1])) throw new Error(`Lord's Day order broken at ${d}`);
  return { starts, log };
}
