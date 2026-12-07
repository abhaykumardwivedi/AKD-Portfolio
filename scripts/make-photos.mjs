// Builds the site's photos in public/images/ from the files in assets-source/.
//
//   abhay-original.jpg      the studio photo, 1716 × 2576
//   abhay-original-2x.jpg   the same photo upscaled 2× (3432 × 5152) with Magnific Precision (sublime, portraits).
//                           The face was compared with the original: same features, sharper detail.
//   abhay-cutout-master.png the cut-out at 1716 × 2576. It lines up pixel for pixel with the original,
//                           so its outline (the alpha channel) is reused on the upscaled photo.
//
// What it fixes:
//   1. Stray hair: the curl hanging behind the jaw and the thin wisps behind the ear are removed.
//      On the cut-out they are simply made transparent. On the About photo (which has a background)
//      they are painted over with the background around them ("inpainting").
//   2. The cut-out's outline: thin flyaway strands are trimmed, holes inside the hair are filled,
//      and the orange-grey fringe left by the old studio background is replaced with the colour
//      from just inside the edge, so the outline looks clean on the dark page.
//
// It runs in headless Chrome (canvas + WebP encoder), so the project needs no image package.
// Run:  node scripts/make-photos.mjs      (CHROME=/path/to/chrome if Chrome is not found)

import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PORT = 9342;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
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

const src = (f) => pathToFileURL(join(root, 'assets-source', f)).href;

// Everything below is in pixels of the ORIGINAL photo (1716 × 2576). The 2× photo is handled by doubling.
const CONFIG = {
  original: src('abhay-original.jpg'),
  upscaled: src('abhay-original-2x.jpg'),
  cutout: src('abhay-cutout-master.png'),
  // The framing of the two photos, the same as the earlier versions of the site.
  hero: { x: 278, y: 326, w: 1118, h: 1794 },
  about: { x: 330, y: 200, w: 1080, h: 1350 },
  // The line of the jaw and the bottom of the right ear, traced by hand at high zoom. In this area the old
  // cut-out was soft and also took in the curl of hair hanging behind the jaw, so here the outline is
  // redrawn from this line instead: the person is left of it, background right of it.
  jawLine: [[1063, 776], [1060, 782], [1055, 787], [1049, 789], [1042, 789], [1037, 789], [1034, 793], [1033, 805], [1031, 812], [1027, 820], [1025, 830],
    [1023, 840], [1018, 850], [1012, 860], [1009, 870], [1006, 880], [1005, 886]],
  jawZone: { x0: 990, x1: 1085, y0: 776, y1: 886 },
  // The right ear, where the old cut-out was half see-through: skin-coloured pixels here are made solid.
  earBox: { x0: 1028, x1: 1086, y0: 650, y1: 776 },
  // Areas holding only stray hair and background (they stop short of the head, the jaw and the ear).
  strays: {
    // thin wisps behind the top of the right ear
    ear: [[1080, 664], [1100, 650], [1125, 650], [1125, 722], [1083, 722], [1082, 700], [1081, 682]],
    // wisps standing up from the top right of the hair, above the main hair edge
    top: [[921, 384], [935, 393], [955, 392], [975, 397], [1000, 401], [1020, 411], [1042, 419], [1060, 425],
      [1066, 425], [1066, 330], [921, 330]],
  },
  // A light-grey spot above the left ear, where the studio wall showed through the hair (cut-out only).
  greySpots: [{ x0: 672, x1: 698, y0: 664, y1: 694 }],
  headBottom: 760, // flyaway trimming is only done above this line (the hair), never on the body
  outputs: {
    hero: [2236, 1400, 800], // widths; the first is the full upscaled crop
    about: [1400, 800],
  },
  quality: { hero: 0.86, about: 0.84 },
};

