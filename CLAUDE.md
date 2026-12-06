# Standing rules for this project

This is the portfolio website of Abhay Kumar Dwivedi (AKD). Read `PID_PRD.md` fully before writing code.

## Source of truth
- **Look and behaviour:** `prototype/index.html` and `prototype/parts/`. Do not redesign. When unsure, open the prototype and copy it.
- **Words and data:** `src/content/site.js` (starts as a copy of `content/site.content.js`). No visible text is typed into components.
- **Structure, quality and deployment:** `PID_PRD.md`.

## Never
- Never invent facts about Abhay, his projects, results, employers or dates. If something is missing, leave it out and ask.
- Never add 3D or WebGL, a ring around the mouse pointer, a LeetCode link, tracking scripts, or sections that are not in `PID_PRD.md`.
- Never add results or numbers to "Seeing in the dark". The experiments are not finished.
- Never put a secret or API key in this project. It has no backend.
- Never add a dependency that is not listed in `PID_PRD.md` section 7 without asking first.

## Always
- Write the name as "Abhay Kumar Dwivedi" or "AKD".
- Use simple, clear English in visible text and comments. Explain an acronym the first time it appears.
- Keep per-frame values out of React state. Use refs, CSS variables and the single loop in `src/lib/ticker.js`.
- Respect `prefers-reduced-motion`, keyboard use and touch for every interaction.
- Work one milestone at a time (section 16). After each one, run its checks, explain in plain English what you built, and wait for "next".
- Comment for a reader who is learning: say why a line exists, not what it does.
- Check current package versions with `npm view <name> version` and read each package's own documentation before using its API.

## Commands
- `npm run dev` starts the local site.
- `npm run build` builds it into `dist/`.
- `npm run preview` serves the built site.
