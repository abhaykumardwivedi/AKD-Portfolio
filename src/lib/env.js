// Facts about the visitor's device, read once at start-up (the prototype does the same).

const mq = (q) => typeof window !== 'undefined' && window.matchMedia(q).matches;

// The visitor asked the operating system for less motion: no loader, smoke, wipe or smooth scrolling.
export const reduceMotion = mq('(prefers-reduced-motion: reduce)');

// A real mouse. Touch screens get no cursor label, magnetic links or hover-only effects.
export const finePointer = mq('(hover: hover) and (pointer: fine)');

// Moves a part of the way from a to b. Called every frame, it gives a smooth "catching up" motion.
export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
