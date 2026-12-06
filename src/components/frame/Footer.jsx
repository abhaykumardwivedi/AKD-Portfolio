import { site } from '../../content/site.js';
import { useClock } from '../../hooks/useClock.js';
import { useStage } from '../../hooks/useStage.js';
import { toTop } from '../../lib/scroll.js';
import TransitionLink from './TransitionLink.jsx';

const { footer, ui } = site;
const LINKS = [{ to: '/', label: ui.pageNames['/'] }, ...site.nav];
// The preview note disappears by itself once the real email address is in the content file.
const isSample = site.links.email.includes('example.com');

export default function Footer() {
  const time = useClock();
  const { path } = useStage();
  return (
    <footer className="ft">
      <div className="wrap">
        <span>{footer.copyright}</span>
        <span>
          {footer.place}, <span className="clock">{time}</span> {ui.timeZoneLabel}
        </span>
        <nav aria-label={ui.footerNav}>
          {LINKS.map((l) => (
            <TransitionLink key={l.to} to={l.to} className="ul" aria-current={path === l.to ? 'page' : undefined}>
              {l.label}
            </TransitionLink>
          ))}
        </nav>
        <button type="button" className="ul" style={{ color: 'var(--paper)' }} onClick={() => toTop(false)}>
          {footer.backToTop} ↑
        </button>
        {isSample && <p className="note">{ui.sampleNote}</p>}
      </div>
    </footer>
  );
}
