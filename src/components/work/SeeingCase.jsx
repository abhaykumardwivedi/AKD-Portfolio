import ArrowLink from '../shared/ArrowLink.jsx';
import { headingParts, Words } from '../shared/Reveal.jsx';
import CaseHeader from './CaseHeader.jsx';
import CompareSlider from './CompareSlider.jsx';
import MethodCards from './MethodCards.jsx';

// "Seeing in the dark", the final-year research project. The experiments are not finished,
// so this section must never show numbers, charts or "improvement" claims. The honesty note says so.
export default function SeeingCase({ project }) {
  const w = project.work;
  return (
    <section className="case dk" id={project.id} data-smoke>
      <div className="wrap">
        <CaseHeader project={project} />
        <p className="q serif" data-rv="w">
          <Words parts={headingParts(w.question)} />
        </p>
        <CompareSlider />
        <MethodCards method={w.method} />
        <p className="honest" data-rv>
          <b>{w.honesty.strong}</b> {w.honesty.text}
        </p>
        <div className="acts" data-rv>
          {project.links.map((l) => (
            <ArrowLink key={l.href} href={l.href} mag>
              {l.label}
            </ArrowLink>
          ))}
        </div>
      </div>
    </section>
  );
}