// ---------------------------------------------------------------------------------------------
// This function runs inside Chrome. It returns { name: dataURL } for every output file.
async function build(C) {
  const load = async (url) => {
    const im = new Image();
    im.src = url;
    await im.decode();
    return im;
  };
  const canvas = (w, h) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  };
  const pixels = (im, x = 0, y = 0, w = im.width, h = im.height, dw = w, dh = h) => {
    const c = canvas(dw, dh);
    const g = c.getContext('2d');
    g.imageSmoothingQuality = 'high';
    g.drawImage(im, x, y, w, h, 0, 0, dw, dh);
    return g.getImageData(0, 0, dw, dh);
  };
  const inPoly = (px, py, poly) => {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i];
      const [xj, yj] = poly[j];
      if (yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  };
  // Greyscale erosion / dilation with a square window: the darkest / brightest value nearby.
  const morph = (a, w, h, r, fn) => {
    const tmp = new Uint8ClampedArray(a.length);
    const out = new Uint8ClampedArray(a.length);
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        let v = a[y * w + x];
        for (let k = Math.max(0, x - r); k <= Math.min(w - 1, x + r); k++) v = fn(v, a[y * w + k]);
        tmp[y * w + x] = v;
      }
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        let v = tmp[y * w + x];
        for (let k = Math.max(0, y - r); k <= Math.min(h - 1, y + r); k++) v = fn(v, tmp[k * w + x]);
        out[y * w + x] = v;
      }
    return out;
  };
  const blur3 = (a, w, h) => {
    const out = new Uint8ClampedArray(a.length);
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        let s = 0, n = 0;
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++) {
            const X = x + dx, Y = y + dy;
            if (X >= 0 && Y >= 0 && X < w && Y < h) (s += a[Y * w + X]), n++;
          }
        out[y * w + x] = Math.round(s / n);
      }
    return out;
  };
  const encode = (img, widths, q) => {
    const full = canvas(img.width, img.height);
    full.getContext('2d').putImageData(img, 0, 0);
    return widths.map((w) => {
      const h = Math.round((img.height * w) / img.width);
      const c = canvas(w, h);
      const g = c.getContext('2d');
      g.imageSmoothingQuality = 'high';
      g.drawImage(full, 0, 0, w, h);
      return c.toDataURL('image/webp', q);
    });
  };

  const [orig, up, cut] = await Promise.all([load(C.original), load(C.upscaled), load(C.cutout)]);
  const W = orig.width, H = orig.height;

  // ---- 1. Clean the cut-out's outline at the original size.
  const cutPx = pixels(cut).data;
  let alpha = new Uint8ClampedArray(W * H);
  for (let i = 0; i < W * H; i++) alpha[i] = cutPx[i * 4 + 3];

  const fillPoly = (arr, poly, v) => {
    const xs = poly.map((p) => p[0]), ys = poly.map((p) => p[1]);
    for (let y = Math.min(...ys); y <= Math.max(...ys); y++)
      for (let x = Math.min(...xs); x <= Math.max(...xs); x++) if (inPoly(x + 0.5, y + 0.5, poly)) arr[y * W + x] = v;
  };
  // Jaw: solid left of the traced line, transparent right of it. The right side is also "stray"
  // (the curl), which the About photo needs to know to paint it over.
  const Z = C.jawZone;
  const person = [[Z.x0, Z.y0], ...C.jawLine, [Z.x0, Z.y1]];
  const curl = [...C.jawLine, [Z.x1, Z.y1], [Z.x1, Z.y0]];
  const inPerson = new Uint8Array(W * H);
  fillPoly(inPerson, person, 1);
  for (let y = Z.y0; y < Z.y1; y++) for (let x = Z.x0; x < Z.x1; x++) alpha[y * W + x] = inPerson[y * W + x] ? 255 : 0;
  const stray = new Uint8Array(W * H); // 1 = stray hair to remove on both photos, 2 = cut-out only
  fillPoly(stray, curl, 1);
  fillPoly(stray, C.strays.ear, 1);
  fillPoly(stray, C.strays.top, 2);
  for (let i = 0; i < W * H; i++) if (stray[i]) alpha[i] = 0;
  // Ear: skin is clearly redder than the grey wall behind it (red minus blue), so those pixels become solid.
  const op = pixels(orig).data;
  const E = C.earBox;
  for (let y = E.y0; y < E.y1; y++)
    for (let x = E.x0; x < E.x1; x++) {
      const i = y * W + x;
      const skin = Math.max(0, Math.min(255, (op[i * 4] - op[i * 4 + 2] - 28) * 14));
      alpha[i] = Math.max(alpha[i], skin);
    }

  // Flyaways: an "opening" (erode, then dilate, radius 3) removes anything thinner than about 7px,
  // and leaves thicker shapes as they were. Only in the hair.
  const opened = morph(morph(alpha, W, H, 3, Math.min), W, H, 3, Math.max);
  for (let y = 0; y < C.headBottom; y++) for (let x = 0; x < W; x++) alpha[y * W + x] = Math.min(alpha[y * W + x], opened[y * W + x]);

  // Holes: any see-through spot that cannot be reached from the photo's border is inside the person, so it is filled.
  const reach = new Uint8Array(W * H);
  const stack = [];
  for (let x = 0; x < W; x++) stack.push(x, (H - 1) * W + x);
  for (let y = 0; y < H; y++) stack.push(y * W, y * W + W - 1);
  while (stack.length) {
    const i = stack.pop();
    if (reach[i] || alpha[i] >= 250) continue;
    reach[i] = 1;
    const x = i % W, y = (i / W) | 0;
    if (x > 0) stack.push(i - 1);
    if (x < W - 1) stack.push(i + 1);
    if (y > 0) stack.push(i - W);
    if (y < H - 1) stack.push(i + W);
  }
  for (let i = 0; i < W * H; i++) if (!reach[i]) alpha[i] = 255;

  // Pull the edge in by 1px and soften it, so the ring of mixed background colour falls outside.
  alpha = blur3(morph(alpha, W, H, 1, Math.min), W, H);

  // ---- 2. Home: the cut-out on the upscaled photo.
  const hx = C.hero.x * 2, hy = C.hero.y * 2, hw = C.hero.w * 2, hh = C.hero.h * 2;
  const hero = pixels(up, hx, hy, hw, hh);
  // The cleaned outline, enlarged 2× with smooth interpolation.
  const mask = canvas(W, H);
  const mg = mask.getContext('2d');
  const mImg = mg.createImageData(W, H);
  for (let i = 0; i < W * H; i++) {
    mImg.data[i * 4] = mImg.data[i * 4 + 1] = mImg.data[i * 4 + 2] = alpha[i];
    mImg.data[i * 4 + 3] = 255;
  }
  mg.putImageData(mImg, 0, 0);
  const a2px = pixels(mask, C.hero.x, C.hero.y, C.hero.w, C.hero.h, hw, hh).data;
  const a2 = new Uint8ClampedArray(hw * hh);
  for (let i = 0; i < hw * hh; i++) a2[i] = a2px[i * 4];

  const d = hero.data;
  // The grey spot above the left ear: bright, colourless pixels there are painted over with the hair around them.
  const inpaint = (data, w, idx, iterations) => {
    const f = new Float32Array(data.length / 4 * 3);
    for (let i = 0; i < f.length / 3; i++) (f[i * 3] = data[i * 4]), (f[i * 3 + 1] = data[i * 4 + 1]), (f[i * 3 + 2] = data[i * 4 + 2]);
    for (let it = 0; it < iterations; it++)
      for (const i of idx)
        for (let ch = 0; ch < 3; ch++)
          f[i * 3 + ch] = (f[(i - 1) * 3 + ch] + f[(i + 1) * 3 + ch] + f[(i - w) * 3 + ch] + f[(i + w) * 3 + ch]) / 4;
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5) * 2;
    for (const i of idx) {
      const n = rnd() * 3; // a little grain, so the patch is not unnaturally smooth
      data[i * 4] = f[i * 3] + n; data[i * 4 + 1] = f[i * 3 + 1] + n; data[i * 4 + 2] = f[i * 3 + 2] + n;
    }
  };
  {
    let spot = new Uint8ClampedArray(hw * hh);
    for (const s of C.greySpots)
      for (let y = (s.y0 - C.hero.y) * 2; y < (s.y1 - C.hero.y) * 2; y++)
        for (let x = (s.x0 - C.hero.x) * 2; x < (s.x1 - C.hero.x) * 2; x++) {
          const i = (y * hw + x) * 4;
          const lum = 0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2];
          const sat = Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]);
          if (lum > 70 && sat < 40) spot[y * hw + x] = 255;
        }
    spot = morph(spot, hw, hh, 2, Math.max);
    const idx = [];
    for (let i = 0; i < hw * hh; i++) if (spot[i]) idx.push(i);
    inpaint(d, hw, idx, 400);
  }

  // Edge colour: in a thin rim next to the fully see-through area, the colour from just inside the
  // outline is spread outwards and used instead of the pixel's own colour, which is part old background.
  const clear = new Uint8ClampedArray(hw * hh);
  for (let i = 0; i < hw * hh; i++) clear[i] = a2[i] < 16 ? 255 : 0;
  const rim = morph(clear, hw, hh, 5, Math.max); // 255 within 5px of the see-through area
  const known = new Uint8Array(hw * hh);
  const col = new Float32Array(hw * hh * 3);
  let front = [];
  for (let i = 0; i < hw * hh; i++)
    if (a2[i] >= 250 && !rim[i]) {
      known[i] = 1;
      col[i * 3] = d[i * 4]; col[i * 3 + 1] = d[i * 4 + 1]; col[i * 3 + 2] = d[i * 4 + 2];
    } else if (a2[i] > 0 && rim[i]) front.push(i);
  for (let layer = 0; layer < 8 && front.length; layer++) {
    const done = [], rest = [];
    for (const i of front) {
      const x = i % hw, y = (i / hw) | 0;
      let r = 0, g = 0, b = 0, n = 0;
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const X = x + dx, Y = y + dy;
          if (X < 0 || Y < 0 || X >= hw || Y >= hh) continue;
          const j = Y * hw + X;
          if (known[j]) (r += col[j * 3]), (g += col[j * 3 + 1]), (b += col[j * 3 + 2]), n++;
        }
      if (n) done.push([i, r / n, g / n, b / n]);
      else rest.push(i);
    }
    for (const [i, r, g, b] of done) {
      known[i] = 1;
      col[i * 3] = r; col[i * 3 + 1] = g; col[i * 3 + 2] = b;
    }
    front = rest;
  }
  for (let i = 0; i < hw * hh; i++) {
    const a = a2[i];
    d[i * 4 + 3] = a;
    if (!a || !rim[i] || !known[i]) continue;
    const t = a < 250 ? 1 : 0.5; // see-through edge: inside colour; solid pixels in the rim: half and half
    d[i * 4] += (col[i * 3] - d[i * 4]) * t;
    d[i * 4 + 1] += (col[i * 3 + 1] - d[i * 4 + 1]) * t;
    d[i * 4 + 2] += (col[i * 3 + 2] - d[i * 4 + 2]) * t;
  }

  // ---- 3. About: the upscaled photo with the stray hair painted over by the background around it.
  const ax = C.about.x * 2, ay = C.about.y * 2, aw = C.about.w * 2, ah = C.about.h * 2;
  const about = pixels(up, ax, ay, aw, ah);
  const ad = about.data;
  // Pixels to repaint: stray areas, where the original cut-out said "person" (hair) or the pixel is dark (thin wisps),
  // widened by 3px so no dark rim is left.
  let hole = new Uint8ClampedArray(aw * ah);
  for (let y = 0; y < ah; y++)
    for (let x = 0; x < aw; x++) {
      const ox = (ax + x) >> 1, oy = (ay + y) >> 1; // the original-size pixel under this one
      if (stray[oy * W + ox] !== 1) continue; // the curl and the ear wisps (the top wisps look natural in a photo)
      const i = (y * aw + x) * 4;
      const lum = 0.3 * ad[i] + 0.59 * ad[i + 1] + 0.11 * ad[i + 2];
      if (cutPx[(oy * W + ox) * 4 + 3] > 8 || lum < 120) hole[y * aw + x] = 255;
    }
  hole = morph(hole, aw, ah, 3, Math.max);
  // Never repaint the person: pixels the cleaned outline keeps are left alone.
  for (let y = 0; y < ah; y++)
    for (let x = 0; x < aw; x++) if (alpha[((ay + y) >> 1) * W + ((ax + x) >> 1)] > 200) hole[y * aw + x] = 0;
  // Diffusion: each hole pixel becomes the average of its neighbours, many times over, so the surrounding
  // background (soft and out of focus here) flows in smoothly.
  const idx = [];
  for (let i = 0; i < aw * ah; i++) if (hole[i]) idx.push(i);
  inpaint(ad, aw, idx, 900);

  const out = {};
  const hNames = ['abhay.webp', 'abhay-md.webp', 'abhay-sm.webp'];
  encode(hero, C.outputs.hero, C.quality.hero).forEach((u, i) => (out[hNames[i]] = u));
  const aNames = ['abhay-about.webp', 'abhay-about-sm.webp'];
  encode(about, C.outputs.about, C.quality.about).forEach((u, i) => (out[aNames[i]] = u));
  return out;
}

