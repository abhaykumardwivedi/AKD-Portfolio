// About, Work and Contact are separate JavaScript files that load only when needed,
// so the first visit downloads just the Home page. Hovering a nav link fetches the page early.
const loaders = {
  '/about': () => import('../pages/About.jsx'),
  '/work': () => import('../pages/Work.jsx'),
  '/contact': () => import('../pages/Contact.jsx'),
};

const cache = {};

/** Starts loading a page's code (once). Returns the same promise every time, so React.lazy can share it. */
export function preloadPage(path) {
  const load = loaders[path];
  if (!load) return Promise.resolve();
  if (!cache[path]) {
    cache[path] = load().catch((err) => {
      delete cache[path]; // let a later try download it again, for example after a network blip
      throw err;
    });
  }
  return cache[path];
}
