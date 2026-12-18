# Sources of the creed texts

These four files hold the historic text of the four creeds the site shows: the Apostles'
Creed, the Nicene Creed, the Definition of Chalcedon and the Athanasian Creed. A program
copied every word from a source it had fetched. No wording was typed by hand, modernised or
corrected. The modern English beside each creed is Sola Fide's own, and is in `modern.js`,
not here.

To rebuild them, fetch `https://ccel.org/ccel/schaff/creeds2.xml` into a folder and run
`CONFESSIONS_SRC=<folder> node scripts/confessions/build-creeds.mjs`. To check them, run
`node scripts/confessions/check.mjs`. A rebuild on 2026-12-18 gave the same text word for
word.

The seven confessions and catechisms (the Westminster Standards, the 1689 and the Three
Forms of Unity) are no longer hosted: each page on the site is a short history and a link
to a church's own edition (`intros.js`). Their files, the scripts that built them and the
notes on their sources were removed on 2026-12-18; they are in the repository's history
before that date.

## Why these texts are public domain

Philip Schaff, *The Creeds of Christendom*, 3 vols., New York: Harper, 1877, is in the
public domain. The Christian Classics Ethereal Library (CCEL) transcribes the 6th edition
of 1931, revised by David S. Schaff; its creed texts are those of 1877, and their English
is older still (the Book of Common Prayer). Wording was taken only from those texts. No
1931 editorial note was used.

## Editorial treatment

- Footnotes (`<note>`) and page breaks were dropped.
- The original-language columns (Greek and Latin) were dropped. Only the English column
  was kept.
- **Schaff's bracketed glosses were removed, and his main reading was kept**
  (`scripts/confessions/glosses.mjs`). These were removed:
  - **Apostles':** `[Hades, spirit-world]`, `[flesh]`.
  - **Nicene:** `[essence]`.
  - **Chalcedon:** `[rational]`, `[coessential]`.
  - **Athanasian** (22): `[Essence]` ×5, `[uncreated]` ×3, `[unlimited]` ×2, `[unlimited, or infinite]`, `[infinites]`, `[infinite]`, `[are]`, `[is]`, `[there is nothing before, or after: nothing greater or less]`, `[let him]`, `[faithfully]`, `[assumption]`, `[Hades, spirit-world]`, `[God the Father]`, `[thence]`, `[truly and firmly]`.
- **Some brackets were kept, because they belong to the text and are not glosses:**
  - Nicene: `[God of God]`, `[and the Son]`, `[I believe]`. These mark the Western additions to the 381 text.
  - Chalcedon: `[have declared]`, a word the translator supplied.
- **Dates** (`year`) are the maintainer's choice of 2026-12-18: Apostles' "2nd century;
  final wording about 700", Nicene "325; enlarged 381", Chalcedon "451", Athanasian
  "about 500". Write "about", never "c.".

## Per document

### apostles-creed.json
- **Source:** Schaff vol. 2, "Received Form". CCEL `creeds2.iv.i.i.i`. The English is from the Book of Common Prayer.
- **Content:** 3 paragraphs as Schaff prints them. "(begotten)" is kept, because it is in his main reading.

### nicene-creed.json
- **Source:** Schaff vol. 2, the English of the Protestant churches. It is the 381 form with the Western "[and the Son]". CCEL `creeds2.iv.i.ii.ii`.
- **Content:** 3 paragraphs.

### chalcedonian-definition.json
- **Source:** Schaff vol. 2, English column. CCEL `creeds2.iv.i.iii`.
- **Content:** 1 item.

### athanasian-creed.json
- **Source:** Schaff vol. 2, "Old Translation Revised". CCEL `creeds2.iv.i.iv`.
- **Content:** 44 numbered clauses.
- **Reading kept:** Clause 39 keeps Schaff's main reading.
