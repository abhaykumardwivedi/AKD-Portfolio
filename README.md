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

## Deployment

Vercel builds the site from the `main` branch with `npm run build` and serves `dist/`.
`vercel.json` sends every address to `index.html`, so `/about` works when it is opened directly or refreshed.
See `PID_PRD.md` section 15.
