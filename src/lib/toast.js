// A tiny message channel, so any component can show a toast without passing props through the tree.
const listeners = new Set();

export function toast(message) {
  listeners.forEach((fn) => fn(message));
}

export function onToast(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
