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

## Members

All member information is in `src/data/members.ts`. The directory, profiles and sidebar read from it.

**Add a member**

1. Add an entry to the `members` list in `src/data/members.ts`. Use empty lists for unknown details.
2. Copy `docs/members/wangatang.md` to `docs/members/<slug>.md`, and change the title, description and `slug`.

**Change a role or status:** edit `role`, `extraRole`, `leadership` or `status`.
Also update `docs/faction/leadership.md` and `docs/faction/structure.md`.

**Add a weapon:** add an item to `weapons`, for example `{type: 'Bow', name: 'My Bow', enchantments: 'Power V'}`.
Add `to` only if a weapon article exists.

**Change combat specialities:** edit `combatSpecialities`. The first one is shown as primary.

**Replace a profile image:** put a PNG in `static/img/members/`, then set
`profileImage: 'img/members/<name>.png'` on that member.

## Minecraft skins

Each profile has a 3D viewer. Skins are set in `src/data/skins.ts`.

1. Get the member's skin PNG (64×64, or 64×32 for old skins) with their permission.
2. Save it as `static/img/skins/<name>.png`.
3. Set `skinUrl: 'img/skins/<name>.png'` for that member.
4. Add `model: 'slim'` or `model: 'default'` if the arms look wrong.

An empty `skinUrl` shows a placeholder. Local files are best: a web address only works if that server allows cross-site loading.
The key in `memberSkins` must match the member's `username`. New members without an entry get the placeholder.

`profileImage` in `members.ts` is separate: it is the flat picture on the directory card.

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
