import { useEffect } from 'react';

// Hover fill that enters from the side the pointer came from: from the top if the pointer entered
// through the top half, from the bottom otherwise. It also empties toward the side it leaves from.
// The element needs a child with class "fill"; the "hov" class does the rest in CSS. Mouse only.
export function useDirectionalFill(ref) {
  useEffect(() => {
    const el = ref.current;
    const fill = el && el.querySelector('.fill');
    if (!fill) return;
    const set = (e, on) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      fill.style.transformOrigin = e.clientY - r.top < r.height / 2 ? '50% 0' : '50% 100%';
      el.classList.toggle('hov', on);
    };
    const enter = (e) => set(e, true);
    const leave = (e) => set(e, false);
    el.addEventListener('pointerenter', enter);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointerenter', enter);
      el.removeEventListener('pointerleave', leave);
    };
  }, [ref]);
}
