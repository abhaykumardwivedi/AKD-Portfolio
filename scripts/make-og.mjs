// Builds public/og.jpg, the 1200 × 630 picture shown when the site's link is pasted
// into WhatsApp, LinkedIn or a chat app.
//
// How: it writes a small HTML page (night background, the cut-out photo on the right,
// the name in Instrument Serif), opens it in headless Chrome, and saves a screenshot.
// It uses only Node's built-in modules and the Chrome already on this computer,
// so the project needs no extra package for it.
//
// Run:  node scripts/make-og.mjs
// If Chrome is somewhere unusual:  CHROME="/path/to/chrome" node scripts/make-og.mjs
// (Re-run it only when the photo, the name or the role changes.)

import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { site } from '../src/content/site.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const W = 1200;
const H = 630;
const PORT = 9341;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// The usual install places on Windows, macOS and Linux.
const CHROME =
  process.env.CHROME ||
  [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ].find((p) => existsSync(p));
if (!CHROME) throw new Error('Chrome was not found. Set the CHROME environment variable to its path.');

const file = (p) => pathToFileURL(join(root, p)).href;
// The cleaned, upscaled cut-out made by scripts/make-photos.mjs (run that first if the photo changes).
const photo = file('public/images/abhay.webp');
const serif = file('node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2');
const sans = file('node_modules/@fontsource/inter/files/inter-latin-400-normal.woff2');

// The same colours as src/styles/tokens.css: night, paper, mute and the warm "lamp".
const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:'Instrument Serif';src:url('${serif}') format('woff2')}
@font-face{font-family:'Inter';src:url('${sans}') format('woff2')}
*{margin:0;box-sizing:border-box}
html,body{width:${W}px;height:${H}px;overflow:hidden;background:#0c0c0d}
/* A soft warm glow behind the photo, like the hero's lamp. */
.glow{position:absolute;right:-60px;bottom:-200px;width:760px;height:760px;border-radius:50%;
  background:radial-gradient(closest-side,rgba(217,180,138,.22),rgba(217,180,138,0))}
.photo{position:absolute;right:70px;bottom:0;height:610px;width:auto}
.text{position:absolute;left:72px;top:0;bottom:0;width:640px;display:flex;flex-direction:column;justify-content:center}
.mark{font:400 22px 'Instrument Serif';color:#a39d95;letter-spacing:.02em;margin-bottom:28px}
h1{font:400 96px/0.98 'Instrument Serif';color:#efebe5;letter-spacing:-.01em}
p{font:400 30px 'Inter';color:#a39d95;margin-top:28px;letter-spacing:-.01em}
</style></head><body>
<div class="glow"></div>
<img class="photo" src="${photo}" alt="">
<div class="text"><div class="mark">${site.person.initials}</div><h1>${site.person.name}</h1><p>${site.person.role.join(' ')}</p></div>
</body></html>`;

const work = mkdtempSync(join(tmpdir(), 'akd-og-'));
const page = join(work, 'og.html');
writeFileSync(page, html);

const chrome = spawn(
  CHROME,
  ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${join(work, 'profile')}`, '--no-first-run', '--hide-scrollbars', '--allow-file-access-from-files', 'about:blank'],
  { stdio: 'ignore' }
);

try {
  // Wait until Chrome is listening, then talk to its page over the DevTools protocol.
  let target;
  for (let i = 0; i < 50 && !target; i++) {
    try {
      target = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find((t) => t.type === 'page');
    } catch {
      await sleep(200);
    }
  }
  if (!target) throw new Error('Chrome did not start.');

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  let id = 0;
  const pending = new Map();
  ws.addEventListener('message', (e) => {
    const m = JSON.parse(e.data);
    if (pending.has(m.id)) {
      pending.get(m.id)(m);
      pending.delete(m.id);
    }
  });
  const send = (method, params = {}) =>
    new Promise((res, rej) => {
      pending.set(++id, (m) => (m.error ? rej(new Error(m.error.message)) : res(m.result)));
      ws.send(JSON.stringify({ id, method, params }));
    });

  await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: pathToFileURL(page).href });
  // Wait for the fonts and the photo, or the screenshot would show a fallback font or no photo.
  await send('Runtime.evaluate', {
    expression: `new Promise(r=>{const go=()=>document.fonts.ready.then(()=>{const i=document.querySelector('img');i.complete?r():i.onload=r});document.readyState==='complete'?go():addEventListener('load',go)})`,
    awaitPromise: true,
  });
  const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 86, clip: { x: 0, y: 0, width: W, height: H, scale: 1 } });
  const out = join(root, 'public/og.jpg');
  writeFileSync(out, Buffer.from(shot.data, 'base64'));
  ws.close();
  console.log(`Wrote ${out}`);
} finally {
  chrome.kill();
  await sleep(300);
  rmSync(work, { recursive: true, force: true });
}
