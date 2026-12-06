import { useNavigate } from 'react-router';
import { preloadPage } from '../../lib/pages.js';
import { toEl, toTop } from '../../lib/scroll.js';
import { getStage, normalisePath, setOrigin } from '../../lib/stage.js';

// Every internal link. It is a real <a href>, so it works with the keyboard, can be opened in a
// new tab, and still works if JavaScript is slow. On a normal click it hands over to the page wipe.
export default function TransitionLink({ to, children, onClick, ...rest }) {
  const navigate = useNavigate();
  const [pathPart, hash] = to.split('#');
  const path = normalisePath(pathPart || '/');

  const handleClick = (e) => {
    if (onClick) onClick(e);
    // Ctrl/Cmd/Shift-click means "open in a new tab or window": let the browser do that.
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const stage = getStage();
    if (stage.busy) return; // a page change is already running
    if (path === stage.path) {
      // Already on this page: glide to the section, or to the top.
      if (hash) toEl(document.getElementById(hash));
      else toTop(false);
      return;
    }
    // e.detail is 0 when the link was activated with the keyboard; the wipe then starts in the centre.
    setOrigin(e.detail === 0 ? null : { x: e.clientX, y: e.clientY });
    navigate(to);
  };

  // Start downloading the page's code as soon as the visitor shows interest in the link.
  const warm = () => {
    preloadPage(path).catch(() => {});
  };

  return (
    <a href={to} onClick={handleClick} onPointerEnter={warm} onFocus={warm} {...rest}>
      {children}
    </a>
  );
}