// ---------------------------------------------------------------------------------------------
const work = mkdtempSync(join(tmpdir(), 'akd-photos-'));
const page = join(work, 'run.html');
writeFileSync(page, '<!DOCTYPE html><meta charset="utf-8"><title>photos</title>');
const chrome = spawn(
  CHROME,
  ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${join(work, 'profile')}`, '--no-first-run', '--allow-file-access-from-files', 'about:blank'],
  { stdio: 'ignore' }
);

try {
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
    if (pending.has(m.id)) pending.get(m.id)(m), pending.delete(m.id);
  });
  const send = (method, params = {}) =>
    new Promise((res, rej) => {
      pending.set(++id, (m) => (m.error ? rej(new Error(m.error.message)) : res(m.result)));
      ws.send(JSON.stringify({ id, method, params }));
    });

  // A file:// page, so the file:// photos count as the same origin and their pixels can be read.
  await send('Page.navigate', { url: pathToFileURL(page).href });
  await sleep(500);
  const r = await send('Runtime.evaluate', {
    expression: `(${build.toString()})(${JSON.stringify(CONFIG)})`,
    awaitPromise: true,
    returnByValue: true,
    timeout: 600000,
  });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  for (const [name, url] of Object.entries(r.result.value)) {
    const file = join(root, 'public/images', name);
    writeFileSync(file, Buffer.from(url.split(',')[1], 'base64'));
    console.log(`Wrote ${file}`);
  }
  ws.close();
} finally {
  chrome.kill();
  await sleep(300);
  rmSync(work, { recursive: true, force: true });
}
