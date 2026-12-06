// Smooth scrolling with Lenis, plus helpers that work with or without it.
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { reduceMotion } from './env.js';
import { setBeforeFrame } from './ticker.js';

let lenis = null;

export function startSmoothScroll() {
  // The site decides where each page starts, not the browser's memory of the last visit.
  try {
    history.scrollRestoration = 'manual';
  } catch {
    /* very old browsers: harmless to ignore */
  }
  if (lenis || reduceMotion) return;
  try {
    // lerp 0.11: each frame the page moves 11% of the way to where the wheel wants it. That is the "glide".
    lenis = new Lenis({ lerp: 0.11 });
    setBeforeFrame((now) => lenis.raf(now));
  } catch {
    lenis = null; // fall back to normal scrolling
  }
}

/** Lenis caches the page height. Call this after anything changes it (accordion, tab, new page). */
export const relayout = () => {
  if (lenis) lenis.resize();
};

export function toTop(immediate) {
  if (lenis) lenis.scrollTo(0, { immediate: !!immediate, force: true });
  else window.scrollTo({ top: 0, behavior: immediate || reduceMotion ? 'auto' : 'smooth' });
}

/** Scrolls so the element sits 64px below the top edge, clear of the header. */
export function toEl(el, immediate) {
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -64, immediate: !!immediate, force: true });
  else
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 64,
      behavior: immediate || reduceMotion ? 'auto' : 'smooth',
    });
}
