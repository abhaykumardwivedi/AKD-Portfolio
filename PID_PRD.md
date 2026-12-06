# AKD Portfolio Website: PRD and PID

**Owner:** Abhay Kumar Dwivedi (AKD), final-year B.Tech CSE, GLA University, Mathura
**Document date:** 7 December 2026
**Status:** Design approved. Ready to build.
**For:** Claude Code in VS Code (and for Abhay, so he can explain every part of it)

This file has two parts:

- **Part A, the PRD (product requirements document):** what the site is, who it is for and what "done" means.
- **Part B, the PID (project implementation document):** exactly how to build, check and deploy it.

---

## 0. How to use this folder

### 0.1 What is in the folder

```
akd-portfolio/
├─ PID_PRD.md                  this file
├─ CLAUDE.md                   short standing rules for Claude Code
├─ prototype/                  THE APPROVED DESIGN. A complete, working site in one HTML file.
│  ├─ index.html               open this in a browser to see exactly what to build
│  ├─ abhay.webp               hero photo, cut out, 1118 × 1794
│  ├─ abhay-sm.webp            hero photo for phones, 623 × 1000
│  ├─ abhay-about.webp         About page photo, 960 × 1200
│  └─ parts/                   the same page split into readable sections
│     ├─ 00-head.html          tokens, base styles, loader, header, cursor label, page wipe, footer styles
│     ├─ 10-home.html          Home page markup and styles
│     ├─ 20-about.html         About page markup and styles
│     ├─ 30-work.html          Work page markup and styles
│     ├─ 40-contact.html       Contact page markup and styles, footer markup
│     └─ 90-script.html        all behaviour (JavaScript)
├─ content/site.content.js     every word and data item on the site, ready to become src/content/site.js
└─ assets-source/              master photo files, for future re-exports
   ├─ abhay-cutout-master.png  full-resolution cut-out with transparent background, 1716 × 2576
   └─ abhay-original.jpg       the original photo, 1716 × 2576
```

### 0.2 The prompt to paste into Claude Code

Open this folder in VS Code, start Claude Code, and paste:

```
Read CLAUDE.md and PID_PRD.md completely before you write any code.
Then open prototype/index.html and the files in prototype/parts/ and read them fully.
The prototype is the approved design. Your job is to rebuild it as the project
described in PID_PRD.md, without changing how it looks or behaves.

Work through the milestones in section 16 in order. After each milestone:
1. run the checks listed for it,
2. tell me in simple English what you built and how the main parts work,
3. wait for me to say "next" before you start the following milestone.

Start with Milestone 0.
```

### 0.3 The one rule that matters most

**The prototype is the source of truth for look and behaviour. This document is the source of truth for structure, content, quality and deployment.** If the two disagree about how something looks or moves, the prototype wins. If they disagree about words, `content/site.content.js` wins. Do not redesign anything.

---

# Part A. PRD (product requirements)

## 1. What this is

A personal portfolio website for Abhay Kumar Dwivedi. It shows who he is, what he has built and how to reach him. It has four pages: Home, About, Work and Contact.

## 2. Who it is for

| Visitor | What they want | What the site must give them |
|---|---|---|
| Campus recruiters and hiring managers | To judge skill quickly | The projects, the tech stack and proof that Abhay understands what he built |
| Interviewers | Something to ask about | Working demos and clear explanations of BrainBarter's AI, payments and security |
| Peers, founders and collaborators | To see if they should reach out | A clear About page and an easy way to write to him |

## 3. Goals

1. Look and feel clearly better than a standard student portfolio: cinematic, calm and interactive, not a template.
2. Run smoothly on small laptops and phones, and on slow internet.
3. Put BrainBarter's AI work first: the RAG (retrieval-augmented generation) tutor and the agentic study planner.
4. Say only true things. No invented numbers, results or claims.
5. Be easy to update. All words live in one file, so new projects and roles can be added in minutes.
6. Be built in a way Abhay can explain line by line in an interview.

## 4. Not goals (do not build these)

- No 3D, no WebGL and no Three.js. This was tried and rejected.
- No ring or circle that follows the mouse pointer all the time. This was tried and rejected.
- No LeetCode link.
- No backend, database, login, blog, CMS (content management system) or contact form that sends mail from a server.
- No analytics or tracking scripts unless Abhay asks later.
- No stock photos, no AI-generated images and no made-up screenshots of projects.
- No Tailwind and no UI kit. The CSS already exists in the prototype.

## 5. Decisions already made (do not reopen)

