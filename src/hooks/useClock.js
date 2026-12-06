import { useEffect, useState } from 'react';
import { site } from '../content/site.js';

const now = () => {
  try {
    return new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: site.person.timeZone });
  } catch {
    return '--:--';
  }
};

// The live time in Mathura, as "HH:MM". It only shows minutes, so refreshing every 20 seconds is plenty.
export function useClock() {
  const [time, setTime] = useState(now);
  useEffect(() => {
    const id = setInterval(() => setTime(now()), 20000);
    return () => clearInterval(id);
  }, []);
  return time;
}
