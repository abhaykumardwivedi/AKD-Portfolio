import CaseHeader from './CaseHeader.jsx';

// PlaceMate is in development: a header and two short paragraphs, nothing to click until it is live.
export default function PlaceMateCase({ project }) {
  return (
    <section className="paper case" id={project.id}>
      <div className="wrap">
        <CaseHeader project={project} />
        <div className="pmrow">
          <p className="lead" data-rv>
            {project.work.lead}
          </p>
          <p data-rv style={{ '--d': '.15s', color: 'var(--ink2)' }}>
            {project.work.note}
          </p>
        </div>
      </div>
    </section>
  );
}