| Topic | Decision |
|---|---|
| Direction | "Cinematic dark": a dark hero with one warm lamp colour, paper-coloured reading sections |
| Fonts | Instrument Serif for headings and voice, Inter for everything else |
| Colours | Night `#0c0c0d`, paper `#efebe5`, warm `#d9b48a` |
| Photo | Abhay's real photo as a plain, sharp image. No tilt, no depth effect |
| Name | Always "Abhay Kumar Dwivedi" or "AKD", with capitals |
| Home | An overview only. Details live on the other pages |
| About | Intro with photo, fact cards, and "Outside the code" (experience from LinkedIn) |
| Work | BrainBarter (AI first), Seeing in the dark, PlaceMate, Next on my desk, Toolbox |
| Contact | No time or location on this page. Three topic buttons: full-time role, project, just hello |
| Smoke | Light gunpowder-grey smoke follows the pointer on dark sections only, and stays grey |
| Things removed on purpose | "How I work" section, the internship button, the description under the Work heading |

## 6. Success criteria

The build is done when all of these are true:

1. Side by side with `prototype/index.html`, every page matches at 1366 × 820 and at 400 × 860.
2. `/`, `/about`, `/work` and `/contact` each load directly (typing the address or refreshing works).
3. Lighthouse on a phone profile: Performance 90 or more, Accessibility 95 or more, Best Practices 95 or more, SEO 95 or more.
4. The whole site works with the keyboard alone and respects "reduce motion".
5. No text is hard-coded in components. Changing a word in `src/content/site.js` changes the site.
6. No item marked SAMPLE is left in the content file at launch.
7. The site is live on Vercel from the `main` branch, and a `git push` redeploys it.

---

# Part B. PID (implementation)

## 7. Tech stack

| Layer | Choice | Why |
|---|---|---|
| Build tool | Vite | Fast, and Abhay already uses it |
| UI | React 19 with JavaScript (JSX), no TypeScript | His main skill, so he can explain it |
| Routing | React Router, declarative mode (`BrowserRouter`, `Routes`, `Route`) | Real addresses for the four pages with the least machinery |
| Styling | Plain CSS files, copied from the prototype | The CSS is already written and approved |
| Smooth scrolling | `lenis` | Same library as the prototype |
| Animation | CSS transitions, the Web Animations API, IntersectionObserver and one `requestAnimationFrame` loop | No animation library is needed. Do not add GSAP or Framer Motion |
| Fonts | Self-hosted Instrument Serif and Inter (Fontsource packages if available, otherwise the Google Fonts link used in the prototype) | Faster first paint, no layout jump |
| Hosting | Vercel, connected to GitHub | Same host as BrainBarter's frontend |

**Versions:** use the current stable release of each package on the day you start, and write the exact versions into `README.md`. As of December 2026 that means React 19.x, Vite 8.x and React Router 8.x (the package is `react-router`; `react-router-dom` is no longer used). Check with `npm view react version`, `npm view vite version`, `npm view react-router version` and `npm view lenis version`, and read each package's own "getting started" page before using it. Do not rely on memory for these APIs.

**Node:** use the current LTS (long-term support) release and record it in `.nvmrc` and in `package.json` under `engines`.

**Allowed runtime dependencies, and nothing else:** `react`, `react-dom`, `react-router`, `lenis`, and the two font packages.

## 8. Project structure

```
akd-portfolio/
├─ index.html                     Vite entry: meta tags, preload for the hero image, <div id="root">
├─ vercel.json                    sends every path to index.html so client routes work
├─ package.json  .nvmrc  .gitignore  README.md
├─ public/
│  ├─ images/abhay.webp  abhay-sm.webp  abhay-about.webp
│  ├─ favicon.svg                 "AKD" in Instrument Serif on night
│  ├─ og.jpg                      1200 × 630 share image (see 14.2)
│  ├─ robots.txt  sitemap.xml
│  └─ resume.pdf                  added by Abhay later
├─ src/
│  ├─ main.jsx                    creates the root, wraps the app in BrowserRouter
│  ├─ App.jsx                     the frame (header, smoke, wipe, toast, footer) and the routes
│  ├─ content/site.js             ALL words and data (copy of content/site.content.js)
│  ├─ styles/
│  │  ├─ tokens.css               colours, easing, type scale
│  │  ├─ base.css                 resets, helpers (.wrap, .serif, .btn, .lk, reveal rules)
│  │  ├─ chrome.css               loader, header, progress line, cursor label, page wipe, toast, footer, next band
│  │  ├─ home.css  about.css  work.css  contact.css
│  ├─ lib/                        plain JavaScript, no React
│  │  ├─ ticker.js                the single requestAnimationFrame loop
│  │  ├─ smoke.js                 the smoke particle system
│  │  ├─ scroll.js                Lenis setup, scrollToTop, scrollToElement
│  │  ├─ clipboard.js             copy with a fallback
│  │  ├─ hmac.js                  HMAC-SHA256 with the Web Crypto API (for the payment demo)
│  │  ├─ nightScene.js            draws the street illustration on a canvas
│  │  └─ splitWords.js            wraps words for the line-by-line reveal
│  ├─ hooks/
│  │  ├─ useReveal.js             adds "in" when an element scrolls into view
│  │  ├─ useDirectionalFill.js    hover fill that enters from the side the pointer came from
│  │  ├─ useMagnetic.js           links that lean toward the pointer
│  │  ├─ useClock.js              live time in Asia/Kolkata
│  │  └─ usePointerVars.js        writes pointer position into CSS variables
│  ├─ components/
│  │  ├─ frame/  Header.jsx  Footer.jsx  Loader.jsx  SmokeCanvas.jsx  HeroBackdrop.jsx
│  │  │          CursorLabel.jsx  PageWipe.jsx  TransitionLink.jsx  Toast.jsx  ScrollProgress.jsx
│  │  ├─ shared/ Reveal.jsx  Accordion.jsx  NextBand.jsx  Button.jsx  ArrowLink.jsx
│  │  ├─ home/   Hero.jsx  Statement.jsx  Facts.jsx  WorkRows.jsx  Closing.jsx
│  │  ├─ about/  AboutHero.jsx  TorchPhoto.jsx  FactDeck.jsx  Experience.jsx
│  │  ├─ work/   WorkHero.jsx  CaseHeader.jsx  StackList.jsx  AiCards.jsx  FeatureExplorer.jsx
│  │  │          RagStepper.jsx  PaymentDemo.jsx  PlannerDemo.jsx  CompareSlider.jsx
│  │  │          MethodCards.jsx  DragStrip.jsx  Toolbox.jsx
│  │  └─ contact/ ContactHero.jsx  MessageComposer.jsx  DirectLinks.jsx
│  └─ pages/  Home.jsx  About.jsx  Work.jsx  Contact.jsx  NotFound.jsx
└─ docs/HOW_IT_WORKS.md            plain-English tour of the code, written for Abhay (see 17.3)
```

