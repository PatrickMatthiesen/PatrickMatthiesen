# Working on patrickbm.com

Install [Bun](https://bun.sh/) and a current Node.js LTS release. In the repository root, run

```sh
bun install --frozen-lockfile
bun run dev
```

Open the local URL that Vite prints. `bun run build` checks the TypeScript and writes the static site to `dist/`. Use `bun run preview` to check that build. Serve it at the root of a domain so the `/gallery/` URLs resolve.

## Editing the page

- [README.md](README.md) appears on my GitHub profile. Edit [src/projects.ts](src/projects.ts) for the site's project links, descriptions and screenshot captions.
- [HomePage.tsx](src/HomePage.tsx) lays out the sections. The video player, card fan and screenshot gallery live in [src/components](src/components).
- [public/gallery](public/gallery) contains the approved CellBridge demo, Kabale artwork and Cantaro screenshots. The service icons come from [The SVG](public/gallery/icons-license.txt).

Before changing the layout, check it at phone and desktop widths. Tab to Play Kabale, try each card with the pointer and check reduced motion. In the Cantaro gallery, test the arrow keys, Expand and Escape. Play and seek through the CellBridge video.
