import { useState } from 'react';
import { site } from '../../content/site.js';
import ArrowLink from '../shared/ArrowLink.jsx';
import { Words } from '../shared/Reveal.jsx';
import Facts from './Facts.jsx';

const { statement, side, sideLink } = site.home;

// One sentence with three underlined phrases. Pointing at, focusing or tapping a phrase
// explains where it comes from, in the line below (read out by screen readers too).
export default function Statement() {
  const [active, setActive] = useState(null);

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
            <h2 className="state serif" data-rv="w">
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
