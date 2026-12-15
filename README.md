# solafide.dev

The Sola Fide website, built with [Astro](https://astro.build) and hosted on GitHub Pages.
Its welcome page says what Sola Fide is and lists our projects, and each project has its
documentation. Every page has the same frame: a list of every project and guide beside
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
Indexer is `products/sermon-index/` in Sermon Kit's repository, and is a project of its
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

## Hosting

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on a push
to `main` and from the "Run workflow" button. The custom domain is set in the repository's Pages settings.
