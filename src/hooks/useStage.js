import { useSyncExternalStore } from 'react';
import { getStage, subscribeStage } from '../lib/stage.js';

// Lets a component re-render when the page changes or its entrance starts.
// These values change a few times per visit, never per frame, so React state is fine here.
export function useStage() {
  return useSyncExternalStore(subscribeStage, getStage);
}
