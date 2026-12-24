# Contributing to The Revenge Wiki

iampeakmc has final authority over faction information, terminology and visual identity.
Publish confirmed facts only. Mark anything else as **Information pending**.

## Add an article

1. Copy `docs/_templates/article.md` into a category folder, for example `docs/weapons/my-weapon.md`.
2. Fill in `title`, `description`, `category` and `status` (`owner`, `reported` or `pending`).
3. Add its id (`weapons/my-weapon`) to `sidebars.ts`.
4. Link it from related articles, using relative links such as `[Kebab Stick](./kebab-stick.md)`.

## Edit a page

Open the file in `docs/` (or use **Edit this page** on the site), change it and commit.
If you work on a branch and open a pull request, the workflow checks the build before merging.

## Add images

Put your own or properly licensed images in `static/img/wiki/`, then reference them with
`![Short description](/img/wiki/example.png)`.

## Update navigation

- Sidebar: `sidebars.ts`
- Top bar and footer: `docusaurus.config.ts`
- Homepage cards and featured articles: `src/pages/index.tsx`

## Preview locally

`npm ci`, then `npm run start`. Before publishing, run `npm run build`: it fails on broken links.
To test search, follow the build with `npm run serve`.

## Publishing

Every push to `main` builds and deploys the site through GitHub Actions.
You can also run **Deploy to GitHub Pages** by hand from the **Actions** tab.

## Never publish

- The Orbitalstrikes datapack, how it works or how it is operated
- Real names, anyone's location or travel plans, or other personal details
- Base coordinates or defence designs
