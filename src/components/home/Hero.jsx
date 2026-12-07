import { useEffect, useRef } from 'react';
import { site } from '../../content/site.js';
import { useClock } from '../../hooks/useClock.js';
import { useStage } from '../../hooks/useStage.js';
import { lerp } from '../../lib/env.js';
import { smoke } from '../../lib/smoke.js';
import { getStage, heroLamp, markHeroLoaded } from '../../lib/stage.js';
import { subscribe } from '../../lib/ticker.js';
import ArrowLink from '../shared/ArrowLink.jsx';

const { person, home, ui } = site;

// The dark hero: portrait at the bottom centre, role on the left, place and time on the right,
// and the name in huge serif across the bottom. The photo itself never moves with the pointer.
export default function Hero() {
  const { entered } = useStage();
  const heroRef = useRef(null);
  const imgRef = useRef(null);
  const nameRef = useRef(null);
  const time = useClock();

  // Tell the loader when the photo has arrived (or failed, so the loader never waits forever).
  useEffect(() => {
    const img = imgRef.current;
    if (img.complete) return markHeroLoaded();
    img.addEventListener('load', markHeroLoaded);
    img.addEventListener('error', markHeroLoaded);
    return () => {
      img.removeEventListener('load', markHeroLoaded);
      img.removeEventListener('error', markHeroLoaded);
    };
  }, []);

  // The lamp, the name spotlight and the slow background puffs, all in the shared loop.
  useEffect(() => {
    const hero = heroRef.current;
    const name = nameRef.current;
    let gx = 0, gy = 0, tgx = 0, tgy = 0; // lamp offset now, and where it is heading
    let lx = 50, tlx = 50; // spotlight centre in % across the name
    let amb = 0;
    let height = hero.offsetHeight;
    const ro = new ResizeObserver(() => (height = hero.offsetHeight));
    ro.observe(hero);

    const move = (e) => {
      const r = hero.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5; // -0.5 at the left edge, 0.5 at the right
      const ny = (e.clientY - r.top) / r.height - 0.5;
      tgx = nx * r.width * 0.5; // 50% of the pointer's horizontal offset
      tgy = ny * r.height * 0.35; // 35% of its vertical offset
      tlx = (nx + 0.5) * 100;
    };
    const leave = () => {
      tgx = tgy = 0;
      tlx = 50;
    };
    hero.addEventListener('pointermove', move, { passive: true });
    hero.addEventListener('pointerleave', leave);

    const off = subscribe((dt, dy, y) => {
      if (y >= height) return; // hero scrolled away: do nothing
      gx = lerp(gx, tgx, 0.06);
      gy = lerp(gy, tgy, 0.06);
      lx = lerp(lx, tlx, 0.08);
      if (heroLamp.glow) heroLamp.glow.style.transform = `translate3d(${gx.toFixed(1)}px,${gy.toFixed(1)}px,0)`;
      name.style.setProperty('--lx', lx.toFixed(2) + '%');
      // One slow, large puff behind the portrait about every 230 ms.
      amb += dt;
      if (amb > 230 && !getStage().busy) {
        amb = 0;
        const r = hero.getBoundingClientRect();
        smoke.emit(
          r.left + r.width * (0.28 + Math.random() * 0.44),
          r.bottom - r.height * (0.06 + Math.random() * 0.34),
          (Math.random() - 0.5) * 0.8,
          -0.35,
          { r: 80, g: 1, m: 3600, a: 0.5 }
        );
      }
    });
    return () => {
      off();
      ro.disconnect();
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <section className={entered ? 'hero go' : 'hero'} id="hero" ref={heroRef} data-smoke>
      <figure className="sil">
        <img
          ref={imgRef}
          src="/images/abhay.webp"
          srcSet="/images/abhay-sm.webp 800w, /images/abhay-md.webp 1400w, /images/abhay.webp 2236w"
          sizes="(max-width:760px) 45vh, 52vh"
          alt={person.photoAlt}
          width="2236"
          height="3588"
          fetchPriority="high"
          decoding="async"
        />
      </figure>
      <div className="role">
        <p>
          {person.role[0]}
          <br />
          {person.role[1]}
        </p>
        <ArrowLink to={home.heroCta.to} mag>
          {home.heroCta.label}
        </ArrowLink>
      </div>
      <p className="where">
        {person.city}
        <small>
          <span className="clock">{time}</span> {ui.timeZoneLabel}
        </small>
      </p>
      <h1 className="name serif" tabIndex={-1}>
        <span ref={nameRef}>{person.name}</span>
      </h1>
    </section>
  );
}
