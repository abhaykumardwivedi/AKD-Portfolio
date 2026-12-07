# How this site works

A plain-English tour of the code, written so you can explain any part of it in an interview.
Each part has three pieces: what it does, the few lines that matter most, and two questions an interviewer might ask, with short answers.

The parts follow the order of a visit: the page loads, you move between pages, things animate, you scroll, you try the demos. Then come the content file and deployment.

---

## 1. How a page loads

**What it does.** The server sends one small `index.html` for every address (`/`, `/about`, `/work`, `/contact`). It contains no page content. It loads one JavaScript file (`main.jsx`, bundled), which starts React, and React draws the page that matches the address.

While that happens, a dark **loader** with "AKD" and a percentage covers the screen. On Home it waits for the hero photo, and on the other pages for the fonts. It stays for at least about 850 ms and never more than 3.5 s. Then a circular hole grows from the centre and the page's entrance animations start.

Some files can be fetched before the main script asks for them. Small hints in `index.html` tell the browser about those files early:

- the three fonts used in the first screen;
- the hero photo, on Home only;
- the code of the page in the address bar, because About, Work and Contact are separate files.

**The lines that matter** (`index.html`, `vite.config.js`, `src/main.jsx`, `src/App.jsx`):

```html
<!-- index.html: marks that JavaScript runs, so CSS may hide things a script will reveal -->
<script>document.documentElement.classList.add('js')</script>
```

```js
// App.jsx: Home is in the first download; the other pages load only when needed
const About = lazy(() => preloadPage('/about'));
```

```js
// Loader.jsx: On Home wait for the photo, elsewhere for the fonts
(getStage().path === '/' ? heroLoaded : document.fonts.ready).then(done);
```

```js
// vite.config.js (preloadHints): one index.html serves every address, so a tiny script picks the right hints
var m = {"/about": ["/assets/About-….js", …]}, p = location.pathname…;
```

**Interview questions**

- *Why are About, Work and Contact separate JavaScript files?* Most visitors land on Home. Splitting the other pages out (code splitting with `React.lazy`) keeps the first download at about 106 KB gzipped. Each page's file starts downloading when its link is hovered or focused, so by the time it's clicked it is usually ready.
- *Why does the photo preload use a script and not a plain `<link rel="preload">`?* The same `index.html` is served for every address. A plain link would make About, Work and Contact download a 240 KB photo they never show. The inline script checks the address first and runs before the browser has parsed the rest of the page, so the preload still starts early.

---

## 2. Routing and the page wipe

**What it does.** React Router maps each address to a page component. When you click an internal link, the address changes at once, but the new page is **not** shown at once:

1. A paper-coloured circle grows from where you clicked until it covers the screen. The next page's name rises in the middle.
2. Meanwhile the next page's code finishes downloading.
3. Under the paper, the old page is swapped for the new one. The scroll jumps to the top (or to the `#section` in the link), the tab title and canonical link update, and keyboard focus moves to the new page's main heading.
4. The paper slides up and away, and the new page's entrance animations play.

The browser's Back and Forward buttons go through the same path, with the circle starting in the centre. With "reduce motion" switched on, there is no wipe: the page simply changes.

**The lines that matter** (`src/hooks/usePageTransition.js`, `src/components/frame/TransitionLink.jsx`):

```js
// App.jsx: Routes draws `shown`, which lags behind the real address while the paper covers the screen
<Routes location={shown}>
```

```js
// usePageTransition.js: grow the circle and download the next page at the same time
await Promise.all([grow.finished, preloadPage(path)]);
setStage({ entered: false, path });   // the new page waits before revealing
swapTo(target);                        // swap under the paper
await waitMounted(path);               // the new page reports that it is in the DOM
```

```js
// TransitionLink.jsx: a real <a href>, so Ctrl-click, middle-click and the keyboard all still work
if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
e.preventDefault();
```

**Interview questions**

- *How do you animate between pages when the router changes the page instantly?* Two locations are kept: the real one from the router, and a `shown` one that `<Routes location={shown}>` renders. During the wipe they differ. The hook updates `shown` only once the paper covers the screen.
- *How does a single-page app keep `/work` working when it is typed in or refreshed?* The host must serve `index.html` for every path. `vercel.json` has a rewrite for exactly that, and React Router then reads the address and draws the right page.

---

## 3. The single animation loop