Keep files small. One component per file. If a file passes about 200 lines, split it.

## 9. Content model

1. Copy `content/site.content.js` to `src/content/site.js` unchanged.
2. Components import `site` from that file and read everything from it. **No visible text may be typed directly into a component**, except single symbols such as arrows.
3. Words inside backticks in a string (for example `` `verifyToken` ``) are shown as `<code>`. Write one small helper, `renderInline(text)`, that does this safely without `dangerouslySetInnerHTML`.
4. Arrays written as `['first part', 'second part']` for headings mean: the second part is italic and in the warm colour, exactly as in the prototype.
5. If `site.links.resume` is `null`, do not render any Résumé link. If `site.links.email` still contains `example.com`, print a clear warning during `npm run build`.
6. The comments in the content file are part of the specification. Keep them when you copy the file.

## 10. Design system

Copy these values from `prototype/parts/00-head.html`. Do not approximate them.

### 10.1 Tokens

| Token | Value | Use |
|---|---|---|
| `--night` | `#0c0c0d` | page background, dark sections, text on paper |
| `--paper` | `#efebe5` | reading sections, text on dark |
| `--warm` | `#d9b48a` | the one accent: italic heading words, lamp, progress line, focus ring on dark |
| `--mute` | `#a39d95` | small labels on dark |
| `--ink2` | `#4b4741` | secondary text on paper |
| `--ink3` | `#6a655e` | small labels on paper |
| `--line` | `#cdc7bd` | hairlines on paper |
| `--dline` | `#2a2826` | hairlines on dark |
| `--e` | `cubic-bezier(.76,0,.24,1)` | moves that start and stop firmly (fills, wipes, accordions) |
| `--eo` | `cubic-bezier(.22,1,.36,1)` | moves that settle softly (reveals, cards) |

Status colours used only inside demos: green `#5fbf7f` and `#3f9d5f`, red `#e07a5f`.

### 10.2 Type

- Headings: Instrument Serif, weight 400. Italic for the emphasised part of a heading.
- Body: Inter 400, 500 and 600. Base size 17px, line height 1.6.
- Sizes use `clamp()` exactly as in the prototype: `.huge` (page titles), `.h2`, `.big`, `.lead`.
- Small labels are 14px Inter in a muted colour. Do not use monospace for labels. Monospace is only for real code and IDs.

### 10.3 Layout

- `.wrap`: max width 1240px, side padding `max(5vw, 20px)`.
- Dark sections have **no background of their own**. The page background shows through, which is what lets the smoke appear behind the content. Paper sections have a solid `--paper` background, which hides the smoke.
- Breakpoints used in the prototype: 900px, 820px, 760px, 700px and 640px. Keep them.

### 10.4 Shared pieces

| Class | What it is |
|---|---|
| `.btn` | square-cornered button with a 1px border; on hover a fill slides up from the bottom |
| `.lk` | text link with an underline and a small arrow that nudges on hover |
| `.ul` | nav link with an underline that draws in from the left; stays drawn on the current page |
| `.st` | status with a dot; `.st.live` is green and pulses |
| `.proj`, `.ph`, `.pb`, `.pin`, `.pm` | accordion row: big serif title, meta on the right, round plus that turns into a minus, body that opens with `grid-template-rows: 0fr → 1fr` |
| `.next` | full-width "Next page" band at the end of About and Work |

## 11. Behaviour shared by every page

Port each of these from `prototype/parts/90-script.html`. The numbers below are the ones to keep.

