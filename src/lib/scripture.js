// Scripture references, for the pages of What We Confess and the creeds and confessions.
//
// A reference is kept in one short form, the same one the creeds' and confessions' data
// uses for its proof texts: "Rom.1.19-Rom.1.20", "1John.1.10", "Ps.19" (a whole chapter),
// "Ps.19-Ps.20". Several references together are separated by spaces. A reader is shown
// the usual English form ("Romans 1:19-20"), and the popup (src/components/Scripture.astro)
// reads the code to fetch the verses from public/bible/bsb/<code>.json.
//
// This file is also read by astro.config.mjs (to find references in the statement's prose)
// and by scripts/bible.mjs (to name the Bible files), so it imports nothing.

// [code, name shown to a reader, name in the Berean Standard Bible's file, other names a
// writer might use]
export const BOOKS = [
  ['Gen', 'Genesis'], ['Exod', 'Exodus'], ['Lev', 'Leviticus'], ['Num', 'Numbers'],
  ['Deut', 'Deuteronomy'], ['Josh', 'Joshua'], ['Judg', 'Judges'], ['Ruth', 'Ruth'],
  ['1Sam', '1 Samuel'], ['2Sam', '2 Samuel'], ['1Kgs', '1 Kings'], ['2Kgs', '2 Kings'],
  ['1Chr', '1 Chronicles'], ['2Chr', '2 Chronicles'], ['Ezra', 'Ezra'], ['Neh', 'Nehemiah'],
  ['Esth', 'Esther'], ['Job', 'Job'], ['Ps', 'Psalms', 'Psalms', ['Psalm']], ['Prov', 'Proverbs'],
  ['Eccl', 'Ecclesiastes'], ['Song', 'Song of Solomon', 'Song of Solomon', ['Song of Songs']],
  ['Isa', 'Isaiah'], ['Jer', 'Jeremiah'], ['Lam', 'Lamentations'], ['Ezek', 'Ezekiel'],
  ['Dan', 'Daniel'], ['Hos', 'Hosea'], ['Joel', 'Joel'], ['Amos', 'Amos'], ['Obad', 'Obadiah'],
  ['Jonah', 'Jonah'], ['Mic', 'Micah'], ['Nah', 'Nahum'], ['Hab', 'Habakkuk'],
  ['Zeph', 'Zephaniah'], ['Hag', 'Haggai'], ['Zech', 'Zechariah'], ['Mal', 'Malachi'],
  ['Matt', 'Matthew'], ['Mark', 'Mark'], ['Luke', 'Luke'], ['John', 'John'], ['Acts', 'Acts'],
  ['Rom', 'Romans'], ['1Cor', '1 Corinthians'], ['2Cor', '2 Corinthians'], ['Gal', 'Galatians'],
  ['Eph', 'Ephesians'], ['Phil', 'Philippians'], ['Col', 'Colossians'],
  ['1Thess', '1 Thessalonians'], ['2Thess', '2 Thessalonians'], ['1Tim', '1 Timothy'],
  ['2Tim', '2 Timothy'], ['Titus', 'Titus'], ['Phlm', 'Philemon'], ['Heb', 'Hebrews'],
  ['Jas', 'James'], ['1Pet', '1 Peter'], ['2Pet', '2 Peter'], ['1John', '1 John'],
  ['2John', '2 John'], ['3John', '3 John'], ['Jude', 'Jude'], ['Rev', 'Revelation'],
].map(([code, name, bsb = name, aliases = []]) => ({ code, name, bsb, aliases }));

const byCode = new Map(BOOKS.map((b) => [b.code, b]));

// Books of one chapter, whose verses are sometimes written without it: "Jude.6" is Jude 1:6.
export const ONE_CHAPTER = new Set(['Obad', 'Phlm', '2John', '3John', 'Jude']);

// "Rom.1.19" -> { book: 'Rom', c: 1, v: 19 }; "Ps.19" -> { book: 'Ps', c: 19, v: 0 }
function point(text) {
  const m = /^([1-3]?[A-Za-z]+)\.(\d+)(?:\.(\d+))?$/.exec(text);
  if (!m || !byCode.has(m[1])) return null;
  const [c, v] = [Number(m[2]), Number(m[3] ?? 0)];
  return ONE_CHAPTER.has(m[1]) && !v && c > 1 ? { book: m[1], c: 1, v: c } : { book: m[1], c, v };
}

// "Rom.1.19-Rom.1.20" -> { from, to }. The end may also be written short: "Rom.1.19-20",
// "Rom.1.19-2.3". Null when the code is not a reference this site knows.
export function parseRef(code) {
  const [a, b] = code.split('-');
  const from = point(a);
  if (!from) return null;
  if (b === undefined) return { from, to: from };
  let to = point(b);
  if (!to && /^\d+$/.test(b)) to = from.v ? { ...from, v: Number(b) } : { ...from, c: Number(b) };
  if (!to && /^\d+\.\d+$/.test(b)) {
    const [c, v] = b.split('.').map(Number);
    to = { book: from.book, c, v };
  }
  return to ? { from, to } : null;
}

