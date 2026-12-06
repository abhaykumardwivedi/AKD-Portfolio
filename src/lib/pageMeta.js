import { site } from '../content/site.js';

// Sets the tab title and the canonical link for the page now on screen.
// index.html is one file for every address, so it ships with the Home values;
// this corrects them when another page is shown. Search engines that run
// JavaScript (Google does) then see each page's own address as its canonical one.
export function setPageMeta(path) {
  const known = path in site.seo.pageTitles;
  document.title = known ? site.seo.pageTitles[path] : site.ui.notFound.title;
  const link = document.querySelector('link[rel="canonical"]');
  // An unknown address has no page of its own, so it points at Home.
  if (link) link.href = site.seo.url.replace(/\/$/, '') + (known ? path : '/');
}
