import { site } from '../../content/site.js';
import Accordion, { Points } from '../shared/Accordion.jsx';

const { experience } = site.about;

// "Outside the code": roles copied from LinkedIn, as accordion rows on a dark section.
export default function Experience() {
  const rows = experience.roles.map((r, i) => ({
    id: `xb-${i}`,
    head: (
      <>
        <span className="t serif">{r.title}</span>
        <span className="meta">
          <b>{r.org}</b>
          <span>{r.when}</span>
        </span>
      </>
    ),
    body: (
      <>
        <p className="sum">{r.summary}</p>
        <Points items={r.points} />
      </>
    ),
  }));

  return (
    <section className="xps" data-smoke>
      <div className="wrap">
        <div className="sh2" data-rv>
          <h2 className="serif h2">{experience.heading}</h2>
          <p>{experience.intro}</p>
        </div>
        <Accordion rows={rows} />
      </div>
    </section>
  );
}