### 11.1 One animation loop
`lib/ticker.js` runs a single `requestAnimationFrame` loop. Everything that moves each frame (Lenis, the cursor label, the lamp, the name spotlight, the torch photo, the smoke) subscribes to it. Skip the work when `document.hidden` is true. **Never store per-frame values in React state.** Use refs and CSS variables.

### 11.2 Loader
Dark full-screen layer with "AKD" in Instrument Serif and a percentage. It counts up while the hero image loads (minimum about 850 ms, maximum 3.5 s), then opens with a circular hole that grows from the centre (a CSS mask with a radius variable, 950 ms). After it opens, the page's entrance animations start. With reduced motion, skip the loader.

### 11.3 Header
- Fixed at the top, white text with `mix-blend-mode: difference`, so it reads on both dark and paper.
- Brand: shows "AKD". On hover or keyboard focus it opens to "Abhay Kumar Dwivedi" by widening the hidden letters. It also opens once by itself about 1.5 s after the Home page first appears, for 2 s. On screens narrower than 640px the nav fades out while the brand is open.
- Nav: About, Work, Contact. On mouse hover the letters scramble and settle (34 ms per step). The current page keeps its underline and has `aria-current="page"`.
- Hides when the visitor scrolls down past 140px and returns when they scroll up.

### 11.4 Scroll progress
A 2px warm line at the very top, scaled by how far the page is scrolled.

### 11.5 Pointer effects (mouse only)
- **There is no ring or dot around the pointer.** The normal system cursor is always visible.
- **Cursor label:** over elements that carry a label (Open, Close, Drag, Copy, Next, Write, Demo, Light, About), an 84px warm disc with that word grows in beside the pointer and follows it with a slight lag (lerp 0.22). It disappears as soon as the pointer leaves. Only on devices where `(hover: hover) and (pointer: fine)` is true.
- **Magnetic links:** `.mag` links lean toward the pointer (30% of the offset on x, 40% on y) and spring back.
- **Directional fill:** rows and bands fill from the top if the pointer came in from the top and from the bottom otherwise, and empty toward the side it leaves from.

### 11.6 Smoke
A fixed, full-screen `<canvas>` that sits **behind** all page content (`z-index: 0`; content is at `z-index: 1`).

- Drawn at half resolution (scale 0.5) and stretched, which softens it for free.
- Three pre-drawn sprites, each 128 × 128, made of 11 soft radial blobs in gunpowder grey `rgb(150,153,160)` at alpha 0.15.
- A particle has position, velocity, radius (starts 46 to 76px), growth (0.8 to 1.4 px per frame), life (1.9 to 3.4 s), rotation and a peak alpha of 0.46. Alpha follows `sin(π · u^0.6)`, so it appears quickly and fades slowly. Draw it stretched 1.45 wide by 0.8 tall so puffs look like wisps.
- Emit one particle for every 22px the pointer travels, **only while the pointer is over an element with `data-smoke`** (dark sections). A click or tap on such a section gives a burst of 8.
- On the Home hero, also emit one slow, large puff about every 230 ms behind the portrait while the hero is on screen.
- Particles move up with the page when it scrolls (subtract the scroll change each frame).
- Maximum 92 particles, or 44 when `navigator.hardwareConcurrency` or `navigator.deviceMemory` is 2 or less.
- Turned off completely with reduced motion.

**Why the smoke stays grey on the hero:** the hero's warm backdrop and the lamp glow are in a separate layer (`HeroBackdrop`, `#heroBg` in the prototype) placed **under** the smoke canvas. The portrait is above the canvas. So the order from back to front is: warm backdrop and lamp, smoke, portrait and text. Keep this order.

### 11.7 Page changes
- All internal links use `TransitionLink`. On click: a paper-coloured layer grows as a circle from the click point (640 ms) while the name of the next page fades in at its centre; then the route changes and the scroll position resets to the top; after 170 ms the layer slides up and away (720 ms); the new page's entrance animations start 260 ms into that.
- Keyboard activation and the browser's back and forward buttons use the centre of the screen as the start point.
- While a change is running, ignore further clicks.
- After the change, move keyboard focus to the new page's `<h1>` and update `document.title` from `site.seo.pageTitles`.
- With reduced motion, change the page instantly.
- A link to the page you are already on scrolls smoothly to the top.
- A link can also name a section, for example "Read the full story" goes to `/work#brainbarter`. After the route changes, jump straight to that section (64px below the top edge) before the layer slides away. The prototype does this with `data-to`.
- The prototype uses hash addresses (`#about`) because it is one file. The real project uses real paths (`/about`).

### 11.8 Reveal on scroll
Elements marked for reveal start 28px lower and transparent, and settle when 8% of them is visible (root margin `0px 0px -5% 0px`), once per visit to the page. Large headings reveal word by word: each word rises from behind a clipping box, 26 ms apart. Leaving a page resets its reveals so they play again next time.

