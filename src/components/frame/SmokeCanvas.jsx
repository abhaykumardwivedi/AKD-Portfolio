import { useEffect, useRef } from 'react';
import { clamp, reduceMotion } from '../../lib/env.js';
import { createSmoke, smoke } from '../../lib/smoke.js';
import { subscribe } from '../../lib/ticker.js';

// A fixed, full-screen canvas BEHIND the pages (z-index 0; pages are at 1). Dark sections have no
// background, so the smoke shows through them; paper sections have a solid background and hide it.
export default function SmokeCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    if (reduceMotion) return;
    const sys = createSmoke(ref.current);
    if (!sys) return;
    smoke.emit = sys.emit;

    let sx = 0, sy = 0, acc = 0;
    const overDark = (e) => e.target.closest && e.target.closest('[data-smoke]');
    // One puff for every 22px the pointer travels over a dark section.
    const move = (e) => {
      const dx = e.clientX - sx;
      const dy = e.clientY - sy;
      const d = Math.hypot(dx, dy);
      sx = e.clientX;
      sy = e.clientY;
      if (d > 140 || !overDark(e)) return; // a jump of 140px+ is a new touch, not a stroke
      acc += d;
      while (acc > 22) {
        acc -= 22;
        sys.emit(e.clientX, e.clientY, clamp(dx, -18, 18) * 0.1, clamp(dy, -18, 18) * 0.1);
      }
    };
    // A click or tap on a dark section gives a burst of 8.
    const down = (e) => {
      if (!overDark(e)) return;
      sx = e.clientX;
      sy = e.clientY;
      for (let i = 0; i < 8; i++)
        sys.emit(e.clientX, e.clientY, (Math.random() - 0.5) * 2.4, (Math.random() - 0.5) * 2.4, { r: 52, m: 2000 });
    };
    addEventListener('pointermove', move, { passive: true });
    addEventListener('pointerdown', down, { passive: true });
    const off = subscribe((dt, dy) => sys.frame(dt, dy));
    return () => {
      removeEventListener('pointermove', move);
      removeEventListener('pointerdown', down);
      off();
      sys.destroy();
      smoke.emit = () => {};
    };
  }, []);

  return <canvas id="smoke" ref={ref} aria-hidden="true" />;
}
