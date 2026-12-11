# solafide.dev

The Sola Fide website, built with [Astro](https://astro.build) and hosted on GitHub Pages.
For now it is a single placeholder page.

## Working on it

Needs Node 22.

    npm install
    npm run dev      # preview at http://localhost:4321
    npm run build    # builds the site into dist/

## Where things are

| What | Where |
|---|---|
| Front page | `src/pages/index.astro` |
| Head tags shared by every page | `src/layouts/Base.astro` |
| The mark | `src/components/Mark.astro` |
| Colours and type | `src/styles/site.css` |
| Files served as-is (favicon) | `public/` |

## Hosting

A push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes
it to GitHub Pages. The custom domain is set in the repository's Pages settings.
