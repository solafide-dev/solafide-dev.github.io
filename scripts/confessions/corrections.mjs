// Corrections to reference lists, each made by looking at the sources (2026-12-18).
// Applied by writeJson in lib.mjs, so a rebuild keeps them. No word of any text is touched.
//
// The 1689: the lists come from The Reformed Reader, which has slips of the keyboard: a
// semicolon typed for a colon ("Psalms 76;10", "Colossians 2;12", "Hebrews 11;6, 13",
// "Galatians 4;4", "Romans 9:11; 16"), the figure 1 for the Roman numeral l, fifty
// ("Genesis 1:20", "Psalms 1:21"), and "Luke 14:6, 39" for Luke 24. The right reading of
// each is confirmed by the 1719 London printing of the confession (archive.org, read as
// text: "Gen. 50. 20", "Psalm 50", "Col. 2. 12", "Gal. 4. 4", "Luke 24. 6. & Ver. 39") or,
// where that scan cannot be read (Psalm 76:10, Hebrews 11:6 and 13, Romans 9:16), by
// reformed-standards/compendium. reformed-standards shares two of the slips (Genesis 1:20,
// Luke 14:6), so agreement between the two modern lists is not proof that a reference is
// right, and the rest of the 1689's references have not been read against an old printing.
const CORRECTIONS = {
  'london-baptist-1689': {
    '5.4': [[['Ps.76', 'Ps.10'], ['Ps.76.10']], [['Gen.1.20'], ['Gen.50.20']], [['Ps.1.21'], ['Ps.50.21']]],
    '7.3': [[['Heb.11', 'Heb.6', 'Heb.13'], ['Heb.11.6', 'Heb.11.13']]],
    '8.2': [[['Gal.4', 'Gal.4'], ['Gal.4.4']]],
    '17.2': [[['Rom.16'], ['Rom.9.16']]],
    '29.1': [[['Col.2', 'Col.12'], ['Col.2.12']]],
    '30.6': [[['Luke.14.6', 'Luke.14.39'], ['Luke.24.6', 'Luke.24.39']]],
  },
};

export function correct(obj) {
  const table = CORRECTIONS[obj.slug];
  if (!table) return;
  for (const [id, changes] of Object.entries(table)) {
    const item = obj.sections.flatMap((s) => s.items).find((it) => it.id === id);
    if (!item) throw new Error(`correction: no item ${id}`);
    for (const [from, to] of changes) {
      let done = false;
      for (const p of item.proofs) {
        for (let i = 0; i + from.length <= p.refs.length && !done; i++) {
          if (from.every((r, k) => p.refs[i + k] === r)) { p.refs.splice(i, from.length, ...to); done = true; }
        }
        if (done) break;
      }
      if (!done) throw new Error(`correction: ${id} has no ${from.join(' ')}`);
    }
  }
}
