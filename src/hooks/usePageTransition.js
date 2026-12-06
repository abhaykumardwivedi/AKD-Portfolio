import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { site } from '../content/site.js';
import { reduceMotion, sleep } from '../lib/env.js';
import { setPageMeta } from '../lib/pageMeta.js';
import { preloadPage } from '../lib/pages.js';
import { relayout, toEl, toTop } from '../lib/scroll.js';
import { getStage, normalisePath, setStage, takeOrigin, waitMounted } from '../lib/stage.js';

const EASE_FIRM = 'cubic-bezier(.76,0,.24,1)';
const EASE_SOFT = 'cubic-bezier(.22,1,.36,1)';

// Runs the page wipe between pages.
//
// The idea: React Router changes the address (location) as soon as a link is clicked or Back is pressed.
// We do NOT show the new page at once. We keep rendering the old one (`shown`) while a paper circle
// covers the screen, then swap `shown` to the new location underneath it, then slide the paper away.
// Clicks and the browser's back/forward buttons all go through this one path.
export function usePageTransition(wipeRef, labelRef) {
  const location = useLocation();
  const [shown, setShown] = useState(location);
  const shownRef = useRef(location);
  const latest = useRef(location);
  latest.current = location;

  const swapTo = useCallback((loc) => {
    shownRef.current = loc;
    setShown(loc);
  }, []);

  const run = useCallback(
    async (target) => {
      setStage({ busy: true });
      const path = normalisePath(target.pathname);
      const origin = takeOrigin(); // null for keyboard, Back and Forward: then the wipe starts in the centre
      const wipe = wipeRef.current;
      const label = labelRef.current;
      const animate = !reduceMotion && wipe && typeof wipe.animate === 'function';
      let grow, fade;

      if (animate) {
        const x = origin ? origin.x : innerWidth / 2;
        const y = origin ? origin.y : innerHeight / 2;
        // The radius that reaches the farthest corner from the click point.
        const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 4;
        label.textContent = site.ui.pageNames[path] || site.ui.notFound.label;
        wipe.classList.add('show');
        grow = wipe.animate(
          [{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${R}px at ${x}px ${y}px)` }],
          { duration: 640, easing: EASE_FIRM, fill: 'forwards' }
        );
        fade = label.animate([{ opacity: 0, transform: 'translateY(46px)' }, { opacity: 1, transform: 'none' }], {
          duration: 520,
          delay: 200,
          easing: EASE_SOFT,
          fill: 'forwards',
        });
        // The next page's code downloads while the circle grows.
        await Promise.all([grow.finished.catch(() => {}), preloadPage(path).catch(() => {})]);
      } else {
        await preloadPage(path).catch(() => {});
      }

      // Swap the page under the paper. entered=false so the new page waits before revealing.
      setStage({ entered: false, path });
      swapTo(target);
      await waitMounted(path);
      afterSwap(target, path);

      if (animate) {
        await sleep(170);
        const away = wipe.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-101%)' }], {
          duration: 720,
          easing: EASE_FIRM,
          fill: 'forwards',
        });
        setTimeout(() => setStage({ entered: true }), 260);
        await away.finished.catch(() => {});
        wipe.classList.remove('show');
        grow.cancel();
        away.cancel();
        fade.cancel();
      } else {
        setStage({ entered: true });
      }
      setStage({ busy: false });
      // The visitor may have pressed Back while the wipe was running. Catch up if so.
      check();
    },
    // check is defined below and only reads refs, so it is safe to leave out here.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [wipeRef, labelRef, swapTo]
  );

  const check = useCallback(() => {
    const loc = latest.current;
    const cur = shownRef.current;
    if (normalisePath(loc.pathname) !== normalisePath(cur.pathname)) {
      run(loc);
    } else if (loc.key !== cur.key) {
      // Same page, different #section (for example Back after a jump): just scroll there.
      swapTo(loc);
      const el = loc.hash && document.getElementById(decodeURIComponent(loc.hash.slice(1)));
      if (el) toEl(el);
    }
  }, [run, swapTo]);

  useEffect(() => {
    if (!getStage().busy) check();
  }, [location, check]);

  return shown;
}

// After the new page is in place: title and canonical link, scroll position and keyboard focus.
function afterSwap(target, path) {
  setPageMeta(path);
  relayout();
  toTop(true);
  const id = target.hash && decodeURIComponent(target.hash.slice(1));
  if (id) {
    // Jump straight to the named section, before the paper slides away.
    requestAnimationFrame(() => {
      relayout();
      toEl(document.getElementById(id), true);
    });
  }
  // Move keyboard and screen-reader focus to the new page's heading, so they start at the top of it.
  const h1 = document.querySelector('main.view h1');
  if (h1) h1.focus({ preventScroll: true });
}
