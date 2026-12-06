import { site } from '../../content/site.js';

// Four short facts under the statement. Each one reveals 0.1 s after the one before it.
export default function Facts() {
  return (
    <div className="facts">
      {site.home.facts.map((f, i) => (
        <div key={f.label} data-rv style={{ '--d': `${i * 0.1}s` }}>
          <p className="lbl">{f.label}</p>
          <b>{f.value}</b>
        </div>
      ))}
    </div>
  );
}
