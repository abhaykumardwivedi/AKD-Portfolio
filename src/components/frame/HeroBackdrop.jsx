import { useEffect, useRef } from 'react';
import { useStage } from '../../hooks/useStage.js';
import { heroLamp } from '../../lib/stage.js';

// The Home hero's warm background and lamp glow. It sits UNDER the smoke canvas, and the portrait sits
// above it. Back to front: warm backdrop and lamp, smoke, portrait and text. That order is why the smoke
// stays grey: it is never drawn on top of the warm colour.
export default function HeroBackdrop({ visible }) {
  const { entered } = useStage();
  const glowRef = useRef(null);

  useEffect(() => {
    heroLamp.glow = glowRef.current; // the Hero moves it toward the pointer
    return () => {
      heroLamp.glow = null;
    };
  }, []);

  return (
    <div id="heroBg" aria-hidden="true" hidden={!visible} className={visible && entered ? 'go' : undefined}>
      <div className="glow" ref={glowRef} />
    </div>
  );
}
