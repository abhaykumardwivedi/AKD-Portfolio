import { useEffect, useRef, useState } from 'react';
import { site } from '../../content/site.js';
import { reduceMotion } from '../../lib/env.js';
import { setPageMeta } from '../../lib/pageMeta.js';
import { relayout, toEl } from '../../lib/scroll.js';
import { getStage, heroLoaded, setStage } from '../../lib/stage.js';

// Ease in and out (slow, fast, slow), for the opening circle.
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Starts the first page's entrance, and jumps to a #section if the address named one.
function startPage() {
  setStage({ entered: true });
  const id = decodeURIComponent(window.location.hash.slice(1));
  const el = id && document.getElementById(id);
  if (el)
    requestAnimationFrame(() => {
      relayout();
      toEl(el, true);
    });
}

// Dark screen with "AKD" and a percentage. It counts up while the hero photo loads
// (at least about 850 ms, at most 3.5 s), then opens with a circular hole that grows from the centre.
export default function Loader() {
  const loaderRef = useRef(null);
  const pctRef = useRef(null);
  const [gone, setGone] = useState(reduceMotion);

  useEffect(() => {
    setPageMeta(getStage().path);
    if (reduceMotion) {
      startPage();
      return;
    }
    let ready = false;
    const done = () => {
      ready = true;
    };
    // On Home, wait for the hero photo. On other pages there is no big photo, so wait for the fonts.
    (getStage().path === '/' ? heroLoaded : document.fonts ? document.fonts.ready : Promise.resolve()).then(done);
    const cap = setTimeout(done, 3500);

    let p = 0;
    let raf;
    let opened = false;
    const t0 = performance.now();
    const step = (now) => {
      const elapsed = now - t0;
      // Creep toward 88% while waiting, then rush to 100% once ready. p chases the target smoothly.
      const target = ready ? 100 : Math.min(88, elapsed / 14);
      p += (target - p) * 0.12;
      pctRef.current.textContent = Math.round(p) + '%';
      if (p > 99.3 && elapsed > 850 && !opened) open();
      else raf = requestAnimationFrame(step);
    };
    const open = () => {
      opened = true;
      pctRef.current.textContent = '100%';
      const R = Math.hypot(innerWidth, innerHeight) * 0.75;
      const t1 = performance.now();
      // The hole is a CSS mask whose radius is the --r variable (see chrome.css). 950 ms.
      const grow = (now) => {
        const k = Math.min(1, (now - t1) / 950);
        loaderRef.current.style.setProperty('--r', (easeInOut(k) * R).toFixed(1) + 'px');
        if (k < 1) raf = requestAnimationFrame(grow);
        else setGone(true);
      };
      raf = requestAnimationFrame(grow);
      setTimeout(startPage, 260); // the page starts moving while the hole is still opening
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(cap);
    };
  }, []);

  if (gone) return null;
  return (
    <div id="loader" ref={loaderRef} aria-hidden="true">
      <b>{site.person.initials}</b>
      <span ref={pctRef}>0%</span>
    </div>
  );
}
