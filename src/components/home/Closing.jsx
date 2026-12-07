import { site } from '../../content/site.js';
import TransitionLink from '../frame/TransitionLink.jsx';
import { CopyButton } from '../shared/Button.jsx';
import { headingParts, Words } from '../shared/Reveal.jsx';
import Signature from '../shared/Signature.jsx';
import SocialLinks from './SocialLinks.jsx';

const { closing } = site.home;

// "Have a role in mind? Let's talk." at the end of Home.
export default function Closing() {
  return (
    <section className="closing" data-smoke>
      <div className="wrap">
        <p className="lbl" data-rv>
          {closing.label}
        </p>
        <h2 className="big serif" data-rv="w">
          <Words parts={headingParts(closing.heading)} />
        </h2>
        <p className="cl-text" data-rv style={{ '--d': '.2s' }}>
          {closing.text}
        </p>
        <div className="cl-row" data-rv style={{ '--d': '.3s' }}>
          <TransitionLink to={closing.cta.to} className="btn" data-cur={site.cursorLabels.write}>
            {closing.cta.label} <span aria-hidden="true">↗</span>
          </TransitionLink>
          <CopyButton text={site.links.email} className="btn copy">
            {site.links.email} <span aria-hidden="true">{site.ui.copySuffix}</span>
          </CopyButton>
        </div>
        <SocialLinks />
        <Signature className="sig-close" delay={0.5} />
      </div>
    </section>
  );
}
