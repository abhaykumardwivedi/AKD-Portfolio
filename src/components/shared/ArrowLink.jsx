import { useRef } from 'react';
import { useMagnetic } from '../../hooks/useMagnetic.js';
import TransitionLink from '../frame/TransitionLink.jsx';

/**
 * The underlined text link with a small arrow that nudges on hover (.lk).
 * to = an internal page ('/work#brainbarter'); href = an outside site (opens in a new tab).
 * mag = the link leans toward the pointer.
 */
export default function ArrowLink({ to, href, mag = false, children, ...rest }) {
  const ref = useRef(null);
  useMagnetic(ref, mag);
  const className = mag ? 'lk mag' : 'lk';
  // The magnetic links wrap their text in a span, as in the prototype.
  const inner = mag ? (
    <span>
      {children} <i>↗</i>
    </span>
  ) : (
    <>
      {children} <i>↗</i>
    </>
  );
  if (to)
    return (
      <TransitionLink to={to} className={className} ref={ref} {...rest}>
        {inner}
      </TransitionLink>
    );
  return (
    <a href={href} className={className} ref={ref} target="_blank" rel="noopener" {...rest}>
      {inner}
    </a>
  );
}
