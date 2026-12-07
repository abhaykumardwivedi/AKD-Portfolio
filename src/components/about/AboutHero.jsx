import { site } from '../../content/site.js';
import { headingParts, Words } from '../shared/Reveal.jsx';
import Signature from '../shared/Signature.jsx';
import TorchPhoto from './TorchPhoto.jsx';

const { about } = site;

// "Hello, I'm Abhay." with a lead and two paragraphs on the left, and the studio photo on the right.
export default function AboutHero() {
  return (
    <section className="ab-hero" data-smoke>
      <div className="wrap ab-grid">
        <div>
          <p className="lbl" data-rv>
            {about.label}
          </p>
          <h1 className="serif huge" tabIndex={-1} data-rv="w">
            <Words parts={headingParts(about.heading)} />
          </h1>
          <p className="lead" data-rv style={{ '--d': '.25s' }}>
            {about.lead}
          </p>
          {about.body.map((text, i) => (
            <p key={i} className="body" data-rv style={{ '--d': `${0.35 + i * 0.1}s` }}>
              {text}
            </p>
          ))}
          <Signature className="sig-about" delay={0.9} />
        </div>
        <TorchPhoto />
      </div>
    </section>
  );
}
