import { site } from '../../content/site.js';
import { headingParts, Words } from '../shared/Reveal.jsx';

const { contact } = site;

// "Let's talk." and one paragraph. On purpose: no time and no location on this page.
export default function ContactHero() {
  return (
    <section className="ct-hero" data-smoke>
      <div className="wrap">
        <p className="lbl" data-rv>
          {contact.label}
        </p>
        <h1 className="serif huge" tabIndex={-1} data-rv="w">
          <Words parts={headingParts(contact.heading)} />
        </h1>
        <p className="lead" data-rv style={{ '--d': '.25s' }}>
          {contact.lead}
        </p>
      </div>
    </section>
  );
}
