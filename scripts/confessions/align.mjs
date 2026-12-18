// Fuzzy word alignment of a transcription against the OCR of an old printing.
// Words are levelled (long s, u/v, i/j, doubled letters, final e) and count as the same when their
// edit distance is small; each item is anchored in the OCR by a three-word sequence and aligned there.
import fs from 'node:fs';

export function wnorm(w) {
  return w.toLowerCase().replace(/ſ/g, 's').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z]/g, '').replace(/v/g, 'u').replace(/j/g, 'i').replace(/y/g, 'i')
    .replace(/(.)\1+/g, '$1').replace(/e$/, '').replace(/ck/g, 'k');
}
function lev(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i]; let best = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (cur[j] < best) best = cur[j];
    }
    if (best > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}
export const similar = (a, b) => a === b || lev(a, b, a.length >= 7 ? 2 : 1) <= (a.length >= 7 ? 2 : 1);

export class Printing {
  constructor(files) {
    const raw = files.map((f) => fs.readFileSync(f, 'utf8')).join('\n')
      .replace(/(\w)[-¬]\s*\n\s*(\w)/g, '$1$2'); // words hyphenated at line ends
    this.words = raw.split(/[\s—–-]+/).map(wnorm).filter(Boolean);
    this.idx = new Map();
    for (let i = 0; i + 2 < this.words.length; i++) {
      const k = this.words[i] + ' ' + this.words[i + 1] + ' ' + this.words[i + 2];
      if (!this.idx.has(k)) this.idx.set(k, []);
      this.idx.get(k).push(i);
    }
  }
  // Align text; returns { matched, total, extra: words of text with no counterpart, missing: OCR words skipped inside the span }
  align(text) {
    const tw = text.split(/[\s—–-]+/).filter((w) => /[A-Za-z]/.test(w));
    const tn = tw.map(wnorm);
    // collect candidate starts from all anchors, vote
    const votes = new Map();
    for (let k = 0; k + 2 < tn.length; k++) {
      const hits = this.idx.get(tn[k] + ' ' + tn[k + 1] + ' ' + tn[k + 2]);
      if (!hits || hits.length > 5) continue;
      for (const h of hits) { const s = Math.round((h - k) / 10); votes.set(s, (votes.get(s) || 0) + 1); }
    }
    if (!votes.size) return { matched: 0, total: tn.length, extra: tw, missing: [], found: false };
    const [bestBucket] = [...votes.entries()].sort((a, b) => b[1] - a[1])[0];
    const start = Math.max(0, bestBucket * 10 - 30), end = Math.min(this.words.length, bestBucket * 10 + Math.ceil(tn.length * 1.25) + 40);
    const ow = this.words.slice(start, end);
    // local alignment (Smith-Waterman-like on words) so the window's surroundings do not count
    const n = tn.length, m = ow.length;
    const S = Array.from({ length: n + 1 }, () => new Int32Array(m + 1));
    let best = 0, bi = 0, bj = 0;
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
      const d = S[i - 1][j - 1] + (similar(tn[i - 1], ow[j - 1]) ? 2 : -1);
      const v = Math.max(0, d, S[i - 1][j] - 1, S[i][j - 1] - 1);
      S[i][j] = v; if (v > best) { best = v; bi = i; bj = j; }
    }
    // traceback
    const extra = [], missing = []; let matched = 0; let i = bi, j = bj;
    const tailExtra = tw.slice(bi);
    while (i > 0 && j > 0 && S[i][j] > 0) {
      if (S[i][j] === S[i - 1][j - 1] + (similar(tn[i - 1], ow[j - 1]) ? 2 : -1)) {
        if (similar(tn[i - 1], ow[j - 1])) matched++; else { extra.unshift(tw[i - 1]); missing.unshift(ow[j - 1]); }
        i--; j--;
      } else if (S[i][j] === S[i - 1][j] - 1) { extra.unshift(tw[i - 1]); i--; }
      else { missing.unshift(ow[j - 1]); j--; }
    }
    const headExtra = tw.slice(0, i);
    return { matched, total: n, extra: [...headExtra, ...extra, ...tailExtra], missing, found: true, headExtra, tailExtra };
  }
}
