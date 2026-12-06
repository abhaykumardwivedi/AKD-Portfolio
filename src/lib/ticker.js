// The single requestAnimationFrame loop for the whole site.
// Everything that moves every frame (smooth scrolling, cursor label, lamp, torch, smoke) subscribes here,
// so the browser runs one loop instead of six competing ones.
// Per-frame values never go into React state: re-rendering 60 times a second would be far too slow.

const subscribers = new Set();
let beforeFrame = null;
let running = false;
let last = 0;
let lastY = 0;

function frame(now) {
  // Cap the step at 50 ms so a slow frame (or a tab coming back) does not make things jump.
  const dt = Math.min(50, now - last);
  last = now;
  // Lenis must move the page first, so everyone else reads the new scroll position.
  if (beforeFrame) beforeFrame(now);
  if (!document.hidden) {
    const y = window.scrollY;
    const dy = y - lastY; // how far the page scrolled since last frame; the smoke uses it
    lastY = y;
    subscribers.forEach((fn) => fn(dt, dy, y));
  }
  requestAnimationFrame(frame);
}

function ensureRunning() {
  if (running) return;
  running = true;
  last = performance.now();
  lastY = window.scrollY;
  requestAnimationFrame(frame);
}

/** Runs fn(dt, dy, scrollY) every frame. Returns a function that stops it. */
export function subscribe(fn) {
  subscribers.add(fn);
  ensureRunning();
  return () => subscribers.delete(fn);
}

/** Lenis hooks in here so it always runs before the other subscribers. */
export function setBeforeFrame(fn) {
  beforeFrame = fn;
  ensureRunning();
}
