import { useState } from 'react';
import { site } from '../../content/site.js';
import { reduceMotion } from '../../lib/env.js';
import { relayout } from '../../lib/scroll.js';

const U = site.ui.work.method;

// "The method": four cards and a switch between the technical and the plain-words explanation.
// The text fades out, changes, and fades back in (a short cross-fade).
export default function MethodCards({ method }) {
  const [mode, setMode] = useState('technical'); // which button is pressed
  const [shown, setShown] = useState('technical'); // which text is on screen
  const [fading, setFading] = useState(false);

  const pick = (m) => {
    if (m === mode) return;
    setMode(m);
    if (reduceMotion) {
      setShown(m);
      return;
    }
    setFading(true);
    setTimeout(() => {
      setShown(m);
      setFading(false);
      relayout(); // the new text may be longer or shorter
    }, 240);
  };

  return (
    <>
      <div className="mh" data-rv>
        <h3 className="serif h2">{method.heading}</h3>
        <div className="seg" role="group" aria-label={U.label}>
          <button type="button" aria-pressed={mode === 'technical'} onClick={() => pick('technical')}>
            {U.technical}
          </button>
          <button type="button" aria-pressed={mode === 'plain'} onClick={() => pick('plain')}>
            {U.plain}
          </button>
        </div>
      </div>
      <div className={fading ? 'mgrid sw' : 'mgrid'} data-rv>
        {method.cards.map((card) => (
          <div className="mc" key={card.title}>
            <h3>{card.title}</h3>
            <p>{card[shown]}</p>
          </div>
        ))}
      </div>
    </>
  );
}
