import { renderInline } from '../shared/Inline.jsx';
import PaymentDemo from './PaymentDemo.jsx';
import PlannerDemo from './PlannerDemo.jsx';
import RagStepper from './RagStepper.jsx';

const DEMOS = { rag: RagStepper, planner: PlannerDemo, payment: PaymentDemo };

// One part of BrainBarter: title, explanation, an optional demo, and the details as a numbered list.
export default function FeaturePanel({ feature: f, hidden }) {
  const Demo = f.demo && DEMOS[f.demo];
  // As in the prototype, the payment demo comes after the explanation of the checks,
  // because the demo is about trying to break those checks. The other demos come first.
  const demoLast = f.demo === 'payment';
  return (
    <div className="ex-f" id={`exf-${f.id}`} role="tabpanel" aria-labelledby={`ext-${f.id}`} hidden={hidden}>
      <h3 className="serif">{f.title}</h3>
      <p>{renderInline(f.body)}</p>
      {f.tech && <p className="tech">{f.tech}</p>}
      {Demo && !demoLast && <Demo />}
      {f.functions && (
        <dl className="fns">
          {f.functions.map((fn) => (
            <div key={fn.name}>
              <dt>
                <code>{fn.name}</code>
              </dt>
              <dd>
                <b>{fn.verb}</b> {fn.text}
              </dd>
            </div>
          ))}
        </dl>
      )}
      <ul className="how">
        {f.points.map((p) => (
          <li key={p}>{renderInline(p)}</li>
        ))}
      </ul>
      {Demo && demoLast && <Demo />}
    </div>
  );
}