// The name of a book as a reader sees it: "Psalm 19", but "Psalms 19-20".
const nameOf = (book, one) => (book === 'Ps' && one ? 'Psalm' : byCode.get(book).name);

// "Rom.1.19-Rom.1.20" -> "Romans 1:19-20". A code that cannot be read is returned as it is.
export function formatRef(code) {
  const r = parseRef(code);
  if (!r) return code;
  const { from, to } = r;
  const at = (p) => (p.v ? `${p.c}:${p.v}` : `${p.c}`);
  if (from.book !== to.book) return `${nameOf(from.book, true)} ${at(from)} - ${nameOf(to.book, true)} ${at(to)}`;
  const one = from.c === to.c;
  const start = `${nameOf(from.book, one)} ${at(from)}`;
  if (one && from.v === to.v) return start;
  if (one) return `${start}-${to.v}`;
  return `${start}-${at(to)}`;
}

// Several codes, as one line: "Romans 2:14-15; Psalm 19:1-3"
// The book's number is kept with its name ("1\u00a0Corinthians") and a range's hyphen does
// not break ("10:10\u201118"), so a line never breaks inside a reference.
export const formatRefs = (codes) => codes.map((c) => formatRef(c).replace(/^([1-3]) /, '$1\u00a0').replace(/-/g, '\u2011')).join('; ');

// References written out in prose, as on the statement page: "(Genesis 1:26-27,
// Ephesians 2:1-3)", "1 Corinthians 12:4-11", "Romans 8:26, 28", "Psalm 19". Returns
// [{ index, length, text, code }] in the order they appear. A book named without a
// chapter is not a reference; a bare chapter ("Psalm 19") is.
const names = BOOKS.flatMap((b) => [b.name, ...b.aliases].map((n) => [n, b.code]))
  .sort((a, b) => b[0].length - a[0].length);
const bookCode = new Map(names.map(([n, code]) => [n.toLowerCase(), code]));
const nameRe = names.map(([n]) => n.replace(/ /g, '\\s+')).join('|');
// chapter, verse, end chapter or verse, end verse
const span = String.raw`(\d+)(?::(\d+))?(?:\s*[-\u2013]\s*(\d+)(?::(\d+))?)?`;
const PROSE = new RegExp(String.raw`\b(${nameRe})\s+${span}(?![\d:])`, 'g');
// After a reference, ", 28" or "; 5:3" goes on in the same book, unless a book's name follows.
const MORE = new RegExp(String.raw`^([,;]\s*)${span}(?![\d:])(?!\s+[A-Z])`);

function codeFor(book, c, v, c2, v2) {
  const at = (cc, vv) => `${book}.${cc}${vv ? `.${vv}` : ''}`;
  if (!c2) return at(c, v);
  // "1:26-27" ends at verse 27 of chapter 1; "1:4-2:3" at 2:3; "19-20" (no verse) at chapter 20.
  if (v && !v2) return `${at(c, v)}-${at(c, c2)}`;
  return `${at(c, v)}-${at(c2, v2)}`;
}

export function findRefs(text) {
  const out = [];
  PROSE.lastIndex = 0;
  let m;
  while ((m = PROSE.exec(text))) {
    const book = bookCode.get(m[1].replace(/\s+/g, ' ').toLowerCase());
    let [c, v, c2, v2] = m.slice(2, 6).map((x) => (x ? Number(x) : 0));
    out.push({ index: m.index, length: m[0].length, text: m[0], code: codeFor(book, c, v, c2, v2) });
    // A list in one book: "Romans 8:26, 28" or "Psalm 19:1; 119:105".
    let at = m.index + m[0].length;
    let more;
    while ((more = MORE.exec(text.slice(at)))) {
      const [n1, n2, n3, n4] = more.slice(2, 6).map((x) => (x ? Number(x) : 0));
      // "28" after "8:26" is a verse of chapter 8; "5:3" is chapter and verse.
      const [cc, vv, cc2, vv2] = n2 ? [n1, n2, n3, n4] : v ? [c, n1, n3 ? c : 0, n3] : [n1, 0, n3, 0];
      const lead = more[1].length;
      out.push({ index: at + lead, length: more[0].length - lead, text: more[0].slice(lead), code: codeFor(book, cc, vv, cc2, vv2) });
      [c, v] = [cc2 || cc, vv2 || vv];
      at += more[0].length;
    }
    PROSE.lastIndex = at;
  }
  return out;
}

// The Bible file a code's verses are in: /bible/bsb/Rom.json
export const bookFile = (code) => `/bible/bsb/${code}.json`;
