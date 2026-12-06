import { site } from '../../content/site.js';
import { toEl } from '../../lib/scroll.js';
import { headingParts, Words } from '../shared/Reveal.jsx';

const { work, ui } = site;

// The section ids on the Work page, in the same order as the jump buttons in the content file.
export const SECTION_IDS = [...site.projects.map((p) => p.id), 'next-on-my-desk', 'toolbox'];

// The Work heading and five jump buttons. On purpose there is no description line and no project count.
export default function WorkHero() {
  return (
    <section className="wk-hero" data-smoke>
      <div className="wrap">
        <p className="lbl" data-rv>
          {work.label}
        </p>
        <h1 className="serif huge" tabIndex={-1} data-rv="w">
          <Words parts={headingParts(work.heading)} />
        </h1>
        <nav className="jump" aria-label={ui.work.jumpLabel} data-rv style={{ '--d': '.3s' }}>
          {work.jump.map((label, i) => (
            <button key={label} type="button" className="btn" onClick={() => toEl(document.getElementById(SECTION_IDS[i]))}>
              {label}
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
