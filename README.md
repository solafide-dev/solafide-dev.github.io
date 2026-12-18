# solafide.dev

The Sola Fide website, built with [Astro](https://astro.build) and hosted on GitHub Pages.
Its welcome page says what Sola Fide is and lists our projects, and each project has its
documentation. What We Confess and the historic creeds and confessions are here too. Every page has the same frame: a list of every project and guide beside
it, with a search box.

## Working on it

Needs Node 22.

    npm install
    npm run dev      # preview at http://localhost:4321
    npm run build    # builds the site into dist/, then its search index (Pagefind)
    npm run docs     # copy the latest docs from each project into projects/

## Project documentation

Each project keeps its guides in its own repository, as Markdown files in `docs/`
beside its README. A project is the top of a repository, or a folder of one: the Sermon
Indexer is `products/sermon-index/` in ChurchKit's repository, and is a project of its
own here (`path` in `src/data/projects.js`). `npm run docs` copies each project's `docs/`
and README into `projects/<slug>/`.

- **The project's README is its front page** on the site, at `/<slug>/`.
- **Each guide is a page** at `/<slug>/<guide>/`.
- **The order of the guides, their titles, the line under each and the group each is
  in** come from the tables of guides in the README: rows like
  `| [Title](docs/name.md) | What it covers |`, under a heading that names the group
  (`### Setting up`). A guide missing from the tables is added at the end.
- **Links are rewritten** (`repoLinks` in `astro.config.mjs`). A link to a guide or a
  README of any project on the site goes to that page, so two projects in one
  repository can link to each other's guides. A link to anything else in the
  repository goes to that file on GitHub.
- **Search** is Pagefind, run over `dist/` after the build. It indexes the guides and
  READMEs (the elements marked `data-pagefind-body`), not the list beside them.
- **When a guide is removed or renamed,** add its old address to `moved` in
  `astro.config.mjs`, so links to it keep working.

Do not edit `projects/` by hand; change the guide in its own repository, then run
`npm run docs` here, commit and push. The site does not fetch the guides by itself: it
shows whatever copy is committed.

To add a project, add it to `src/data/projects.js` (with its `path` in the repository,
and the guide a newcomer starts with) and run `npm run docs`.

## Where things are

| What | Where |
|---|---|
| Welcome page (what Sola Fide is, and every project in `src/data/projects.js`) | `src/pages/index.astro` |
| What We Confess, and the creeds and confessions | `src/pages/what-we-confess.astro`, `src/pages/creeds-and-confessions/` (see above) |
| The Scripture popup | `src/components/Scripture.astro` |
| Project and guide pages | `src/pages/[project]/[...guide].astro` |
| The frame of every page: the list of projects and guides, and search | `src/layouts/Docs.astro` |
| The list of a project's guides and their groups | `src/lib/guides.js` |
| Link rewriting, and addresses that have moved | `astro.config.mjs` |
| The list of projects | `src/data/projects.js` |
| Copies of each project's docs | `projects/` |
| Head tags shared by every page | `src/layouts/Base.astro` |
| The mark | `src/components/Mark.astro` |
| Colours and type | `src/styles/site.css`, `src/styles/docs.css` |
| Files served as-is (favicon) | `public/` |

## What We Confess, and the creeds and confessions

The site has pages of its own beside the projects' guides, written in this repository:

- **The statement, What We Confess,** at `/what-we-confess/`, is
  `src/content/confess/what-we-confess.md` (the collection `confess`). Its wording is
  approved as it stands: change no word without the maintainer. Only its links to the
  creeds and confessions are ours.
- **Creeds and confessions** is `/creeds-and-confessions/` (the list, in four groups) and
  `/creeds-and-confessions/<slug>/` (one page each, `src/pages/creeds-and-confessions/`).
  The groups, their order and the short names in the list beside every page are in
  `src/lib/confessions.js`.
- **The four creeds are read here** (Apostles', Nicene, Chalcedon, Athanasian), in two
  tabs: Modern English first, Sola Fide's own rendering in
  `src/data/confessions/modern.js` (approved word by word: change nothing without the
  maintainer), and Original English, the historic text in
  `src/data/confessions/<slug>.json`. That text is built from Schaff by
  `scripts/confessions/build-creeds.mjs` and checked by `scripts/confessions/check.mjs`;
  where it is from and how is in `src/data/confessions/SOURCES.md`. A clause of the
  Athanasian Creed is linked by its number (`#12`), which opens the Original English tab.
- **The seven confessions are not hosted** (the Westminster Confession, Shorter and Larger
  Catechisms, the 1689, the Belgic Confession, the Heidelberg Catechism and the Canons of
  Dort). Each page is a short history and a "Read it" link to a church's own edition: the
  PCA's for the Westminster Standards, the1689confession.com for the 1689, the URCNA's
  threeforms.org for the Three Forms. The histories, dates, one-line descriptions and links
  are all in `src/data/confessions/intros.js`, with the creeds' introductions. Every fact
  in a history was checked against a fetched source; keep it so.
- Dates are written plainly ("about 500", never "c.").
- **Scripture.** Every reference in the statement opens the passage in a popup
  (`src/components/Scripture.astro`), from the Berean Standard Bible, which is in the
  public domain. References in the statement's prose ("Romans 8:26-27") are found when the
  page is built (`scriptureRefs` in `astro.config.mjs`, only for `src/content/confess/`;
  the projects' guides are left alone). Books, codes and how a reference is read and
  written are in `src/lib/scripture.js`.
- **The Bible files** are `public/bible/bsb/<book>.json` (a list of chapters, each a list
  of verses), 66 files. A page fetches a book only when a reader opens a reference in it.
  They are made from the Sermon Indexer's copy of the BSB, with the King James Version
  filling the few verses the BSB leaves out of its text, and committed:

      node scripts/bible.mjs <church-kit>/products/sermon-index/bible/bsb.json <church-kit>/products/sermon-index/bible/kjv.json

  Show no other translation, and never the ESV.
- No project may take the slug `what-we-confess`, `creeds-and-confessions`, `bible` or
  `pagefind`; the build stops if one does.
- Search labels the statement's results "What We Confess" and the others "Creeds and
  confessions". The "Read it" box and the note on where a creed's text is from are not
  indexed.

## Hosting

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on a push
to `main` and from the "Run workflow" button. The custom domain is set in the repository's Pages settings.
