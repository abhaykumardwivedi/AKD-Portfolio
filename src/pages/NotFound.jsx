import { site } from '../content/site.js';
import ArrowLink from '../components/shared/ArrowLink.jsx';
import Page from '../components/shared/Page.jsx';
import { useStage } from '../hooks/useStage.js';

const { notFound } = site.ui;

// Any address that is not one of the four pages. Same header and footer as everywhere else.
export default function NotFound() {
  const { path } = useStage();
  return (
    <Page path={path}>
      <section className="ct-hero" data-smoke>
        <div className="wrap">
          <p className="lbl" data-rv>
            {notFound.label}
          </p>
          <h1 className="serif huge" tabIndex={-1} data-rv>
            {notFound.heading}
          </h1>
          <p className="lead" data-rv style={{ '--d': '.25s' }}>
            <ArrowLink to="/">{notFound.link}</ArrowLink>
          </p>
        </div>
      </section>
    </Page>
  );
}