### 11.9 Smooth scrolling
Lenis with `lerp: 0.11`, driven by the ticker. Call its resize method after anything changes the page height (accordion, tab change, route change). Not used with reduced motion.

### 11.10 Copy, toast and clock
- Copy uses `navigator.clipboard.writeText` and falls back to a hidden textarea with `document.execCommand('copy')`.
- Toast: a small paper-coloured message at the bottom centre for 2.4 s, with `role="status"`.
- Clock: `toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' })`, refreshed every 20 s. It appears in the Home hero and the footer only. **It must not appear on the Contact page's main content.**

### 11.11 Reduced motion and touch
- `prefers-reduced-motion: reduce`: no loader, no smoke, no page wipe, no smooth scrolling, no typing effect, no scramble; reveals appear at once.
- Touch devices: no cursor label and no hover-only effects. Everything that opens on hover must also open on tap and on keyboard focus.

## 12. Pages

For each page, the sections are listed in order. "Dark" means no background and `data-smoke`. "Paper" means a solid paper background.

### 12.1 Home (`/`)

| # | Section | Theme | What it does |
|---|---|---|---|
| 1 | Hero | Dark | Portrait anchored to the bottom centre (84% of the hero height, 72% on phones). Role text on the left with "See the work". "Mathura, India" and the live time on the right. The name in huge serif across the bottom, over the portrait |
| 2 | Statement | Paper | One sentence with three underlined phrases. Pointing at, focusing or tapping a phrase shows where it comes from. Side paragraph with "More about me". Four facts |
| 3 | Selected work | Paper | Three accordion rows, one per project. The first is open at the start. Only one is open at a time |
| 4 | Closing | Dark | "Have a role in mind? Let's talk." with "Write to me", a copy-email button, and GitHub, LinkedIn and Résumé links |

Hero details:
- The image is a plain `<img>` with `srcset="abhay-sm.webp 623w, abhay.webp 1118w"`, `sizes="(max-width:760px) 45vh, 52vh"`, explicit `width` and `height`, and `fetchpriority="high"`. Preload it in `index.html`. It never tilts, zooms or moves with the pointer.
- **Lamp:** a soft warm glow in `HeroBackdrop` drifts toward the pointer. Its offset from the centre is 50% of the pointer's horizontal offset and 35% of its vertical offset, eased with lerp 0.06.
- **Name spotlight:** the name is drawn with `background-clip: text` and a radial gradient whose centre follows the pointer's x position, so the letters near the pointer are brightest. On phones the name is solid paper colour.
- A dark gradient over the bottom 40% of the hero (46% on phones) keeps the name readable over the photo.
- Entrance after the loader: portrait fades up, then the name rises, then the side texts and the backdrop fade in.

Selected work row, collapsed: number, name, status, one-line stack. Expanded: summary, three key points, and links ("Read the full story" goes to the matching section of the Work page).

### 12.2 About (`/about`)

| # | Section | Theme | What it does |
|---|---|---|---|
| 1 | Intro | Dark | "Hello, I'm Abhay." with a lead and two paragraphs on the left and the studio photo on the right |
| 2 | Fact cards | Paper | A stack of eight cards. Drag the top one sideways, or use the arrow buttons, to send it to the back |
| 3 | Outside the code | Dark | Four accordion rows of experience: title, organisation and dates, with a summary and points inside. First row open at the start |
| 4 | Next page | Dark | Full-width band: "Next page: Work" |

Torch photo: two copies of the same image stacked. The lower one is grey and dim (`grayscale(1) brightness(.4) contrast(1.15)`). The upper one is in colour and masked by a soft circle. At rest the circle (150px) sits on the face. With a mouse it follows the pointer and grows (lerp 0.14). On touch devices the photo is simply in full colour and the caption is hidden.

Fact deck: cards are absolutely stacked. The top four are visible, each offset about 15px from the one above and slightly rotated (0°, 2.2°, −1.8°, 1.2°). A drag of more than 90px throws the card off and moves it to the back. Use `touch-action: pan-y` so vertical scrolling still works on phones. The counter reads "1 / 8".

Experience rows come from `site.about.experience.roles`, which was copied from Abhay's LinkedIn on 7 December 2026. Do not reword titles or dates.

### 12.3 Work (`/work`)

| # | Section | Theme | What it does |
|---|---|---|---|
| 1 | Heading | Dark | "What I've built, and how it works." and five jump buttons. **No description line and no project count** |
| 2 | BrainBarter | Paper | Header, intro with two links, stack list (AI first), "The AI inside" (three cards), "How it works, piece by piece" (six parts, three demos) |
| 3 | Seeing in the dark | Dark | Header, the research question, the compare slider with darkness levels, "The method" with a Technical / Plain words switch, the "No results yet" note, source link |
| 4 | PlaceMate | Paper | Header and two short paragraphs. Nothing else until it is live |
| 5 | Next on my desk | Paper | A row of five tiles that scrolls sideways (drag with the mouse, swipe on touch) |
| 6 | Toolbox | Dark | Tools in four groups. Pointing at a tool highlights it and says what it was used for. Pointing at a project button highlights all its tools and counts them |
| 7 | Next page | Dark | "Next page: Contact" |

