import { useEffect, useRef, useState } from 'react';
import { site } from '../../content/site.js';
import { clamp, reduceMotion } from '../../lib/env.js';
import { subscribe } from '../../lib/ticker.js';
import ArrowLink from '../shared/ArrowLink.jsx';
import { Words } from '../shared/Reveal.jsx';
import Facts from './Facts.jsx';

const { statement, side, sideLink } = site.home;

// One sentence with three underlined phrases. Pointing at, focusing or tapping a phrase
// explains where it comes from, in the line below (read out by screen readers too).
export default function Statement() {
  const [active, setActive] = useState(null);
  const headRef = useRef(null);

  // The sentence lights up word by word as it scrolls up the screen: --lit goes from 0 (its top near the
  // bottom of the screen) to 1 (its top a third of the way down). CSS turns that into each word's opacity.
  useEffect(() => {
    if (reduceMotion) return; // without it --lit stays unset, which CSS treats as fully lit
    const h = headRef.current;
    h.style.setProperty('--n', h.querySelectorAll('.w').length);
    let visible = false;
    const io = new IntersectionObserver((e) => (visible = e[0].isIntersecting));
    io.observe(h);
    let last = -1;
    const off = subscribe(() => {
      if (!visible && last >= 0) return;
      const vh = window.innerHeight;
      const lit = clamp((vh * 0.92 - h.getBoundingClientRect().top) / (vh * 0.58), 0, 1);
      if (Math.abs(lit - last) > 0.001) {
        last = lit;
        h.style.setProperty('--lit', lit.toFixed(3));
      }
    });
    return () => {
      off();
      io.disconnect();
    };
  }, []);

  const parts = statement.parts.map((p) => {
    if (typeof p === 'string') return p;
    const kw = statement.keywords[p.key];
    const on = () => setActive(p.key);
    return {
      node: (
        <button
          type="button"
          className={active === p.key ? 'kw on' : 'kw'}
          onPointerEnter={on}
          onFocus={on}
          onClick={on}
        >
          {kw.text}
        </button>
      ),
    };
  });

  const kw = active && statement.keywords[active];

  return (
    <section className="paper intro">
      <div className="wrap">
        <div className="g">
          <div>
            <h2 className="state serif" data-rv="w" ref={headRef}>
              <Words parts={parts} />
            </h2>
            <p className="kwout" aria-live="polite" data-rv style={{ '--d': '.5s' }}>
              {kw ? (
                <>
                  <b>{kw.label}:</b> {kw.note} {statement.noteSuffix}
                </>
              ) : (
                statement.hint
              )}
            </p>
          </div>
          <div className="side" data-rv style={{ '--d': '.25s' }}>
            <p>{side}</p>
            <ArrowLink to={sideLink.to} mag data-cur={site.cursorLabels.about}>
              {sideLink.label}
            </ArrowLink>
          </div>
        </div>
        <Facts />
      </div>
    </section>
  );
}
