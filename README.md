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
`npm run docs` copies that folder and the project's README into `projects/<slug>/`, and
the site builds a page for each guide at `/<slug>/<guide>/`.

The order of the guides, their titles and the line under each come from the table of
guides in the project's README (rows like `| [Title](docs/name.md) | What it covers |`).
A guide missing from the table is added at the end.

Do not edit `projects/` by hand; change the guide in its own repository, then run
`npm run docs` here, commit and push. The site does not fetch the guides by itself: it
shows whatever copy is committed.

To add a project, add it to `src/data/projects.js` and run `npm run docs`.

## Where things are

| What | Where |
|---|---|
| Front page (lists every project in `src/data/projects.js`) | `src/pages/index.astro` |
| Project and guide pages | `src/pages/[project]/[...guide].astro`, `src/layouts/Docs.astro` |
| The list of projects | `src/data/projects.js` |
| Copies of each project's docs | `projects/` |
| Head tags shared by every page | `src/layouts/Base.astro` |
| The mark | `src/components/Mark.astro` |
| Colours and type | `src/styles/site.css`, `src/styles/docs.css` |
| Files served as-is (favicon) | `public/` |

## Hosting

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on a push
to `main` and from the "Run workflow" button. The custom domain is set in the repository's Pages settings.
