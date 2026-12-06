import { useEffect } from 'react';
import { useStage } from './useStage.js';

// Reveal on scroll for one page. Every element inside rootRef marked data-rv starts 28px low and
// transparent (see base.css). Once the page's entrance has started and 8% of the element is on screen,
// it gets data-in and settles into place. It happens once per visit: leaving the page unmounts it,
// so the reveals play again next time.
export function useReveal(rootRef) {
  const { entered } = useStage();

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !entered) return;
    const els = [...root.querySelectorAll('[data-rv]:not([data-in])')];
    const show = (el) => el.setAttribute('data-in', '');
    if (!('IntersectionObserver' in window)) {
      els.forEach(show);
      return;
    }
    // IntersectionObserver lets the browser tell us when an element appears, instead of us
    // measuring positions on every scroll (which is slow).
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            show(e.target);
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.08, rootMargin: '0px 0px -5% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [entered, rootRef]);
}
