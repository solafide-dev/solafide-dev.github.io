// Schaff's bracketed alternative renderings ("substance [essence]") are his notes, not the creed: they are dropped.
// Brackets that are part of the text itself are kept, listed here per document:
//  - nicene-creed: Schaff brackets the Western additions to the creed of 381 ("[and the Son]"); the task asks for
//    the Western form as Schaff prints it, so these stay, with his brackets.
//  - chalcedonian-definition: "[have declared]" is a word supplied by the translator, needed by the sentence.
//  - canons-of-dort, belgic-confession, heidelberg-catechism: brackets inside these English texts belong to the
//    translations Schaff reprints (e.g. Canons I.9 "[not because we were, but]"), not to Schaff; see KEEP_ALL.
const KEEP = {
  'nicene-creed': ['[God of God]', '[and the Son]', '[I believe]'],
  'chalcedonian-definition': ['[have declared]'],
};
export const KEEP_ALL = new Set(['canons-of-dort', 'heidelberg-catechism', 'belgic-confession']);
const removed = [];
export function stripGlosses(slug, text) {
  if (KEEP_ALL.has(slug)) return text;
  const keep = KEEP[slug] || [];
  return text.replace(/\s*\[[^\]]*\]/g, (m) => {
    const b = m.trim();
    if (keep.includes(b)) return m;
    removed.push(`${slug}: ${b}`);
    return '';
  });
}
export function logRemoved() {
  for (const r of removed) console.log('removed gloss', r);
}
