import { SIGNATURE_PATH, SIGNATURE_VIEWBOX } from './signaturePath.js';

// Abhay's signature, used twice: under the About intro and at the end of Home.
// It "writes itself" when it scrolls into view: a mask with a soft edge slides from left to right
// (see .sig in base.css), started by the same reveal-on-scroll as everything else (data-rv → data-in).
// It is decoration (the name is already on the page), so screen readers skip it.
export default function Signature({ className = '', delay = 0 }) {
  return (
    <svg
      className={`sig ${className}`}
      viewBox={SIGNATURE_VIEWBOX}
      aria-hidden="true"
      focusable="false"
      data-rv
      style={{ '--d': `${delay}s` }}
    >
      <path fill="currentColor" d={SIGNATURE_PATH} />
    </svg>
  );
}
