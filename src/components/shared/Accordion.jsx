import { useRef, useState } from 'react';
import { site } from '../../content/site.js';
import { useDirectionalFill } from '../../hooks/useDirectionalFill.js';
import { relayout } from '../../lib/scroll.js';

/**
 * A list of rows where only one is open at a time; the first is open at the start.
 * rows: [{ id, head, body }]. head is what shows on the row's button, body is what opens.
 */
export default function Accordion({ rows }) {
  const [open, setOpen] = useState(0);
  const toggle = (i) => {
    setOpen((cur) => (cur === i ? -1 : i));
    // The body opens over 0.7 s. After that the page is taller, so smooth scrolling must re-measure.
    setTimeout(relayout, 760);
  };
  return rows.map((r, i) => (
    <Row key={r.id} id={r.id} open={open === i} onToggle={() => toggle(i)} head={r.head}>
      {r.body}
    </Row>
  ));
}

function Row({ id, open, onToggle, head, children }) {
  const btnRef = useRef(null);
  useDirectionalFill(btnRef);
  return (
    <article className={open ? 'proj open' : 'proj'} data-rv>
      <h3>
        <button
          type="button"
          ref={btnRef}
          className="ph dir"
          aria-expanded={open}
          aria-controls={id}
          data-cur={open ? site.cursorLabels.close : site.cursorLabels.open}
          onClick={onToggle}
        >
          <span className="fill" />
          {head}
          <span className="pm" aria-hidden="true" />
        </button>
      </h3>
      {/* grid-template-rows 0fr to 1fr animates the height without measuring it (see home.css). */}
      <div className="pb" id={id}>
        <div>
          {/* inert: a closed body cannot be reached with Tab or read by a screen reader. */}
          <div className="pin" inert={!open}>
            {children}
          </div>
        </div>
      </div>
    </article>
  );
}

/** The numbered list of points inside a row. */
export function Points({ items }) {
  if (!items.length) return null;
  return (
    <ul className="pts">
      {items.map((p) => (
        <li key={p}>{p}</li>
      ))}
    </ul>
  );
}