**What it does.** Several things move every frame: smooth scrolling, the cursor label, the hero lamp, the torch on About, the smoke, the scroll progress line. Instead of each one starting its own `requestAnimationFrame` loop, there is **one** loop in `src/lib/ticker.js`, and each feature subscribes to it. Lenis (smooth scrolling) runs first in every frame, so all the others read the new scroll position.

Per-frame values never go into React state. Re-rendering React 60 times a second would be far too slow. They are written straight to the element instead: a CSS variable or a `style.transform`.

**The lines that matter** (`src/lib/ticker.js`):

```js
const dt = Math.min(50, now - last);       // cap the step so a slow frame does not make things jump
if (beforeFrame) beforeFrame(now);         // Lenis moves the page first
subscribers.forEach((fn) => fn(dt, dy, y)); // then everyone else, with time step, scroll change and scroll position
requestAnimationFrame(frame);
```

```js
// A subscriber (TorchPhoto.jsx): ease towards the target and write a CSS variable, no React render
x = lerp(x, tx, 0.14);
fig.style.setProperty('--tx', (x * 100).toFixed(2) + '%');
```

**Interview questions**

- *Why not keep the mouse position in `useState`?* Every `setState` re-renders the component, and the pointer moves up to 120 times a second. Writing to a ref and then to a CSS variable skips React entirely; the browser only repaints.
- *What does `dt` do?* It is the time since the last frame. Movement is scaled by it (`k = dt / 16.7`), so the smoke moves at the same speed on a 60 Hz and a 120 Hz screen. It is capped at 50 ms, so returning to a background tab does not make everything leap forward.

---

## 4. The smoke, and why it is cheap

**What it does.** Gunpowder-silver smoke follows the pointer over the dark sections. There is one full-screen `<canvas>` behind the pages. Dark sections have no background, so the smoke shows through them. Paper sections have a solid background, so they hide it.

It stays cheap in four ways:

1. The canvas is drawn at **half size** and stretched by CSS. That means four times fewer pixels, and the stretch softens the edges for free.
2. Each puff is one of **three small pictures (sprites)** drawn once at start-up, then stamped with `drawImage`, which is very fast.
3. There is a **hard limit** of 92 puffs (44 on weak devices). The oldest is dropped when the limit is reached.
4. When no puff is alive, the frame **does nothing at all**.

**The lines that matter** (`src/lib/smoke.js`, `src/components/frame/SmokeCanvas.jsx`):

```js
canvas.width = Math.ceil(window.innerWidth * S);   // S = 0.5
if (puffs.length >= MAX) puffs.shift();             // the hard limit
if (!puffs.length) { /* clear once, then */ return; } // idle = free
ctx.globalAlpha = p.a * Math.sin(Math.PI * Math.pow(u, 0.6)); // rises quickly, fades slowly
```

```js
// SmokeCanvas.jsx: one puff for every 22px the pointer travels, only over [data-smoke] sections
while (acc > 22) { acc -= 22; sys.emit(e.clientX, e.clientY, …); }
```

**Interview questions**

- *Why a 2D canvas and not DOM elements or WebGL?* Up to 92 moving, rotating, fading shapes as DOM elements would mean 92 layers for the browser to lay out. WebGL would add a large library and complexity for a small effect. A half-size 2D canvas stamping cached sprites is a few `drawImage` calls per frame.
- *How does the smoke stay where it was when you scroll?* The canvas is fixed to the screen, but each puff belongs to a place on the page. Every frame the loop passes `dy`, how far the page scrolled, and each puff moves up by that amount (`p.y += p.vy * k - dy`).

---

## 5. Reveal on scroll

