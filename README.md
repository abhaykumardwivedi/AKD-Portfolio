# AKD Portfolio

The portfolio website of Abhay Kumar Dwivedi (AKD), built with Vite and React.

- **How it should look and move:** `prototype/index.html` (the approved design)
- **Every word on the site:** `src/content/site.js`
- **How it is built, checked and deployed:** `PID_PRD.md`
- **Standing rules for Claude Code:** `CLAUDE.md`

## Commands

```bash
npm install       # install the packages listed below
npm run dev       # start the local site at http://localhost:5173
npm run build     # build the site into dist/
npm run preview   # serve the built site, to check it before deploying
```

## Exact versions

Checked with `npm view <package> version` on 7 December 2026. They are pinned exactly in `package.json`.

| Package | Version | Used for |
|---|---|---|
| Node.js | 26.14.0 (current LTS, in `.nvmrc`) | running the build tools |
| `react` | 19.3.1 | the user interface |
| `react-dom` | 19.3.1 | putting React on the page |
| `react-router` | 8.5.3 | real page addresses (`/about`, `/work`, `/contact`) |
| `lenis` | 1.3.30 | smooth scrolling |
| `@fontsource/instrument-serif` | 5.3.1 | headings font, served from this site |
| `@fontsource/inter` | 5.3.1 | body font, served from this site |
| `vite` (development only) | 8.4.1 | the build tool and local server |
| `@vitejs/plugin-react` (development only) | 6.3.1 | lets Vite understand JSX |

`package.json` asks for Node 24 or newer, so the current LTS and the previous one both work.

## Search engines and link previews

`npm run build` writes these from `src/content/site.js` (see `seoFiles()` in `vite.config.js`):

- the meta description, the canonical link, the Open Graph and Twitter tags, and one JSON-LD `Person` block, all in `index.html`;
- `sitemap.xml` (the four pages) and `robots.txt` (everything allowed).

They all use `site.seo.url`. **After the first deploy, or after adding a custom domain, change that one line and rebuild.**

The share image `public/og.jpg` (1200 × 630) is made from `assets-source/abhay-cutout-master.png`:

```bash
node scripts/make-og.mjs   # needs Google Chrome installed; set CHROME=/path/to/chrome if it is not found
```

Re-run it only if the photo, the name or the title changes. The favicon is `public/favicon.svg`.

The site's photos in `public/images/` are made by:

```bash
node scripts/make-photos.mjs   # also needs Chrome
```

It starts from `assets-source/abhay-original-2x.jpg` (the studio photo upscaled 2× with Magnific) and the cut-out's outline in `assets-source/abhay-cutout-master.png`. It removes the stray hair, cleans the cut-out's edge, and writes the sizes the pages ask for. Run `make-og.mjs` after it.

## Quality reports

`docs/lighthouse/` holds the Lighthouse reports (phone profile) for the four pages. To run Lighthouse again, start `npm run preview`, then:

```bash
npx lighthouse http://localhost:4173/work --form-factor=mobile --view
```

`docs/HOW_IT_WORKS.md` is a plain-English tour of the code. `docs/LAUNCH.md` lists what is left before launch, and the steps.

## Deployment

Vercel builds the site from the `main` branch with `npm run build` and serves `dist/`.
`vercel.json` sends every address to `index.html`, so `/about` works when it is opened directly or refreshed.
See `PID_PRD.md` section 15.
