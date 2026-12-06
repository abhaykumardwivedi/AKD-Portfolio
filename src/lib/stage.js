// Shared facts about the page change, kept outside React so plain modules and components can both read them.
//   path     the page that is showing now (it changes in the middle of the wipe, not when the link is clicked)
//   entered  true once the page's entrance animations may play (after the loader or the wipe)
//   busy     true while a page change is running; clicks on links are ignored then

let state = { path: normalisePath(window.location.pathname), entered: false, busy: false };
const listeners = new Set();

export function normalisePath(p) {
  return p.length > 1 ? p.replace(/\/+$/, '') : p;
}

export const getStage = () => state;

export function setStage(patch) {
  // A new object each time, so React's useSyncExternalStore notices the change.
  state = { ...state, ...patch };
  listeners.forEach((fn) => fn());
}

export function subscribeStage(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

// ---- Where the visitor clicked, so the wipe can grow from that point.
let origin = null;
export const setOrigin = (o) => {
  origin = o;
};
export const takeOrigin = () => {
  const o = origin;
  origin = null;
  return o;
};

// ---- "The new page is in the DOM." The wipe waits for this before it slides away.
let mounted = null;
let waiters = [];
export function markMounted(path) {
  mounted = path;
  waiters = waiters.filter((w) => (w.path === path ? (w.resolve(), false) : true));
}
export function waitMounted(path) {
  if (mounted === path) return Promise.resolve();
  return new Promise((resolve) => waiters.push({ path, resolve }));
}

// ---- The hero photo has loaded. The loader waits for it on the Home page.
let heroDone;
export const heroLoaded = new Promise((r) => (heroDone = r));
export const markHeroLoaded = () => heroDone();

// ---- The lamp glow lives in HeroBackdrop, but the Hero moves it. This is where they meet.
export const heroLamp = { glow: null };
