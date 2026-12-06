import { useEffect, useRef, useState } from 'react';
import { site } from '../../content/site.js';
import { reduceMotion } from '../../lib/env.js';
import { fill } from '../../lib/text.js';

const rag = site.demos.rag;
const LAST = rag.steps.length - 1;

// Demo 1: the five steps of RAG (retrieval-augmented generation), from upload to a cited answer.
// It advances by itself every 2.6 s while at least 30% of it is on screen, and stops when it is not.
export default function RagStepper() {
  const [step, setStep] = useState(0);
  const boxRef = useRef(null);
  const timer = useRef(null);

  const stop = () => {
    clearInterval(timer.current);
    timer.current = null;
  };
  const play = () => {
    if (timer.current || reduceMotion) return;
    timer.current = setInterval(() => setStep((s) => (s + 1) % rag.steps.length), rag.autoAdvanceMs);
  };

  useEffect(() => {
    // A hidden tab panel is never "intersecting", so the auto-play also pauses on other tabs.
    const io = new IntersectionObserver((entries) => (entries[0].isIntersecting ? play() : stop()), { threshold: 0.3 });
    io.observe(boxRef.current);
    return () => {
      io.disconnect();
      stop();
    };
  }, []);

  const choose = (i) => {
    setStep(i);
    stop(); // restart the timer so the chosen step stays up for a full 2.6 s
    play();
  };

  const current = rag.steps[step];
  return (
    // data-s tells the CSS which step is showing: the chat wakes at step 4 (index 3).
    <div className="demo" id="rag" ref={boxRef} data-s={step}>
      <p className="lbl">
        <b>{rag.label[0]}</b> {rag.label[1]}
      </p>
      <div className="track">
        {/* The warm line fills up to the selected dot. 18px is the width of one dot. */}
        <i style={{ width: `calc((100% - 18px) * ${step / LAST})` }} />
        {rag.steps.map((s, i) => (
          <button
            key={s.name}
            type="button"
            className={i <= step ? 'nd on' : 'nd'}
            aria-label={fill(site.ui.work.ragStep, { n: i + 1, name: s.name.toLowerCase() })}
            aria-current={i === step ? 'step' : undefined}
            onClick={() => choose(i)}
          >
            <b />
            {s.name}
          </button>
        ))}
      </div>
      <div className="stepbox" aria-live="polite">
        <p className="stt serif">{current.name}</p>
        <p>{current.text}</p>
      </div>
      <div className="chat" aria-hidden="true">
        <span className="q">{rag.question}</span>
        <span className="a">
          <span className="wait">{rag.waiting}</span>
          <span className="txt">
            {rag.answer}
            <span className="c">
              {rag.sources.map((s) => (
                <i key={s}>{s}</i>
              ))}
            </span>
          </span>
        </span>
      </div>
    </div>
  );
}