**The AI inside.** Three dark cards on paper. A soft warm glow inside each card follows the pointer. The first two are buttons: they select the matching part in the explorer below and scroll to it. The third is plain.

**How it works, piece by piece.** A tab list on the left (sticky on desktop, a sideways-scrolling row of buttons under 900px) and a panel on the right. Order: AI tutor, Study planner, Payments, Token economy, Sign-in and security, Admin. AI tutor is selected at the start. Use proper tab semantics: `role="tablist"`, `role="tab"` with `aria-selected` and `aria-controls`, `role="tabpanel"`, arrow keys to move between tabs.

**Demo 1, RAG stepper** (`RagStepper`). Five dots on a line: Upload, Chunk, Embed, Retrieve, Answer. Clicking a dot selects that step, fills the line up to it and shows that step's text. It advances by itself every 2.6 s while at least 30% of it is on screen. A small chat mock underneath is dim until step 4; at step 4 it shows "Finding the closest passages…", and at step 5 the answer with two source chips.

**Demo 2, payment check** (`PaymentDemo`). This runs a real HMAC-SHA256 in the browser with `crypto.subtle` and the sample key in the content file.
- "Pay for 50 tokens": make a random `order_…` and `pay_…` id, sign `order_id|payment_id`, show all three, then verify. Result: Verified, wallet goes up by 50.
- "Tamper with the signature": change one character of the signature, highlight it, verify again. Result: Rejected, wallet unchanged.
- "Send the same payment again": verify the original once more. Result: Ignored, because that payment id is already recorded.
- The last two buttons are disabled until a payment exists. If the Web Crypto API is not available, show the "blocked" message.
- **Never put a real secret in this code.** The real check happens on BrainBarter's server.

**Demo 3, study planner** (`PlannerDemo`). Six day cards; today is day 4; days 1 and 2 start as done.
- Clicking a day cycles its check-in: pending, done, partial, skipped.
- A past day that is still pending is shown as "Overdue".
- Status line: "N of 6 days done · streak S ·" then either "on track." or "behind: two overdue days in a row are still pending. Time to re-plan." Streak counts done days from day 1 until the first day that is not done. "Behind" means two or more past days in a row are pending.
- "Re-plan the remaining days": every past day that is not done (and has not already been moved) gives its topic to the remaining days. Its label becomes "Moved"; if it was pending it becomes skipped. All topics for days 4 to 6 are then spread evenly across those days and joined with " + ". Done days never change. If there is nothing to move, say so.
- "Reset" restores the start state.
- This is labelled as a simplified model. In the real app Gemini writes the new plan.

**Compare slider** (`CompareSlider` with `lib/nightScene.js`). A canvas illustration of a street. The right side of the divider shows the daytime scene with segmentation colours laid over it at 55% (Cityscapes palette: sky `#4682b4`, building `#464646`, road `#804080`, sidewalk `#f423e8`, car `#00008e`, person `#dc143c`, vegetation `#6b8e23`, pole `#999999`). The left side shows the same scene darkened, with grain and a lamp glow.
- A full-size invisible `<input type="range">` over the canvas moves the divider, so it works with mouse, touch and arrow keys. Show a focus outline on the frame.
- Five level buttons, L0 to L4, set the darkness (alpha 0, 0.5, 0.68, 0.8, 0.9) and the grain (0, 220, 440, 660, 880 specks). L3 is selected at the start.
- Redraw on resize with a `ResizeObserver`. Cap the device pixel ratio at 1.5.
- **This is an illustration, and the page says so. There are no results yet. Never add numbers, charts or "improvement" claims to this section.**

**The method.** Four cards. A two-button switch changes all four between "Technical" and "Plain words" with a short cross-fade.

### 12.4 Contact (`/contact`)

| # | Section | Theme | What it does |
|---|---|---|---|
| 1 | Heading | Dark | "Let's talk." and one lead paragraph. No time, no location |
| 2 | Message composer | Paper | Three topic buttons, a name field, a message box, "Copy message" and "Open in my email app" |
| 3 | Direct | Dark | The email address in large serif with "Copy email", then rows for GitHub, LinkedIn and Résumé |

Composer rules:
- Choosing a topic types its draft into the message box (3 characters every 16 ms; instantly with reduced motion) and marks that button as pressed.
- If the visitor has typed their own text, the first click on a topic only shows the warning from the content file; the second click on the same topic replaces the text.
- "Copy message" and "Open in my email app" both need a non-empty message. If it is empty, show the error under the box, linked with `aria-describedby`, and focus the box.
- The copied or mailed text is the message, then a blank line, then the name if one was given.
- The mail link is `mailto:` with the topic as the subject (or the default subject) and the text as the body, both URL-encoded.
- Nothing is sent from the page. Say so, as the prototype does.

### 12.5 Not found
Any other address shows a small dark page: "This page doesn't exist." and a link back to Home. Same header and footer.

