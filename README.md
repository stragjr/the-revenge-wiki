# The Revenge Wiki

The Official Paradox SMP Faction Encyclopedia. Built with Docusaurus and TypeScript.

## Run it locally

Needs Node.js 22 or newer.

```bash
npm ci
npm run start   # development server
npm run build   # production build in build/
npm run serve   # preview the production build
```

Locally the site is served under `/the-revenge-wiki/`.

## Folder structure

```text
docs/                 articles, one folder per sidebar category
docs/_templates/      starting points for new pages (not published)
src/data/             member details and skins
src/pages/            homepage
src/components/       member pages, 3D viewer and shared pieces
src/css/custom.css    colours and theme variables
static/img/           logo and article images
sidebars.ts           sidebar order
.github/workflows/    GitHub Pages deployment
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for how to add and edit articles.

Search is built into the production build, so test it with `npm run build` then `npm run serve`, not `npm run start`.

## Edit content

Articles are Markdown files in `docs/`. On the live site, **Edit this page** opens the file on GitHub.
New pages start from `docs/_templates/article.md`.

This wiki is public: no real names, personal details, base coordinates or defence designs.

## Publish

1. Create a public GitHub repository named `the-revenge-wiki` and push this project to its `main` branch.
   The address will be `https://YOUR_GITHUB_USERNAME.github.io/the-revenge-wiki/`.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. If the first run failed before step 2, run it again from the **Actions** tab.

The site address and GitHub links follow the repository name automatically.
