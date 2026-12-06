import { useEffect, useRef } from 'react';
import { finePointer, lerp } from '../../lib/env.js';
import { subscribeStage } from '../../lib/stage.js';
import { subscribe } from '../../lib/ticker.js';

// Mouse only. There is NO ring or dot around the pointer; the normal cursor always shows.
// Over an element with a data-cur word (Open, Drag, Copy…), an 84px warm disc with that word
// grows in beside the pointer and follows it with a slight lag. It disappears when the pointer leaves.
export default function CursorLabel() {
  const ref = useRef(null);

  useEffect(() => {
    if (!finePointer) return;
    const el = ref.current;
    const word = el.firstChild;
    let mx = 0, my = 0, cx = 0, cy = 0;
    let seen = false;
    let hovered = null;

    const move = (e) => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX;
      my = e.clientY;
      if (!seen) {
        seen = true;
        cx = mx;
        cy = my;
        el.classList.add('on');
      }
    };
    // One listener on the whole document ("event delegation") instead of one per labelled element.
    const over = (e) => {
      hovered = e.target.closest ? e.target.closest('[data-cur]') : null;
      if (hovered) {
        word.textContent = hovered.dataset.cur;
        el.classList.add('lab');
      } else el.classList.remove('lab');
    };
    // An accordion changes its word from Open to Close when clicked; read it again after React updates.
    const click = () =>
      setTimeout(() => {
        if (hovered && hovered.isConnected) word.textContent = hovered.dataset.cur;
      }, 0);
    const leaveWindow = () => el.classList.remove('on');
    const enterWindow = () => seen && el.classList.add('on');

    addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', over);
    document.addEventListener('click', click);
    document.documentElement.addEventListener('mouseleave', leaveWindow);
    document.documentElement.addEventListener('mouseenter', enterWindow);
    // A new page means the labelled element under the pointer is gone.
    const offStage = subscribeStage(() => el.classList.remove('lab'));
    // lerp 0.22: each frame the disc covers 22% of the gap to the pointer, which gives the soft lag.
    const offTick = subscribe(() => {
      if (!seen) return;
      cx = lerp(cx, mx, 0.22);
      cy = lerp(cy, my, 0.22);
      el.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`;
    });
    return () => {
      removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      document.removeEventListener('click', click);
      document.documentElement.removeEventListener('mouseleave', leaveWindow);
      document.documentElement.removeEventListener('mouseenter', enterWindow);
      offStage();
      offTick();
    };
  }, []);

  return (
    <div id="cur" ref={ref} aria-hidden="true">
      <span />
    </div>
  );
}
