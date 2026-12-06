import { useEffect, useRef, useState } from 'react';
import { site } from '../../content/site.js';
import { reduceMotion } from '../../lib/env.js';

const { deck } = site.about;
const ROTATIONS = [0, 2.2, -1.8, 1.2]; // degrees for the top four cards

// A stack of fact cards. Drag the top card sideways (more than 90px) or use the arrows to send it
// to the back. Card positions are set straight on the elements, not through React state, because a
// drag changes them on every pointer move.
export default function FactDeck() {
  const deckRef = useRef(null);
  const cardsRef = useRef([]);
  const order = useRef(deck.cards.map((_, i) => i)); // order.current[0] is the top card
  const flying = useRef(false);
  const [top, setTop] = useState(0);

  // Places every card from its position in the stack: each one 15px lower and right, slightly turned.
  const lay = () => {
    order.current.forEach((ci, pos) => {
      const c = cardsRef.current[ci];
      const q = Math.min(pos, 3);
      c.style.zIndex = 20 - pos;
      c.style.opacity = pos > 3 ? 0 : 1;
      c.style.transform = `translate(${q * 15}px,${q * 14}px) rotate(${ROTATIONS[q]}deg) scale(${1 - q * 0.035})`;
      c.setAttribute('aria-hidden', pos ? 'true' : 'false'); // only the top card is read out
    });
    setTop(order.current[0]);
  };

  const next = (dir) => {
    if (flying.current) return;
    flying.current = true;
    const c = cardsRef.current[order.current[0]];
    c.style.transform = `translate(${dir * 125}%,-6%) rotate(${dir * 15}deg)`;
    c.style.opacity = 0;
    setTimeout(
      () => {
        order.current.push(order.current.shift());
        lay();
        flying.current = false;
      },
      reduceMotion ? 0 : 270
    );
  };

  const prev = () => {
    if (flying.current) return;
    order.current.unshift(order.current.pop());
    // Put the returning card off to the left without animation, then let lay() fly it back in.
    const c = cardsRef.current[order.current[0]];
    c.classList.add('drag');
    c.style.transform = 'translate(-125%,-6%) rotate(-15deg)';
    c.style.opacity = 0;
    c.style.zIndex = 30;
    void c.offsetWidth; // forces the browser to apply that position before the transition comes back
    c.classList.remove('drag');
    lay();
  };

  useEffect(() => {
    lay();
    const deckEl = deckRef.current;
    let drag = null;
    const down = (e) => {
      const c = cardsRef.current[order.current[0]];
      if (flying.current || !c.contains(e.target)) return;
      drag = { c, x: e.clientX, y: e.clientY, dx: 0, on: false, id: e.pointerId };
    };
    const move = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      drag.dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      if (!drag.on) {
        if (Math.abs(drag.dx) < 8) return;
        // Mostly vertical: the visitor is scrolling the page, not dragging the card.
        if (Math.abs(dy) > Math.abs(drag.dx) * 1.2) {
          drag = null;
          return;
        }
        drag.on = true;
        drag.c.classList.add('drag');
        try {
          drag.c.setPointerCapture(drag.id);
        } catch {
          /* not supported: the window listeners still work */
        }
      }
      drag.c.style.transform = `translate(${drag.dx}px,${dy * 0.3}px) rotate(${drag.dx / 22}deg)`;
    };
    const up = () => {
      if (!drag) return;
      const d = drag;
      drag = null;
      if (!d.on) return;
      d.c.classList.remove('drag');
      if (Math.abs(d.dx) > 90) next(Math.sign(d.dx));
      else lay();
    };
    deckEl.addEventListener('pointerdown', down);
    addEventListener('pointermove', move);
    addEventListener('pointerup', up);
    addEventListener('pointercancel', up);
    return () => {
      deckEl.removeEventListener('pointerdown', down);
      removeEventListener('pointermove', move);
      removeEventListener('pointerup', up);
      removeEventListener('pointercancel', up);
    };
    // lay and next only touch refs, so the listeners are set up once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const total = deck.cards.length;
  return (
    <section className="paper fsec">
      <div className="wrap fgrid">
        <div data-rv>
          <h2 className="serif h2">{deck.heading}</h2>
          <p className="sub">{deck.hint}</p>
          <div className="deck-ctl">
            <button type="button" className="rb" aria-label={site.ui.about.prevCard} onClick={prev}>
              ←
            </button>
            <span aria-live="polite">
              {top + 1} / {total}
            </span>
            <button type="button" className="rb" aria-label={site.ui.about.nextCard} onClick={() => next(1)}>
              →
            </button>
          </div>
        </div>
        <div className="deck" ref={deckRef} data-rv style={{ '--d': '.15s' }} data-cur={site.cursorLabels.drag}>
          {deck.cards.map((f, i) => (
            <div key={f.label} className={`card c${i % 3}`} ref={(el) => (cardsRef.current[i] = el)}>
              <p className="k">
                <span>{f.label}</span>
                <span>
                  {i + 1} / {total}
                </span>
              </p>
              <div>
                <p className="v serif">{f.value}</p>
                <p className="d">{f.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
