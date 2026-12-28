import { useSyncExternalStore } from 'react';

/* How many letters this visitor has knocked over. It is remembered from page to page, and forgotten on reload. */

let count = 0;
const listeners = new Set<() => void>();

export function addToTally(more: number) {
  count += more;
  listeners.forEach((tell) => tell());
}

const subscribe = (tell: () => void) => {
  listeners.add(tell);
  return () => void listeners.delete(tell);
};
export const useTally = () =>
  useSyncExternalStore(
    subscribe,
    () => count,
    () => 0,
  );
