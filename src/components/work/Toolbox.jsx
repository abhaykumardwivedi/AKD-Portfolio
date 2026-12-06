import { useState } from 'react';
import { site } from '../../content/site.js';
import { fill } from '../../lib/text.js';

const tb = site.work.toolbox;
const NBSP = ' ';

// Tools in four groups. Pointing at (or focusing, or tapping) a tool highlights it and says what it
// was used for. Pointing at a project button highlights all of that project's tools and counts them.
export default function Toolbox({ id }) {
  // null, { tool: { name, project, note } } or { project: 'bb' }
  const [pick, setPick] = useState(null);
  const project = pick && (pick.project || pick.tool.project);

  const toolEvents = (tool) => {
    const on = () => setPick({ tool });
    return { onPointerEnter: on, onFocus: on, onClick: on };
  };
  const projectEvents = (key) => {
    const on = () => setPick({ project: key });
    return { onPointerEnter: on, onFocus: on, onClick: on };
  };

  let used = NBSP;
  if (pick?.tool) used = `${pick.tool.name}: ${pick.tool.note}.`;
  else if (pick?.project) {
    const n = tb.groups.flatMap((g) => g.tools).filter((t) => t.project === pick.project).length;
    used = fill(site.ui.work.toolCount, { project: tb.projects[pick.project], n });
  }

  return (
    <section className="tools" id={id} data-smoke onPointerLeave={() => setPick(null)}>
      <div className="wrap">
        <div className="sh" data-rv>
          <h2 className="serif">{tb.heading}</h2>
          <p>{tb.intro}</p>
        </div>
        <div className="legend" data-rv>
          {Object.entries(tb.projects).map(([key, name]) => (
            <button key={key} type="button" className="btn" aria-pressed={project === key} {...projectEvents(key)}>
              {name}
            </button>
          ))}
        </div>
        <div className={pick ? 'groups pick' : 'groups'} data-rv>
          {tb.groups.map((g) => (
            <div key={g.name}>
              <h3>{g.name}</h3>
              {g.tools.map((t) => {
                const hit = pick?.tool ? pick.tool === t : pick?.project === t.project;
                return (
                  <button key={t.name} type="button" className={hit ? 'sk hit' : 'sk'} {...toolEvents(t)}>
                    {t.name}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
        <p className="used" aria-live="polite">
          {used}
        </p>
      </div>
    </section>
  );
}
