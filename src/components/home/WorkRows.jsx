import { site } from '../../content/site.js';
import Accordion, { Points } from '../shared/Accordion.jsx';
import ArrowLink from '../shared/ArrowLink.jsx';
import { Status } from '../shared/Button.jsx';

const { work } = site.home;

// "Selected work": one accordion row per project, built from projects[] in the content file.
export default function WorkRows() {
  const rows = site.projects.map((p) => ({
    id: `pb-${p.id}`,
    head: (
      <>
        <span className="no">{p.number}</span>
        <span className="t serif">{p.name}</span>
        <span className="meta">
          <Status status={p.status} />
          <span className="stk">{p.home.stackLine}</span>
        </span>
      </>
    ),
    body: (
      <>
        <div>
          <p className="sum">{p.home.summary}</p>
          <div className="acts">
            {/* Goes to the matching section of the Work page. */}
            <ArrowLink to={`/work#${p.id}`}>{p.home.homeLinkLabel}</ArrowLink>
            {p.links[0] && <ArrowLink href={p.links[0].href}>{p.links[0].label}</ArrowLink>}
          </div>
        </div>
        <Points items={p.home.points} />
      </>
    ),
  }));

  return (
    <section className="paper hw">
      <div className="wrap">
        <div className="sh" data-rv>
          <h2 className="serif">{work.heading}</h2>
          <p>{work.intro}</p>
        </div>
        <Accordion rows={rows} />
      </div>
    </section>
  );
}
