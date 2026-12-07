// Gunpowder-silver smoke that follows the pointer over dark sections. Ported from the prototype.
// Why it is cheap:
//   1. The canvas is drawn at half size (S = 0.5) and stretched by CSS. Fewer pixels, and the stretch blurs it for free.
//   2. Each puff is one of three small pictures (sprites) drawn once at start-up, then stamped, not re-drawn blob by blob.
//   3. There is a hard limit on puffs (92, or 44 on weak devices). The oldest is dropped when it is reached.
//   4. When no puff is alive, the frame does nothing at all.

const S = 0.5;
// Gunpowder silver: a darker grey with a cool, steel-blue tint (#7a808b). Overlapping puffs can never be
// brighter than this colour, so even thick smoke reads as silver, not white, on the near-black page.
// The smoke never takes the colour of what is behind it.
const GREY = '122,128,139';

export function createSmoke(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const weak = (navigator.hardwareConcurrency || 4) <= 2 || (navigator.deviceMemory || 4) <= 2;
  const MAX = weak ? 44 : 92;

  const fit = () => {
    canvas.width = Math.ceil(window.innerWidth * S);
    canvas.height = Math.ceil(window.innerHeight * S);
  };
  fit();
  window.addEventListener('resize', fit);

  // A fixed seed, so the three sprites look the same on every visit.
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const sprites = [0, 1, 2].map(() => {
    const s = document.createElement('canvas');
    s.width = s.height = 128;
    const g = s.getContext('2d');
    // 11 soft round blobs overlapping, which together look like one irregular puff.
    for (let i = 0; i < 11; i++) {
      const px = 64 + (rnd() - 0.5) * 54;
      const py = 64 + (rnd() - 0.5) * 40;
      const r = 15 + rnd() * 22;
      const gr = g.createRadialGradient(px, py, 0, px, py, r);
      gr.addColorStop(0, `rgba(${GREY},.15)`);
      gr.addColorStop(1, `rgba(${GREY},0)`);
      g.fillStyle = gr;
      g.fillRect(0, 0, 128, 128);
    }
    return s;
  });

  const puffs = [];
  let dirty = false;
  let n = 0;

  /** Adds one puff at (px, py) moving at (vx, vy). o can change radius r, growth g, life m (ms) and alpha a. */
  function emit(px, py, vx, vy, o = {}) {
    if (puffs.length >= MAX) puffs.shift();
    puffs.push({
      x: px + (Math.random() - 0.5) * 16,
      y: py + (Math.random() - 0.5) * 16,
      vx: vx + (Math.random() - 0.5) * 0.5,
      vy: vy - 0.3 - Math.random() * 0.45, // smoke rises
      r: (o.r || 46) + Math.random() * 30,
      g: (o.g || 0.8) + Math.random() * 0.6,
      t: 0,
      m: (o.m || 1900) + Math.random() * 1500,
      a: o.a || 0.46,
      ro: Math.random() * 6.28,
      vr: (Math.random() - 0.5) * 0.012,
      s: sprites[n++ % 3],
    });
  }

  /** dt = milliseconds since last frame, dy = how far the page scrolled (puffs move up with the page). */
  function frame(dt, dy) {
    if (!puffs.length) {
      if (dirty) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        dirty = false;
      }
      return;
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    dirty = true;
    const k = dt / 16.7; // 1 at 60 frames a second, so speed is the same on 120 Hz screens
    for (let i = puffs.length - 1; i >= 0; i--) {
      const p = puffs[i];
      p.t += dt;
      const u = p.t / p.m; // 0 at birth, 1 at death
      if (u >= 1) {
        puffs.splice(i, 1);
        continue;
      }
      p.x += p.vx * k;
      p.y += p.vy * k - dy;
      p.vx *= 0.985;
      p.vy *= 0.993;
      p.r += p.g * k;
      p.ro += p.vr * k;
      // sin(pi * u^0.6): rises fast, fades slowly.
      ctx.globalAlpha = p.a * Math.sin(Math.PI * Math.pow(u, 0.6));
      ctx.setTransform(S, 0, 0, S, p.x * S, p.y * S);
      ctx.rotate(p.ro);
      ctx.scale(1.45, 0.8); // wide and flat, so a puff reads as a wisp
      ctx.drawImage(p.s, -p.r, -p.r, p.r * 2, p.r * 2);
    }
    ctx.globalAlpha = 1;
  }

  const destroy = () => window.removeEventListener('resize', fit);
  return { emit, frame, destroy };
}

// The one smoke system. The Hero calls smoke.emit() for its slow background puffs;
// until the canvas is ready (or with reduced motion) emit does nothing.
export const smoke = { emit() {} };
