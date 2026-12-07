import { useEffect, useRef } from 'react';
import { site } from '../../content/site.js';
import { reduceMotion } from '../../lib/env.js';
import { subscribe } from '../../lib/ticker.js';
import ArrowLink from '../shared/ArrowLink.jsx';

const { skills } = site.home;
const groups = site.work.toolbox.groups;
// Row 1: frontend and backend. Row 2: data and AI. Same tools as the Toolbox on the Work page.
const ROWS = [groups.slice(0, 2), groups.slice(2)].map((gs) => gs.flatMap((g) => g.tools.map((t) => t.name)));
const SPEED = 34; // pixels per second at rest
const SLOW = 7; // pixels per second while the pointer is over the band

// Two rows of tool names drifting sideways in opposite directions. Pointing at the band slows it down
// (it eases to the new speed, it does not stop dead), and the name under the pointer turns warm and italic.
// Scrolling the page gives it a small push. Movement runs in the shared ticker and is written straight
// to the transform, never through React state.
export default function SkillsMarquee() {
  const bandRef = useRef(null);
  const trackRefs = useRef([]);

  useEffect(() => {
    if (reduceMotion) return;
    const band = bandRef.current;
    const tracks = trackRefs.current;
    let visible = false;
    let hover = false;
    let speed = SPEED;
    const x = [0, 0];
    // Width of one copy of each list, measured only when the size changes (not every frame).
    const half = [0, 0];
    const measure = () => tracks.forEach((el, i) => (half[i] = el.scrollWidth / 2));
    measure();
    const ro = new ResizeObserver(measure);
    tracks.forEach((el) => ro.observe(el));
    const io = new IntersectionObserver((e) => (visible = e[0].isIntersecting));
    io.observe(band);
    const enter = (e) => e.pointerType === 'mouse' && (hover = true);
    const leave = () => (hover = false);
    band.addEventListener('pointerenter', enter);
    band.addEventListener('pointerleave', leave);
    const off = subscribe((dt, dy) => {
      if (!visible) return;
      // Ease towards the target speed; scrolling adds a little momentum.
      speed += ((hover ? SLOW : SPEED) + Math.min(Math.abs(dy) * 6, 160) - speed) * 0.06;
      tracks.forEach((el, i) => {
        // Each track holds the list twice; after moving one list-width it jumps back, which looks seamless.
        if (!half[i]) return;
        x[i] = (x[i] + (speed * dt) / 1000) % half[i];
        const pos = i === 0 ? -x[i] : x[i] - half[i];
        el.style.transform = `translate3d(${pos.toFixed(1)}px,0,0)`;
      });
    });
    return () => {
      off();
      io.disconnect();
      ro.disconnect();
      band.removeEventListener('pointerenter', enter);
      band.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <section className="skills" data-smoke>
      <div className="wrap sk-head">
        <p className="lbl" data-rv>
          {skills.label}
        </p>
        <ArrowLink to={skills.link.to}>{skills.link.label}</ArrowLink>
      </div>
      {/* Screen readers get the plain list once; the moving copies are hidden from them. */}
      <ul className="sr">
        {ROWS.flat().map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
      <div className="sk-band" ref={bandRef} aria-hidden="true" data-rv>
        {ROWS.map((row, r) => (
          <div className="sk-row" key={r}>
            <div className="sk-track" ref={(el) => (trackRefs.current[r] = el)}>
              {[0, 1].map((copy) =>
                row.map((name) => (
                  <span className={copy ? 'sk-item serif dup' : 'sk-item serif'} key={`${copy}-${name}`}>
                    {name}
                  </span>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
