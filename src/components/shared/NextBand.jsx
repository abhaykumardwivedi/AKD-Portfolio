import { useRef } from 'react';
import { site } from '../../content/site.js';
import { useDirectionalFill } from '../../hooks/useDirectionalFill.js';
import TransitionLink from '../frame/TransitionLink.jsx';

// The full-width "Next page" band at the end of About and Work. next = { label, name, to }.
export default function NextBand({ next }) {
  const ref = useRef(null);
  useDirectionalFill(ref);
  return (
    <TransitionLink to={next.to} className="next dir" ref={ref} data-smoke data-cur={site.cursorLabels.next}>
      <span className="fill" />
      <span className="wrap">
        <span>
          <span className="lbl">{next.label}</span>
          <br />
          <span className="n serif">{next.name}</span>
        </span>
        <span className="a serif" aria-hidden="true">
          ↗
        </span>
      </span>
    </TransitionLink>
  );
}
