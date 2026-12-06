import { useEffect, useRef } from 'react';
import { site } from '../../content/site.js';
import { reduceMotion } from '../../lib/env.js';
import { subscribe } from '../../lib/ticker.js';
import { useStage } from '../../hooks/useStage.js';
import TransitionLink from './TransitionLink.jsx';

const LETTERS = 'abcdefghijklmnopqrstuvwxyz';

// Fixed header. White text with mix-blend-mode: difference, so it reads on both dark and paper.
export default function Header() {
  const { path, entered } = useStage();
  const headerRef = useRef(null);
  const brandRef = useRef(null);

  // Hide when scrolling down past 140px, show again when scrolling up.
  // It runs in the shared loop and reads scrollY only, so it never forces the browser to measure layout.
  useEffect(() => {
    let lastY = window.scrollY;
    return subscribe((dt, dy, y) => {
      if (Math.abs(y - lastY) > 6) {
        headerRef.current.classList.toggle('hide', y > lastY && y > 140);
        lastY = y;
      }
    });
  }, []);

  useEffect(() => {
    headerRef.current.classList.remove('hide');
  }, [path]);

  // The brand opens by itself once, 1.5 s after the Home page first appears, for 2 s.
  const brandShown = useRef(false);
  useEffect(() => {
    if (!entered || path !== '/' || brandShown.current || reduceMotion) return;
    const b = brandRef.current;
    let close;
    const open = setTimeout(() => {
      brandShown.current = true;
      b.classList.add('open');
      close = setTimeout(() => b.classList.remove('open'), 2000);
    }, 1500);
    return () => {
      clearTimeout(open);
      clearTimeout(close);
      b.classList.remove('open');
    };
  }, [entered, path]);

  // "Abhay Kumar Dwivedi" becomes A<i>bhay</i> K<i>umar</i> D<i>wivedi</i>: the hidden letters widen on hover.
  const words = site.person.name.split(' ');

  return (
    <header className="hd" ref={headerRef}>
      <TransitionLink to="/" className="brand" ref={brandRef} aria-label={site.ui.brandLabel}>
        {words.map((w) => (
          <span key={w} aria-hidden="true">
            {w[0]}
            <i>{w.slice(1)}</i>
          </span>
        ))}
      </TransitionLink>
      <nav aria-label={site.ui.mainNav}>
        {site.nav.map((item) => (
          <ScrambleLink key={item.to} to={item.to} label={item.label} current={path === item.to} />
        ))}
      </nav>
    </header>
  );
}

// A nav link whose letters scramble and settle when the mouse arrives (34 ms per step).
function ScrambleLink({ to, label, current }) {
  const linkRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const link = linkRef.current;
    const text = textRef.current;
    let id;
    const enter = (e) => {
      if (e.pointerType !== 'mouse' || reduceMotion) return;
      link.style.width = link.offsetWidth + 'px'; // keep the width steady while letters change
      let f = 0;
      clearInterval(id);
      id = setInterval(() => {
        f++;
        // Letter i settles after 2*i steps; letters not settled yet show a random letter.
        text.textContent = label
          .split('')
          .map((ch, i) => {
            if (i < f / 2) return ch;
            const r = LETTERS[(Math.random() * 26) | 0];
            return i ? r : r.toUpperCase();
          })
          .join('');
        if (f / 2 >= label.length) {
          clearInterval(id);
          text.textContent = label;
          link.style.width = '';
        }
      }, 34);
    };
    link.addEventListener('pointerenter', enter);
    return () => {
      clearInterval(id);
      link.removeEventListener('pointerenter', enter);
    };
  }, [label]);

  return (
    // aria-label keeps the real word for screen readers while the visible letters scramble.
    <TransitionLink to={to} className="ul scr" ref={linkRef} aria-label={label} aria-current={current ? 'page' : undefined}>
      <span ref={textRef}>{label}</span>
    </TransitionLink>
  );
}
