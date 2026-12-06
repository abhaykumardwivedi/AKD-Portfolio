import { useEffect, useRef } from 'react';
import { clamp } from '../../lib/env.js';
import { subscribe } from '../../lib/ticker.js';

// The 2px warm line at the very top, scaled by how far down the page the visitor is.
export default function ScrollProgress() {
  const ref = useRef(null);
  useEffect(() => {
    // The page height is measured only when it changes, not on every frame.
    let max = 1;
    const measure = () => {
      max = document.documentElement.scrollHeight - window.innerHeight;
    };
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener('resize', measure);
    measure();
    let last = -1;
    const off = subscribe((dt, dy, y) => {
      const p = max > 0 ? clamp(y / max, 0, 1) : 0;
      if (p !== last) {
        last = p;
        ref.current.style.setProperty('--p', p);
      }
    });
    return () => {
      off();
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);
  return <div id="prog" ref={ref} aria-hidden="true" />;
}
