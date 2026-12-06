import { useLayoutEffect, useRef } from 'react';
import { useReveal } from '../../hooks/useReveal.js';
import { markMounted } from '../../lib/stage.js';

// The outer box of every page. It switches on reveal-on-scroll for the page, and tells the page wipe
// "this page is in the DOM now" so the wipe knows it can scroll, focus the heading and slide away.
export default function Page({ path, children }) {
  const ref = useRef(null);
  useReveal(ref);
  // useLayoutEffect runs right after React puts the page in the DOM, before the browser paints.
  useLayoutEffect(() => {
    markMounted(path);
  }, [path]);
  return (
    <main className="view" ref={ref}>
      {children}
    </main>
  );
}
