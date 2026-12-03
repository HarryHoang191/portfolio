# Harry Hoang — portfolio

The portfolio of Harry Hoang, a product designer in Sydney. It is black and white and laid out like a Figma canvas. The six products open as two prototype flows, dashboards and phone apps, the work is shown as a Figma file, How I work is a FigJam board, and the case studies sit in a file browser.

Every screen and loop on the site comes from the real prototypes and builds. Nothing is a mock-up.

Live site: **https://harryhoang.pages.dev**

## Run it

```bash
npm ci
npm run dev        # http://localhost:5173
npm run build      # type-check, then build into dist/
```

## How it is built

- Vite, React 19, TypeScript and react-router.
- There are no animation libraries. Motion is CSS plus a few small hooks in `src/components/hooks.ts`, and it all stops under `prefers-reduced-motion`.
- There is one typeface, [Instrument Sans](https://fontsource.org/fonts/instrument-sans), self-hosted through Fontsource.

| What | Where |
|---|---|
| Name, intro, How I work steps, experience, contact | `src/data/site.ts` |
| Case-study copy | `src/data/projects.ts` |
| Screens in the Figma file and the file covers | `src/data/board.ts` |
| Hero prototype flow | `src/components/Flow.tsx` |
| The work as a Figma file (pages, layers, zoom, Present) | `src/components/Workspace.tsx` |
| How I work as a FigJam board (draggable notes) | `src/components/Jam.tsx` |
| Case studies as a file browser | `src/components/Files.tsx` |
| Tokens, type and layout | `src/index.css` |
| Product loops | `public/media` |
| Case-study images | `public/work`, `public/images` |

## Media

The loops were rendered with [Remotion](https://www.remotion.dev/) from the real product UI. The screens were captured from the prototypes, the design files and the app builds. The Hamlet, Talent Hub and LC Pharmacy images come from Harry's earlier portfolio (`npm run images`).

The capture and render workspace is not in this repo, because it reads private work folders. In a clone, `npm run loops` and `npm run media` will not run. The finished files are already in `public/`.

## Deploy

The site is deployed on Cloudflare Pages ([harryhoang.pages.dev](https://harryhoang.pages.dev)):

- Build command: `npm run build`
- Output directory: `dist`
- `public/_redirects` sends every path to `index.html`, so client-side routes work.

## License

The code is under the [MIT License](LICENSE).

The license does not cover the content:

- the product screens, loops and case-study images;
- the names and logos of Hamlet, Talent Hub, Club Lime, Viva eCharge, Supp Society and LC Pharmacy;
- the portrait.

These belong to their owners. Please don't reuse them.
