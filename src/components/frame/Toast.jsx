import { useEffect, useRef } from 'react';
import { onToast } from '../../lib/toast.js';

// A small paper-coloured message at the bottom centre for 2.4 s.
// role="status" makes screen readers read it out without moving focus.
export default function Toast() {
  const ref = useRef(null);
  useEffect(() => {
    let timer;
    const off = onToast((message) => {
      const el = ref.current;
      el.textContent = message;
      el.classList.add('on');
      clearTimeout(timer);
      timer = setTimeout(() => el.classList.remove('on'), 2400);
    });
    return () => {
      off();
      clearTimeout(timer);
    };
  }, []);
  return <div id="toast" role="status" ref={ref} />;
}
