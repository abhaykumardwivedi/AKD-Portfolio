import { useEffect, useRef, useState } from 'react';
import { site } from '../../content/site.js';
import { createNightScene } from '../../lib/nightScene.js';

const c = site.projects.find((p) => p.id === 'seeing-in-the-dark').work.compare;
const U = site.ui.work.compare;

// The night/labels compare slider. It is an ILLUSTRATION and the page says so. There are no results yet.
// An invisible full-size range input lies over the canvas, so mouse, touch and the arrow keys all work
// for free, and screen readers announce it as a slider.
export default function CompareSlider() {
  const [level, setLevel] = useState(c.defaultLevel);
  const canvasRef = useRef(null);
  const rangeRef = useRef(null);
  const handleRef = useRef(null);
  const levelRef = useRef(level);
  const redrawRef = useRef(() => {});

  useEffect(() => {
    const draw = createNightScene(canvasRef.current);
    redrawRef.current = () => {
      // When the page is leaving, React clears the refs a moment before this effect's cleanup
      // disconnects the observer; a resize notice that arrives in between must do nothing.
      if (!rangeRef.current || !handleRef.current) return;
      const x = draw(+rangeRef.current.value, levelRef.current);
      handleRef.current.style.left = x + 'px';
    };
    // Redraw whenever the canvas changes size (window resize, phone rotation).
    const ro = new ResizeObserver(() => redrawRef.current());
    ro.observe(canvasRef.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    levelRef.current = level;
    redrawRef.current();
  }, [level]);

  return (
    <div className="cmp">
      <div data-rv>
        <div className="stage" data-cur={site.cursorLabels.drag}>
          <canvas ref={canvasRef} role="img" aria-label={U.canvasLabel} />
          <span className="tag" style={{ left: 12 }}>
            {c.leftTag}
          </span>
          <span className="tag" style={{ right: 12 }}>
            {c.rightTag}
          </span>
          <div className="hdl" ref={handleRef} />
          {/* Uncontrolled: the divider redraws straight from the input, without a React re-render per move. */}
          <input
            id="nightR"
            ref={rangeRef}
            type="range"
            min="0"
            max="100"
            defaultValue="48"
            aria-label={U.rangeLabel}
            onInput={() => redrawRef.current()}
          />
        </div>
        <div className="lv" role="group" aria-label={U.levelsLabel}>
          {c.levels.map((label, i) => (
            <button key={label} type="button" className="btn" aria-pressed={i === level} onClick={() => setLevel(i)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="side2" data-rv style={{ '--d': '.15s' }}>
        {c.side.map((t) => (
          <p key={t}>{t}</p>
        ))}
        <p className="lbl">{c.disclaimer}</p>
      </div>
    </div>
  );
}
