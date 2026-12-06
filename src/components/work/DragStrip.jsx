import { useEffect, useRef } from 'react';
import { site } from '../../content/site.js';

const next = site.work.next;

// "Next on my desk": a row of tiles that scrolls sideways. Touch screens swipe it natively;
// with a mouse it can be dragged. It is focusable, so the arrow keys scroll it too.
export default function DragStrip({ id }) {
  const stripRef = useRef(null);

  useEffect(() => {
    const strip = stripRef.current;
    let drag = null;
    const down = (e) => {
      if (e.pointerType !== 'mouse') return;
      drag = { x: e.clientX, left: strip.scrollLeft };
      strip.classList.add('drag');
    };
    const move = (e) => {
      if (drag) strip.scrollLeft = drag.left - (e.clientX - drag.x);
    };
    const up = () => {
      if (!drag) return;
      drag = null;
      strip.classList.remove('drag');
    };
    strip.addEventListener('pointerdown', down);
    addEventListener('pointermove', move);
    addEventListener('pointerup', up);
    return () => {
      strip.removeEventListener('pointerdown', down);
      removeEventListener('pointermove', move);
      removeEventListener('pointerup', up);
    };
  }, []);

  return (
    <section className="paper desk" id={id}>
      <div className="wrap" data-rv>
        <h2 className="serif h2">{next.heading}</h2>
        <p className="sub">{next.intro}</p>
      </div>
      <div
        className="strip"
        ref={stripRef}
        data-cur={site.cursorLabels.drag}
        tabIndex={0}
        role="region"
        aria-label={site.ui.work.stripLabel}
      >
        {next.items.map((t, i) => (
          <div className="tile" key={t.name}>
            <p className="o">
              <span>{String(i + 1).padStart(2, '0')}</span>
              <span>{t.status}</span>
            </p>
            <div>
              <h3 className="serif">{t.name}</h3>
              <p>{t.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
