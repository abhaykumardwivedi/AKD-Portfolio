import { useRef } from 'react';
import { site } from '../../content/site.js';
import { usePointerVars } from '../../hooks/usePointerVars.js';

// "The AI inside": three dark cards. A soft warm glow inside each follows the pointer.
// The cards that name a feature are buttons: they open that part of the explorer and scroll to it.
export default function AiCards({ ai, onPick }) {
  return (
    <>
      <div className="aih" data-rv>
        <h3 className="serif h2">{ai.heading}</h3>
        <p>{ai.intro}</p>
      </div>
      <div className="ai" data-rv style={{ '--d': '.1s' }}>
        {ai.cards.map((c) => (
          <AiCard key={c.title} card={c} onPick={onPick} />
        ))}
      </div>
    </>
  );
}

function AiCard({ card, onPick }) {
  const ref = useRef(null);
  usePointerVars(ref);
  const inner = (
    <>
      <span>
        <span className="al">{card.label}</span>
        <span className="at serif">{card.title}</span>
        <span className="ab">{card.body}</span>
      </span>
      <span className="ac">
        <span className="tech">{card.tech}</span>
        {card.cta && (
          <span className="go">
            {card.cta} <i>↓</i>
          </span>
        )}
      </span>
    </>
  );
  if (!card.opensFeature)
    return (
      <div className="aic" ref={ref}>
        {inner}
      </div>
    );
  return (
    <button type="button" className="aic" ref={ref} data-cur={site.cursorLabels.demo} onClick={() => onPick(card.opensFeature)}>
      {inner}
    </button>
  );
}