### 12.6 Footer (every page)
"© 2026 Abhay Kumar Dwivedi", "Mathura, HH:MM IST", links to the four pages, and "Back to top". Remove the prototype's "Preview: … samples" line once the real email and résumé are in place.

## 13. Accessibility

1. One `<h1>` per page, and headings in order.
2. Every interactive thing is a real `<button>` or `<a>`, reachable with Tab, with a visible focus ring (warm on dark, night on paper).
3. Accordions use `aria-expanded` and `aria-controls`; closed bodies are `inert`.
4. Tabs, the range slider, the pressed buttons (`aria-pressed`) and the live status lines (`aria-live="polite"`) behave as described in section 12.
5. Text contrast is at least 4.5 : 1. The muted colours in the token table were chosen for this. Do not make them lighter.
6. Images have useful `alt` text from the content file. Decorative layers have `aria-hidden="true"`.
7. Nothing is conveyed by hover alone, by colour alone or by motion alone.
8. Test the whole site once with only the keyboard, and once with "reduce motion" switched on.

## 14. Performance and SEO

### 14.1 Performance budget

| Item | Budget |
|---|---|
| JavaScript sent on first load, gzipped | 110 KB or less |
| CSS, gzipped | 20 KB or less |
| Hero image | `abhay-sm.webp` (about 85 KB) on phones, `abhay.webp` (about 240 KB) on large or high-density screens |
| Largest Contentful Paint on a mid-range phone on 4G | 2.5 s or less |
| Cumulative Layout Shift | 0.05 or less |

How to stay inside it:
- Load the About, Work and Contact pages with `React.lazy`, and fetch each one when its nav link is hovered or focused.
- Every image has `width` and `height`. Images below the first screen use `loading="lazy"`.
- Only animate `transform`, `opacity`, `clip-path` and CSS variables. Do not animate `width`, `height`, `top` or `left` on large elements.
- No scroll listener does layout work. Use IntersectionObserver.
- Pause the RAG auto-play and the hero's background puffs when they are off screen.

### 14.2 SEO and sharing
- `index.html`: `<title>`, meta description from `site.seo`, `lang="en"`, `theme-color` `#0c0c0d`, canonical link.
- Open Graph and Twitter tags with `public/og.jpg` (1200 × 630): night background, the cut-out photo on the right, "Abhay Kumar Dwivedi" in Instrument Serif and "Full-stack and GenAI engineer" under it. Build it from `assets-source/abhay-cutout-master.png` with a small script, and keep the script in `scripts/`.
- `favicon.svg`: "AKD" in a serif face, paper on night.
- `robots.txt` allows everything. `sitemap.xml` lists the four pages. Fill in the real domain after the first deploy.
- One JSON-LD block of type `Person` with name, job title, the university, and the GitHub and LinkedIn links.

## 15. Deployment

### 15.1 Put the prototype online today (optional, 10 minutes)
The prototype is already a complete static site.
1. Create a GitHub repository named `akd-portfolio` and push this folder.
2. On vercel.com choose **Add New → Project**, import the repository, set **Root Directory** to `prototype`, set **Framework Preset** to **Other**, leave the build command empty, and deploy.
3. The site is live. In this version the pages are `/#about`, `/#work` and `/#contact`.

### 15.2 Deploy the real project
1. `vercel.json` in the project root:
   ```json
   { "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
   ```
   This makes `/about`, `/work` and `/contact` work when opened directly or refreshed.
2. In the Vercel project settings set **Root Directory** to the repository root, **Framework Preset** to **Vite**, build command `npm run build`, output directory `dist`.
3. Every push to `main` deploys to production. Every other branch gets its own preview address.
4. Before the first production deploy, run the launch checklist in 15.3.
5. A custom domain is optional: add it under **Settings → Domains** and follow the DNS steps Vercel shows. Then update the canonical link, `sitemap.xml` and the Open Graph URL.

No environment variables are needed. There are no secrets in this project. If a step would require one, stop and ask.

### 15.3 Launch checklist
- [ ] `site.links.email` is the real address
- [ ] `public/resume.pdf` exists and `site.links.resume` is `'/resume.pdf'`, or the Résumé links are hidden
- [ ] The "Preview: … samples" line is gone from the footer
- [ ] All four addresses load directly and after a refresh
- [ ] Every external link opens the right page in a new tab with `rel="noopener"`
- [ ] Lighthouse scores meet section 6
- [ ] Checked on a real phone, including the drag cards, the sideways tiles and the compare slider
- [ ] Checked with the keyboard only and with "reduce motion" on
- [ ] The share image shows correctly when the link is pasted into WhatsApp and LinkedIn

## 16. Milestones

Do them in order. Do not start one until the one before it passes its checks.

