import { useRef } from 'react';
import { site } from '../../content/site.js';
import { useDirectionalFill } from '../../hooks/useDirectionalFill.js';
import { CopyButton } from '../shared/Button.jsx';

const { links, ui } = site;

// The email address in large serif with "Copy email", then GitHub, LinkedIn and (once added) Résumé.
export default function DirectLinks() {
  const rows = [
    { href: links.github, name: ui.linkNames.github, detail: ui.githubLabel },
    { href: links.linkedin, name: ui.linkNames.linkedin, detail: links.linkedinLabel },
    links.resume && { href: links.resume, name: ui.linkNames.resume, detail: ui.resumeLabel },
  ].filter(Boolean);

  return (
    <section className="direct" data-smoke>
      <div className="wrap">
        <p className="lbl" data-rv>
          {site.contact.direct.label}
        </p>
        <a className="mail serif" href={`mailto:${links.email}`} data-rv>
          {links.email}
        </a>
        <div className="mailrow" data-rv style={{ '--d': '.1s' }}>
          <CopyButton text={links.email} className="btn copy">
            {site.contact.direct.copy}
          </CopyButton>
        </div>
        <div className="lrows" data-rv style={{ '--d': '.15s' }}>
          {rows.map((r) => (
            <LinkRow key={r.name} {...r} />
          ))}
        </div>
      </div>
    </section>
  );
}

function LinkRow({ href, name, detail }) {
  const ref = useRef(null);
  useDirectionalFill(ref);
  return (
    <a className="lrow dir" ref={ref} href={href} target="_blank" rel="noopener" data-cur={site.cursorLabels.open}>
      <span className="fill" />
      <span className="t serif">{name}</span>
      <span className="u">{detail} ↗</span>
    </a>
  );
}
