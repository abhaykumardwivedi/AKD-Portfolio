import { site } from '../../content/site.js';

const { links, ui } = site;

// GitHub, LinkedIn and Résumé under the closing. The Résumé link only appears once
// links.resume is set in the content file.
export default function SocialLinks() {
  const items = [
    { href: links.github, label: ui.linkNames.github },
    { href: links.linkedin, label: ui.linkNames.linkedin },
    links.resume && { href: links.resume, label: ui.linkNames.resume },
  ].filter(Boolean);
  return (
    <div className="cl-links" data-rv style={{ '--d': '.4s' }}>
      {items.map((l) => (
        <a key={l.label} className="ul" href={l.href} target="_blank" rel="noopener">
          {l.label} ↗
        </a>
      ))}
    </div>
  );
}
