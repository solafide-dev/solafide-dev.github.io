# Sources of the confession texts

The wording in these files is historic text. A program copied every word from a source it had fetched. No wording was typed by hand, modernised or corrected. The build scripts are in `scripts/confessions/`. To rebuild, fetch the source files into a folder and run each `build-*.mjs` with `CONFESSIONS_SRC=<folder>`. To check the output, run `node scripts/confessions/check.mjs`.

No modern or copyrighted Bible text is used anywhere. Scripture references are bare references, such as `Rom.1.19-Rom.1.20`. References are facts, not wording, and some were taken from modern sites, as noted below.

## Why these texts are public domain

- **Schaff.** Philip Schaff, *The Creeds of Christendom*, 3 vols., New York: Harper, 1877, is in the public domain.
  - The Christian Classics Ethereal Library (CCEL) transcribes the 6th edition of 1931, revised by David S. Schaff. Its creed and confession texts are those of 1877. All the English in them is older still: the Book of Common Prayer, the Reformed Dutch Church's Constitution, and the 1863 Heidelberg translation.
  - Wording was taken only from those texts. The one exception is the 1903 PCUSA revision text, which is an official act of a church assembly, printed in its Minutes of 1903. No 1931 editorial note was used.
  - CCEL files: `https://ccel.org/ccel/schaff/creeds1.xml`, `creeds2.xml` and `creeds3.xml`.
