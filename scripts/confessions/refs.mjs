// Scripture references written out in English ("2 Timothy 3:15-17; Luke 16:29, 31") to Book.chapter.verse codes.
const NAMES = {
  genesis: 'Gen', exodus: 'Exod', leviticus: 'Lev', numbers: 'Num', deuteronomy: 'Deut', joshua: 'Josh', judges: 'Judg', ruth: 'Ruth',
  '1samuel': '1Sam', '2samuel': '2Sam', '1kings': '1Kgs', '2kings': '2Kgs', '1chronicles': '1Chr', '2chronicles': '2Chr',
  ezra: 'Ezra', nehemiah: 'Neh', esther: 'Esth', job: 'Job', psalm: 'Ps', psalms: 'Ps', proverbs: 'Prov', ecclesiastes: 'Eccl',
  songofsolomon: 'Song', songofsongs: 'Song', song: 'Song', isaiah: 'Isa', jeremiah: 'Jer', lamentations: 'Lam', ezekiel: 'Ezek',
  daniel: 'Dan', hosea: 'Hos', joel: 'Joel', amos: 'Amos', obadiah: 'Obad', jonah: 'Jonah', micah: 'Mic', nahum: 'Nah',
  habakkuk: 'Hab', zephaniah: 'Zeph', haggai: 'Hag', zechariah: 'Zech', malachi: 'Mal', matthew: 'Matt', mark: 'Mark',
  luke: 'Luke', john: 'John', acts: 'Acts', romans: 'Rom', '1corinthians': '1Cor', '2corinthians': '2Cor', galatians: 'Gal',
  ephesians: 'Eph', philippians: 'Phil', colossians: 'Col', '1thessalonians': '1Thess', '2thessalonians': '2Thess',
  '1timothy': '1Tim', '2timothy': '2Tim', titus: 'Titus', philemon: 'Phlm', hebrews: 'Heb', james: 'Jas', '1peter': '1Pet',
  '2peter': '2Pet', '1john': '1John', '2john': '2John', '3john': '3John', jude: 'Jude', revelation: 'Rev', revelations: 'Rev',
};
function book(name) {
  let n = name.toLowerCase().replace(/\./g, '').replace(/^(iii|ii|i)\s+/, (m, r) => ({ i: '1', ii: '2', iii: '3' })[r]).replace(/\s+/g, '');
  return NAMES[n] || null;
}
// Returns { refs, bad } for one list.
export function parseEnglishRefs(s) {
  const refs = [], bad = [];
  let cur = null, curCh = null;
  for (let part of s.split(/;/)) {
    part = part.replace(/\u00a0/g, ' ').trim().replace(/\.$/, '');
    if (!part) continue;
    let m = part.match(/^((?:(?:I{1,3}|[123])\s*)?[A-Za-z][A-Za-z .]*?)\s+(\d.*)$/);
    let rest;
    if (m && book(m[1])) { cur = book(m[1]); rest = m[2]; } else if (cur && /^\d/.test(part)) rest = part; else { bad.push(part); continue; }
    // rest: "3:15-17, 20" | "16:29, 31" | "15" | "1:19-2:3"
    curCh = null;
    for (let piece of rest.split(/,\s*/)) {
      piece = piece.trim();
      let x;
      if ((x = piece.match(/^(\d+):(\d+)-(\d+):(\d+)$/))) { refs.push(`${cur}.${x[1]}.${x[2]}-${cur}.${x[3]}.${x[4]}`); curCh = x[3]; }
      else if ((x = piece.match(/^(\d+):(\d+)-(\d+)$/))) { refs.push(`${cur}.${x[1]}.${x[2]}-${cur}.${x[1]}.${x[3]}`); curCh = x[1]; }
      else if ((x = piece.match(/^(\d+):(\d+)$/))) { refs.push(`${cur}.${x[1]}.${x[2]}`); curCh = x[1]; }
      else if ((x = piece.match(/^(\d+)-(\d+)$/)) && curCh) refs.push(`${cur}.${curCh}.${x[1]}-${cur}.${curCh}.${x[2]}`);
      else if ((x = piece.match(/^(\d+)$/)) && curCh) refs.push(`${cur}.${curCh}.${x[1]}`);
      else if ((x = piece.match(/^(\d+)$/))) refs.push(`${cur}.${x[1]}`);
      else bad.push(`${cur} ${piece}`);
    }
  }
  return { refs, bad };
}
