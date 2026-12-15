# solafide.dev

The Sola Fide website, built with [Astro](https://astro.build) and hosted on GitHub Pages.
Its front page lists our projects, and each project has its documentation.

## Working on it

Needs Node 22.

    npm install
    npm run dev      # preview at http://localhost:4321
    npm run build    # builds the site into dist/
    npm run docs     # copy the latest docs from each project into projects/

## Project documentation

Each project keeps its guides in its own repository, as Markdown files in `docs/`.
`npm run docs` copies that folder and the project's README into `projects/<slug>/`.

- **The project's README is its front page** on the site, at `/<slug>/`.
- **Each guide is a page** at `/<slug>/<guide>/`.
- **The order of the guides, their titles, the line under each and the group each is
  in** come from the tables of guides in the README: rows like
  `| [Title](docs/name.md) | What it covers |`, under a heading that names the group
  (`### Setting up`). A guide missing from the tables is added at the end.
- **Links are rewritten** (`repoLinks` in `astro.config.mjs`). A link to a guide goes to
  that guide's page. A link to anything else in the project's repository goes to that
  file on GitHub.
- **When a guide is removed or renamed,** add its old address to `moved` in
  `astro.config.mjs`, so links to it keep working.

Do not edit `projects/` by hand; change the guide in its own repository, then run
`npm run docs` here, commit and push. The site does not fetch the guides by itself: it
shows whatever copy is committed.

To add a project, add it to `src/data/projects.js` and run `npm run docs`.

## Where things are

| What | Where |
|---|---|
| Front page (lists every project in `src/data/projects.js`) | `src/pages/index.astro` |
| Project and guide pages | `src/pages/[project]/[...guide].astro`, `src/layouts/Docs.astro` |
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