**What it does.** Elements marked `data-rv` start 28 px low and transparent. When 8% of one comes on screen (and the page's entrance has started), it gets a `data-in` attribute and CSS moves it into place. Headings rise word by word: the `Words` component wraps each word in a span with a slightly later delay. It happens once per visit to a page. With "reduce motion", everything is visible at once.

**The lines that matter** (`src/hooks/useReveal.js`, `src/styles/base.css`):

```js
const io = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.setAttribute('data-in', ''); io.unobserve(e.target); }
}), { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });
```

```css
.js [data-rv] { opacity: 0; translate: 0 28px; transition: opacity .9s var(--eo) var(--d, 0s), translate 1s var(--eo) var(--d, 0s); }
.js [data-rv][data-in] { opacity: 1; translate: none; }
```

**Interview questions**

- *Why IntersectionObserver and not a scroll listener?* A scroll listener runs on every scroll event and has to measure positions (`getBoundingClientRect`), which forces layout work. IntersectionObserver lets the browser report when an element crosses into view, off the main thread's critical path.
- *Why an attribute (`data-in`) and not a class?* React owns `className` and rewrites it whenever the component renders, which would wipe a class added by hand. React doesn't touch an attribute it doesn't know about. Also, the `js` class on `<html>` means that without JavaScript nothing is hidden at all.

---

## 6. The demos, with their exact logic

All the demos are on the Work page and run entirely in the browser. None of them talks to a server.

### 6.1 RAG stepper (`src/components/work/RagStepper.jsx`)

Shows the five steps of RAG (retrieval-augmented generation), from upload to a cited answer. It moves on by itself every 2.6 s while at least 30% of it is on screen, and pauses otherwise. Clicking a step picks it and restarts the timer. From step 4 the chat shows the question, and at step 5 the answer appears with its sources.

```js
const io = new IntersectionObserver((e) => (e[0].isIntersecting ? play() : stop()), { threshold: 0.3 });
timer.current = setInterval(() => setStep((s) => (s + 1) % rag.steps.length), rag.autoAdvanceMs);
<div className="demo" id="rag" data-s={step}>  // CSS reads data-s to wake the chat
```

### 6.2 Payment check (`src/components/work/PaymentDemo.jsx`, `src/lib/hmac.js`)

A real HMAC-SHA256 (a "keyed fingerprint") runs in the browser with the browser's Web Crypto API and a **sample key**. "Pay" creates an order id and a payment id, signs `order|payment` with the key, then verifies it the way BrainBarter's server does:

1. Recompute the signature and compare. If it differs, reject (**Tamper** changes one character to show this).
2. If this `payment_id` was already credited, ignore it (**Replay** sends the same payment again to show this). A `Set` stands in for the database's unique column.
3. Otherwise add 50 tokens.

```js
const expected = await hmacHex(d.sampleKey, `${order}|${pay}`);
if (expected !== sig) return say('bad', …rejected);
if (seenIds.current.has(pay)) return say('ok', …ignored);
seenIds.current.add(pay); walletRef.current += d.tokensPerPayment;
```

### 6.3 Study planner (`src/components/work/PlannerDemo.jsx`)

A **simplified model** of BrainBarter's planner (in the real app, Gemini writes the new plan). Six days, today is day 4. Clicking a day cycles its check-in: pending → done → partial → skipped. "Re-plan" does three things:

1. Every past day that is not done hands its topic on (once).
2. Those topics are pooled with everything planned from today onwards.
3. The pool is spread evenly over the remaining days. Finished days are never touched.

The status line shows days done, the streak (counted from day 1 to the first day not done), and "behind" when two or more past days in a row are still pending.

```js
const all = [...carry];
for (let i = TODAY - 1; i < DAYS; i++) all.push(...topics[i].split(' + '));
const n = DAYS - TODAY + 1;
for (let k = 0; k < n; k++)
  topics[TODAY - 1 + k] = all.slice(Math.floor(k * all.length / n), Math.floor((k + 1) * all.length / n)).join(' + ');
```

### 6.4 Compare slider for "Seeing in the dark" (`CompareSlider.jsx`, `src/lib/nightScene.js`)

An **illustration**, not a result: the page says so, and no numbers are shown because the experiments are not finished. A street is painted twice into off-screen canvases, once normally and once in the Cityscapes label colours. Moving the divider only copies those pictures, which is fast. Left of the divider, the street is darkened with grain (sensor noise) at five levels.

An invisible full-size `<input type="range">` lies over the canvas, so mouse, touch, the arrow keys and screen readers all work with no extra code.

```js
<input type="range" min="0" max="100" … onInput={() => redrawRef.current()} />   // uncontrolled: no React render per move
const x = draw(+rangeRef.current.value, levelRef.current);                      // copies two cached pictures
```

### 6.5 The other interactions

- **Method switch** (`MethodCards.jsx`): two buttons swap the four cards between the technical and the plain-words text. The text fades out, changes after 240 ms, then fades back in.
- **Feature tabs** (`FeatureExplorer.jsx`): the usual tab pattern. The arrow keys move between tabs, and each tab controls one panel.
- **Fact deck on About** (`FactDeck.jsx`): drag the top card sideways more than 90 px, or use the arrow buttons, to send it to the back. A mostly vertical drag is treated as page scrolling, so phones can still scroll past it.
- **Skills marquee on Home** (`SkillsMarquee.jsx`): the Toolbox names in two rows drifting in opposite directions, moved by the shared ticker. The speed eases towards a target (34 px/s, or 7 px/s while the mouse is over it), and scrolling adds a little push (`speed += (target + |dy| * 6 - speed) * 0.06`). Each row holds its list twice and jumps back by one list-width, so the loop is seamless. Screen readers get a plain hidden list instead.
- **Scroll-lit statement on Home** (`Statement.jsx`): one CSS variable, `--lit`, goes from 0 to 1 as the sentence moves up the screen. Each word knows its number (`--i`), and CSS sets its opacity to `clamp(.5, lit × (words + 2) − i, 1)`, so the words light up one after another with no React render. Unlit words stay at half strength, which still passes the contrast rule for large text.
- **Signature** (`Signature.jsx`): an SVG of the signature that "writes itself" when it scrolls into view. A gradient mask, twice as wide as the signature, slides across it and uncovers the ink from left to right.
- **Message composer on Contact** (`MessageComposer.jsx`): a topic button types a draft in, 3 characters every 16 ms. If you have typed your own words, the first press only warns you and the second press replaces them. "Email" builds a `mailto:` link at click time with the subject and body URL-encoded.

**Interview questions**

- *Isn't putting an HMAC key in the browser insecure?* It would be with a real key, which is why this one is a labelled sample. In BrainBarter the secret lives only on the server. The demo shows the *logic* of verification: recompute, compare, and credit each `payment_id` once. That logic is what stops forged and replayed payments.
- *Why is the slider's range input uncontrolled?* A controlled input re-renders React on every move. Here the input keeps its own value and the canvas redraws straight from it. React state is used only for the darkness level, which changes on a click.

---

## 7. How the content file drives the pages

**What it does.** Every word on the site lives in `src/content/site.js`:

- the person, the links, every page's sections, the projects, the demos' text;
- small interface labels (under `ui`);
- the search-engine text (under `seo`).

Components import `site` and render from it. No visible text is typed into a component. Change a word in that file and the site changes.

The file also feeds the build. The SEO plugin in `vite.config.js` reads `site.seo` and `site.person` to write:

- the description, the canonical link and the share-card tags into `index.html`;
- one JSON-LD block (structured data that tells search engines who the page is about);
- `sitemap.xml` and `robots.txt`.

The build also prints a warning while the email is still the sample address.

A few small conventions let the content stay plain text:

- **Backticks** around a word, such as `` `credit_purchase()` ``, render as code (`renderInline`).
- **Two-part headings** (`['Have a role in mind?', "Let's talk."]`) render with the second part in italic (`Emph`).
- **`{n}`-style placeholders** are filled in by `fill()`.

**The lines that matter:**

```js
// any component
import { site } from '../../content/site.js';
<h1>{site.person.name}</h1>
```

```js
// vite.config.js: the share card, written from the content file at build time
prop('og:description', site.seo.description),
```

**Interview questions**

- *Why put all text in one file instead of in the components?* Content and code change for different reasons, and often different people change them. One file means a word can be fixed without reading JSX. It also makes it easy to check that nothing false or out of date is on the site.
- *Why are the share tags written at build time and not by React?* WhatsApp, LinkedIn and many crawlers read the raw HTML and never run JavaScript. If React added the tags, those services would never see them.

---

## 8. How deployment works

**What it does.** The site is static: HTML, CSS, JavaScript, images and fonts, with no server code and no secrets. `npm run build` puts everything into `dist/`. Vercel runs that build on every push:

- a push to `main` updates the live site;
- any other branch gets its own preview address.

One rule in `vercel.json` sends every unknown path to `index.html`, so `/about` works when typed in or refreshed. Real files such as `/og.jpg` and `/sitemap.xml` are served first, because Vercel checks for a file before it applies rewrites.

**The lines that matter:**

```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```

```js
// src/content/site.js: the one line to change after the first deploy or a custom domain
url: 'https://akd-portfolio.vercel.app',
```

The share image `public/og.jpg` is made by `node scripts/make-og.mjs`. It draws the card as a small HTML page, opens it in headless Chrome, and saves a screenshot. Re-run it if the photo, the name or the role changes.

**Interview questions**

- *What happens between `git push` and the site updating?* Vercel sees the push, installs the exact package versions from `package-lock.json`, runs `npm run build`, and serves `dist/` from its network around the world. If the build fails, the old version stays live.
- *Why are there no environment variables?* There is nothing secret to hide. The site has no backend, and the only "key" is the payment demo's labelled sample. Anything a browser downloads is public anyway, so a real secret could never live here.
