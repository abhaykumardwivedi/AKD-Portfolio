import { useEffect, useRef } from 'react';
import { site } from '../../content/site.js';
import { finePointer, lerp } from '../../lib/env.js';
import { subscribe } from '../../lib/ticker.js';

const { photo } = site.about;
// How wide the photo is drawn (see about.css): up to 420px on phones, about a third of the page on wider screens.
// The browser uses this to pick the 800px or the 1400px file.
const SIZES = '(max-width:820px) min(420px, 90vw), 34vw';

// Two copies of the same photo stacked. The lower one is grey and dim; the upper one is in colour,
// masked by a soft circle (see about.css). At rest the circle (150px) sits on the face.
// With a mouse it follows the pointer and grows. On touch screens the photo is simply in full colour.
export default function TorchPhoto() {
  const ref = useRef(null);

  useEffect(() => {
    const fig = ref.current;
    if (!finePointer) return;
    // Where the light is now (x, y as 0..1 of the photo, r in px), and where it is heading.
    let x = 0.5, y = 0.36, r = 150;
    let tx = 0.5, ty = 0.36, tr = 150;
    const move = (e) => {
      const b = fig.getBoundingClientRect();
      tx = (e.clientX - b.left) / b.width;
      ty = (e.clientY - b.top) / b.height;
      tr = Math.max(170, b.width * 0.46);
    };
    const leave = () => {
      tx = 0.5;
      ty = 0.36;
      tr = 150;
    };
    fig.addEventListener('pointermove', move, { passive: true });
    fig.addEventListener('pointerleave', leave);
    const off = subscribe(() => {
      // Close enough to the target: skip the work entirely.
      if (Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(tr - r) / 300 < 0.002) return;
      x = lerp(x, tx, 0.14);
      y = lerp(y, ty, 0.14);
      r = lerp(r, tr, 0.1);
      fig.style.setProperty('--tx', (x * 100).toFixed(2) + '%');
      fig.style.setProperty('--ty', (y * 100).toFixed(2) + '%');
      fig.style.setProperty('--tr', r.toFixed(1) + 'px');
    });
    return () => {
      off();
      fig.removeEventListener('pointermove', move);
      fig.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <figure className="torch" ref={ref} data-rv style={{ '--d': '.2s' }} data-cur={site.cursorLabels.light}>
      {/* The dim copy is decoration, so it has empty alt text; the lit copy carries the description. */}
      <img className="t-dim" src={photo.src} srcSet={photo.srcSet} sizes={SIZES} alt="" width="1400" height="1750" loading="lazy" decoding="async" />
      <img className="t-lit" src={photo.src} srcSet={photo.srcSet} sizes={SIZES} alt={photo.alt} width="1400" height="1750" loading="lazy" decoding="async" />
      <figcaption>{photo.caption}</figcaption>
    </figure>
  );
}