| # | Milestone | Build | Checks |
|---|---|---|---|
| 0 | Read and set up | Read everything. Create the Vite + React project in this folder (keep `prototype/`, `content/` and `assets-source/`). Add `src/content/site.js`, the folder structure, fonts, `vercel.json`, Git | `npm run dev` shows an empty dark page with the fonts loaded. `README.md` lists exact package versions |
| 1 | Styles and frame | Move the prototype's CSS into `src/styles/` with the same class names. Build the header, footer, loader, scroll progress, toast, routes and four empty pages | The header, the brand opening, the nav and the footer match the prototype. The four addresses work |
| 2 | Motion core | Ticker, Lenis, reveal, page wipe with `TransitionLink`, cursor label, magnetic links, directional fill, smoke canvas, hero backdrop | Page changes, reveals and smoke match the prototype. Reduced motion turns them off. No ring around the pointer |
| 3 | Home | All four Home sections from the content file | Matches the prototype at both sizes. Keyword phrases and accordion rows work by mouse, touch and keyboard |
| 4 | About | Intro with torch photo, fact deck, Outside the code, next band | Matches the prototype. Cards can be dragged and moved with the buttons. Photo is in full colour on touch |
| 5 | Work | Everything in 12.3, including the three demos, the compare slider, the method switch, the tiles and the toolbox | Each demo behaves exactly as in section 12.3. The page has no description line under its heading |
| 6 | Contact and 404 | Composer, direct links, not-found page | Validation, copy, mail link and the replace warning all work |
| 7 | Quality | Accessibility pass, performance pass, SEO files, share image, `docs/HOW_IT_WORKS.md` | Section 6 criteria 1 to 5 pass. Lighthouse report saved in `docs/` |
| 8 | Launch | Replace samples, run 15.3, deploy | Site is live on Vercel from `main` |

After each milestone, Claude Code gives Abhay a short plain-English summary of what was built and how the main parts work.

## 17. Changing the site later

### 17.1 Yes, Claude Code in VS Code can keep editing it
The project is ordinary code in a Git repository. Open the folder in VS Code, ask Claude Code for the change, check it with `npm run dev`, then `git push`. Vercel puts the new version online by itself in about a minute.

### 17.2 Common changes and where they live

| Change | Where |
|---|---|
| Any word, link or date | `src/content/site.js` |
| Add a project to Home and Work | add an object to `projects[]` in `src/content/site.js` |
| Add a role to "Outside the code" | add an object to `about.experience.roles` |
| Add or remove a fact card | `about.deck.cards` |
| Add a tool | `work.toolbox.groups` |
| Mark PlaceMate as live | change its `status`, add `links`, and write its `work` section |
| Add results for Seeing in the dark | only after the experiments finish; replace `work.honesty` and add a results block |
| Replace the photo | export new files from `assets-source/` into `public/images/` with the same names and sizes |
| Add the résumé | put the PDF in `public/` and set `links.resume` |
| Colours or fonts | `src/styles/tokens.css` |

### 17.3 Example prompts for later
```
In src/content/site.js, add a new role to about.experience.roles:
title "…", org "…", when "…", summary "…". Do not change anything else.
```
```
PlaceMate is live at https://… . Update its entry in src/content/site.js:
status Live, add the live link and the GitHub link, and write the work section
from the notes I paste below. Keep the same tone as BrainBarter's section.
```
```
Change my email everywhere to …  (it should only need one line in src/content/site.js).
```

### 17.4 The code tour
`docs/HOW_IT_WORKS.md` is written for Abhay, in simple English, so he can explain the site in an interview. It must cover, in this order: how a page loads, how routing and the page wipe work, how the single animation loop works, how the smoke is drawn and why it is cheap, how reveal-on-scroll works, how each demo works (with the exact logic), how the content file drives the pages, and how deployment works. For each part: what it does, the three or four lines that matter most, and two likely interview questions with short answers.

## 18. Open items for Abhay

| Item | Needed for | Status |
|---|---|---|
| Real email address | Contact page, Home closing | Sample in place |
| Résumé PDF | Résumé links | Not provided; links hidden until it is |
| TEDxGLAU wording | "Outside the code" | LinkedIn says "Finance Lead". Abhay also described himself as an organiser and host. Confirm the title to show |
| PlaceMate details and stack | Work page, Toolbox | Waiting until it is live |
| Seeing in the dark results | Work page | Experiments run until March 2027 |
| Custom domain | Launch | Optional |

## 19. Rules for the builder

1. Never invent facts about Abhay, his projects, results, employers or dates. If something is missing, leave it out and ask.
2. Never weaken the honesty lines: "No results yet", "This picture is an illustration", "simplified model", "sample key".
3. Keep the name capitalised: "Abhay Kumar Dwivedi" or "AKD".
4. Write simple, clear English in all visible text and in all comments. Explain an acronym the first time it appears.
5. Comment the code for a reader who is learning: say why, not what.
6. Do not add dependencies beyond section 7 without asking.
7. Do not add 3D, a pointer ring, a LeetCode link, tracking, or any section that is not in this document.
8. When unsure how something should look or move, open the prototype and copy it.
9. Commit after every milestone with a clear message.