- **Creeds.json** (https://github.com/NonlinearFruit/Creeds.json). This was used for the Westminster and 1689 wording only.
  - Those texts are the 17th-century documents themselves.
  - Before use, the transcription was checked against old printings on archive.org (see each document below).
  - Its Apostles', Chalcedon, Belgic and Heidelberg wording is modern and copyrighted. It was **not** used.
  - Its Nicene and Athanasian wording was not used either; Schaff's is used.
  - Its Heidelberg Scripture reference lists *were* used, since references are facts.
- **The Reformed Reader** (reformedreader.org, © 1999). This was used for the 1689 Scripture reference lists, the positions of their marks, and the chapter titles only. None of its wording was used.

## Editorial treatment common to Schaff texts

- Footnotes (`<note>`) and page breaks were dropped.
- The original-language columns (Greek, Latin, German, French, Dutch) were dropped. Only the English column was kept.
- **Schaff's bracketed glosses were removed, and his main reading was kept.** These were removed:
  - **Apostles':** `[Hades, spirit-world]`, `[flesh]`.
  - **Nicene:** `[essence]`.
  - **Chalcedon:** `[rational]`, `[coessential]`.
  - **Athanasian** (22): `[Essence]` ×5, `[uncreated]` ×3, `[unlimited]` ×2, `[unlimited, or infinite]`, `[infinites]`, `[infinite]`, `[are]`, `[is]`, `[there is nothing before, or after: nothing greater or less]`, `[let him]`, `[faithfully]`, `[assumption]`, `[Hades, spirit-world]`, `[God the Father]`, `[thence]`, `[truly and firmly]`.
- **Some brackets were kept, because they belong to the text and are not glosses:**
  - Nicene: `[God of God]`, `[and the Son]`, `[I believe]`. These mark the Western additions to the 381 text.
  - Chalcedon: `[have declared]`.
  - Every bracket in the Belgic, the Heidelberg and the Canons. In the Heidelberg, Q.80's brackets are Schaff's marks for the words added in the third German edition. In the Belgic and the Canons, the brackets are part of the translation.
- **In-text Scripture references** (for example Belgic art. 2 "(Rom. i. 20)") stay in the text. They are also listed as a proof with `mark: null`.

## Per document

### apostles-creed.json
- **Source:** Schaff vol. 2, "Received Form". CCEL `creeds2.iv.i.i.i`. The English is from the Book of Common Prayer.
- **Content:** 3 paragraphs as Schaff prints them. "(begotten)" is kept, because it is in his main reading.
- **Removed:** the glosses listed above.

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

### belgic-confession.json
- **Source:** Schaff vol. 3. It is the English of the Reformed (Dutch) Church in America. CCEL `creeds3.iv.viii`.
- **Structure:** 37 articles. Each article is a section holding one item, with its paragraphs joined by blank lines. Titles are printed in capitals, as in the source.
- **Proofs:** the in-text English references, plus the references in the footnotes to the French column. All are listed with `mark: null`.
- **CCEL transcription typos left as they are:** titles "OP CHRIST" (for OF), "OP THE SATISFACTION", "PROM THE FALSE", "CHRIST' INTERCESSION".

### heidelberg-catechism.json
- **Source:** Schaff vol. 3. It is the tercentenary translation (New York, 1863). CCEL `creeds3.iv.vi`.
- **Content:** 129 questions in 52 Lord's Days.
- **Lord's Day divisions:** Schaff does not print them. They were read from two old printings on archive.org, which had to agree:
  - *The Heidelberg Catechism*, Reformed Church in the U.S., 1879 (`heidelbergcatech00refo`);
  - Ursinus, *Commentary*, tr. Williard, 1852 (`commentaryofdrza00ursi`).
  - Lord's Day 39 (Q.104) was inferred, because it is the only question between Lord's Days 38 and 40.
- **Proofs:**
  - Schaff's in-text references (e.g. Q.4), with `mark: null`.
  - The Creeds.json Heidelberg reference lists, each list as one `mark: null` proof. Comma-joined entries were split. Q.1's list contains "1Cor.6.2", probably a slip in that file for 6.20; it is left as given.
- **Doubtful:**
  - Q.80's answer ends with an unmatched ")". Schaff prints the whole question in parentheses, and the opening "(" sat in the question heading.
  - CCEL typos left as they are: Q.4 "commandmen", Q.92 "thon".

### canons-of-dort.json
- **Source:** Schaff vol. 3, English of the Constitution of the Reformed (Dutch) Church in America. CCEL `creeds3.iv.xvi`.
- **Content:** 5 sections: the four heads (III and IV together) and the Conclusion. The heads have 18, 9, 17 and 15 articles, and the Conclusion has 5 paragraphs.
- **MISSING: the Rejections of Errors.** Schaff's English does not contain them. The only old English translation found (Thomas Scott, 1818) was available only as OCR, so they are left out.
- **Typo:** CCEL prints some labels "Aet." for "Art."; the labels were normalised by the parser.

### westminster-confession.json
- **Source:** the Assembly's text with proofs, from Creeds.json `ContentWithProofs` and `Proofs`.
- **Content:** 33 chapters, 172 sections. Spelling is modernised, as in that transcription.
- **Checking:**
  - The wording was collated word by word against Schaff vol. 3. There were 20 differences. Most were spelling or Schaff/CCEL typos (2.2, 7.6, 8.2, 19.6, 21.5, 22.7, 29.8).
  - One was a Creeds.json error. At 5.5 it reads "that they be humbled"; the Edinburgh 1647 printing (archive.org `humbleadviceofas00west`, page image n20, read by eye) has "that they may be humbled". "may" was adopted.
  - A fuzzy alignment against the OCR of the 1647 and 1655 printings matched 81.5% of the words. That OCR of 17th-century type is noisy.
- **American revisions** (in `revision`; the original stays in `text`):
  - **20.4:** Schaff's note "Am. ed. omits *and by the power of the Civil Magistrate*, also the prooftexts". Schaff's italics are shown with “ ”.
  - **23.3:** the American text, from Schaff vol. 3.
  - **25.6:** labelled "Omitted by some American churches, 1903". The text gives the PCUSA 1903 replacement, from the Minutes of the General Assembly 1903, pp. 123-26, as printed in Schaff 6th ed.
  - **31.1:** the American addition, from Schaff.
  - **31.2:** Schaff's note "Am. ed. omits this whole section."
  - The 1903 added chapters 34 and 35 are not included.

### westminster-shorter-catechism.json
- **Source:** Creeds.json.
- **Content:** 107 questions.
- **Checking:** the wording was collated against Schaff vol. 3, giving 26 differences. These were settled from the London 1655 printing (archive.org `bim_early-english-books-1641-1700_the-confession-of-faith-_1655`, OCR and page images).
  - Creeds.json was right at Q.12, 19, 61, 64, 73/74, 81, 92, 103 and 104.
  - Schaff was right at the following, and its reading was adopted:
    - Q.32 "adoption, sanctification";
    - Q.43 "which brought thee";
    - Q.47 "the giving that worship";
    - Q.54 "reverent use";
    - Q.97 "required to the worthy".
- **MISSING: proofs.** No public-domain source was found from which a program could take the proofs reliably. The 1655 printing has them only in its margins, in OCR. So `proofs` is empty throughout.

### westminster-larger-catechism.json
- **Source:** Creeds.json `AnswerWithProofs` and `Proofs`.
- **Content:** 196 questions.
- **Checking:** fuzzy alignment against the OCR of the 1647, 1655 and 1658 printings matched 83.6% of the words.
- **Proofs:** comma-joined references in Creeds.json were split. Unreadable ones were dropped.
- **Revision:** Q.109 has a revision giving Schaff vol. 1's statement that American editions omit "tolerating a false religion".
- **Check failure, left as found:** Q.32's text has the mark [5] twice ("saving graces;[5] … holy obedience,[5]"), as in Creeds.json. It was not corrected.

### london-baptist-1689.json
- **Source:** Creeds.json `Content`, original spelling (e.g. "supream", "soveraigne").
- **Content:** 32 chapters, 160 paragraphs.
- **Checking:** fuzzy alignment against the OCR of the London 4th edition, 1719 (archive.org `bim_eighteenth-century_a-confession-of-faith-p_1719`), matched 94.0% of the words.
- **Chapter titles:** from The Reformed Reader. They have modern capitalisation.
- **Proofs:** reference lists from The Reformed Reader (`reformedreader.org/rbs/1689/chNN.htm`).
  - Where its marks could be placed in the old text, they are inserted as [n].
  - Otherwise the lists are given with `mark: null`. Most of that site gives a plain "( … )" list per paragraph.
- **MISSING proofs:**
  - 3.6 and 3.7: the page has no such paragraphs.
  - 29.4: no list on the page.
- **References that could not be read and were dropped** (other refs in the same paragraph kept):
  - 5.4 "2Sam 1 Chronicles 21:1"
  - 6.2 "Rom etc"
  - 6.3 "Rom 6:20 Romans 5:12"
  - 7.3 "Rom &c"
  - 8.4 "Gal 4:4"
  - 10.1 "Canticles 1:4"
  - 15.5 "Isa 1:16-18 Isaiah 55:7"
  - 17.2 "Rom 8:30 Romans 9:11"
  - 19.6 "Rom etc"
  - 22.5 "Exod Psalms 107"
  - 23.4 "Ps 24:4 ) (Ps. 24:4"
  - 26.14 "3John 8-10"
  - 30.3 "1Cor etc"
- **Note:** the proof positions and reference lists were not checked against the 1677/1689 printing.

## Spot checks by eye

Each passage below was compared with its CCEL source page:
- Heidelberg Q.1 and Q.80;
- Belgic art. 2;
- WCF 23.3 and 25.6, with their revisions;
- 1689 26.4, whose references (Col.1.18, Matt.28.18-20, Eph.4.11-12, 2Thess.2.2-9) match The Reformed Reader;
- WCF 5.5 and 6.1, against the 1647 page images;
- the WSC questions listed above, against the 1655 page images.

The Nicene, Apostles', Chalcedon, Athanasian and Canons outputs were compared with the CCEL pages they were copied from.

On the coordinator's instruction, no further collation was done. The fuller three-passages-per-document check was not completed for every document.

## Unverified or missing, in one list

- **Canons of Dort:** the Rejections of Errors are missing.
- **WSC:** proofs are missing.
- **1689:**
  - no proofs for 3.6, 3.7 and 29.4;
  - 13 unreadable references dropped;
  - mark positions and chapter titles come from a modern site and were not checked against an old printing.
- **WLC:** Q.32 has a repeated mark [5], which fails the check script.
- **Heidelberg:**
  - Q.80 has a trailing ")";
  - Q.1's reference "1Cor.6.2" is as given in Creeds.json;
  - Lord's Day 39 was inferred.
- **CCEL typos kept** (not corrected by hand):
  - Heidelberg: Q.4 "commandmen", Q.92 "thon";
  - Belgic titles: "OP", "PROM", "CHRIST'".
- **Spelling:** the Westminster texts are in the modernised spelling of Creeds.json, not the 1647 spelling. Only their wording was checked against the old printings, and the OCR alignment covered 81–84% of the words.
