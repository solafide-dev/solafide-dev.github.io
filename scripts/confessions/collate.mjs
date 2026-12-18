// Word-level collation of two transcriptions of the same text. Differences of spelling convention
// ("fulness"/"fullness", "any thing"/"anything", "worshipped"/"worshiped"), capitals and punctuation are
// ignored; what is left are differences of wording, which are reported for checking against a printed page.
const tok = (t) => t.replace(/[\u2018\u2019]/g, "'").replace(/[—–]/g, ' ').split(/\s+/).filter(Boolean);
export function key(w) {
  return w.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '')
    .replace(/(.)\1/g, '$1') // fulness/fullness, worshipped/worshiped
    .replace(/our\b/g, 'or') // favour/favor
    .replace(/ise\b/g, 'ize');
}
// Myers-free LCS on keys (sections are short enough).
function lcs(a, b) {
  const n = a.length, m = b.length;
  const dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const hunks = []; let i = 0, j = 0, h = null;
  const flush = () => { if (h) { hunks.push(h); h = null; } };
  while (i < n || j < m) {
    if (i < n && j < m && a[i] === b[j]) { flush(); i++; j++; continue; }
    h ??= { i, j, a: [], b: [] };
    if (j < m && (i === n || dp[i][j + 1] >= dp[i + 1][j])) { h.b.push(j); j++; } else { h.a.push(i); i++; }
  }
  flush();
  return hunks;
}
export function collate(textA, textB) {
  const A = tok(textA), B = tok(textB);
  const ka = A.map(key).filter((x) => x !== ''), kb = B.map(key).filter((x) => x !== '');
  const Aw = A.filter((w) => key(w) !== ''), Bw = B.filter((w) => key(w) !== '');
  const out = [];
  for (const h of lcs(ka, kb)) {
    const sa = h.a.map((x) => ka[x]).join(''), sb = h.b.map((x) => kb[x]).join('');
    if (sa === sb) continue; // "any thing" vs "anything", "fore-ordained" vs "foreordained"
    const ctx = Aw.slice(Math.max(0, (h.a[0] ?? h.i) - 4), h.a[0] ?? h.i).join(' ');
    out.push({ a: h.a.map((x) => Aw[x]).join(' '), b: h.b.map((x) => Bw[x]).join(' '), ctx });
  }
  return out;
}
