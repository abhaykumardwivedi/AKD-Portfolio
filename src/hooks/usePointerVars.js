import { useEffect } from 'react';

// Writes the pointer's position inside the element into --mx and --my, so CSS can place a glow there
// (the AI cards on the Work page). CSS variables avoid re-rendering React on every pointer move.
export function usePointerVars(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left).toFixed(0) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top).toFixed(0) + 'px');
    };
    el.addEventListener('pointermove', move, { passive: true });
    return () => el.removeEventListener('pointermove', move);
  }, [ref]);
}
