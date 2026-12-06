import { useEffect, useRef } from 'react';
import { site } from '../../content/site.js';
import { relayout } from '../../lib/scroll.js';
import FeaturePanel from './FeaturePanel.jsx';

// "How it works, piece by piece": a tab list and one panel per part of BrainBarter.
// Proper tab semantics, so screen readers announce "tab 1 of 6, selected", and the arrow keys move between tabs.
// Every panel stays mounted (just hidden), so a demo keeps its state when the visitor switches tabs.
export default function FeatureExplorer({ explorer, selected, onSelect }) {
  const tabRefs = useRef([]);
  const features = explorer.features;

  // A new panel has a different height; smooth scrolling must re-measure the page.
  useEffect(() => {
    relayout();
  }, [selected]);

  const onKeyDown = (e, i) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const n = (i + step + features.length) % features.length;
    onSelect(features[n].id);
    tabRefs.current[n].focus();
  };

  return (
    <div className="ex" id="ex">
      <div className="ex-h" data-rv>
        <h3 className="serif h2">{explorer.heading}</h3>
        <p>{explorer.intro}</p>
      </div>
      <div className="ex-tabs" role="tablist" aria-label={site.ui.work.tabsLabel} data-rv>
        {features.map((f, i) => {
          const on = f.id === selected;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              id={`ext-${f.id}`}
              aria-selected={on}
              aria-controls={`exf-${f.id}`}
              // Only the selected tab is in the Tab order; arrows reach the others.
              tabIndex={on ? 0 : -1}
              ref={(el) => (tabRefs.current[i] = el)}
              onClick={() => onSelect(f.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              <span>{f.tab}</span>
              {f.tabNote && <small>{f.tabNote}</small>}
            </button>
          );
        })}
      </div>
      <div className="ex-panels" data-rv style={{ '--d': '.1s' }}>
        {features.map((f) => (
          <FeaturePanel key={f.id} feature={f} hidden={f.id !== selected} />
        ))}
      </div>
    </div>
  );
}
