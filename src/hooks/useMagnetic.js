import { useEffect } from 'react';
import { finePointer, reduceMotion } from '../lib/env.js';

// A link that leans toward the pointer (30% of the offset across, 40% up and down) and springs back.
// Mouse only, and off with reduced motion.
export function useMagnetic(ref, enabled = true) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || !finePointer || reduceMotion) return;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      el.style.transition = 'transform .15s';
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.3}px,${(e.clientY - r.top - r.height / 2) * 0.4}px)`;
    };
    const leave = () => {
      el.style.transition = 'transform .6s cubic-bezier(.22,1,.36,1)';
      el.style.transform = '';
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [ref, enabled]);
}
