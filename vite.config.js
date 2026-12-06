import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { site } from './src/content/site.js';

// The four addresses the site has. The sitemap lists them, and nothing else.
const PAGES = ['/', '/about', '/work', '/contact'];

// Warns during `npm run build` while the content file still holds sample values,
// so the site is never shared with a fake email address by accident (PID_PRD.md, section 9.5).
function sampleContentWarning() {
  return {
    name: 'sample-content-warning',
    apply: 'build',
    buildStart() {
      if (site.links.email.includes('example.com')) {
        this.warn(
          `\n\n  WARNING: site.links.email is still the sample address (${site.links.email}).\n` +
            '  Put the real address in src/content/site.js before the site is shared.\n'
        );
      }
    },
  };
}

// Text that goes inside an HTML attribute must not be able to close the attribute early.
const attr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Writes the search-engine and link-preview tags into index.html from `site.seo`,
// and emits sitemap.xml and robots.txt. Doing it here, not by hand, means the
// address and the description live in one place: the content file.
// Why at build time and not in React: link previews (WhatsApp, LinkedIn) and many
// crawlers never run JavaScript, so the tags must already be in the HTML file.
function seoFiles() {
  const base = site.seo.url.replace(/\/$/, '');
  const jobTitle = site.person.role.join(' ');
  const image = `${base}/og.jpg`;

  // JSON-LD is a small block of structured data that tells search engines "this page is about this person".
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.person.name,
    jobTitle,
    url: `${base}/`,
    image,
    affiliation: { '@type': 'CollegeOrUniversity', name: site.person.university },
    sameAs: [site.links.github, site.links.linkedin],
  };
  // `<` is escaped so text in the data can never end the <script> tag early.
  const jsonLd = JSON.stringify(person).replace(/</g, '\\u003c');

  return {
    name: 'seo-files',
    transformIndexHtml() {
      const meta = (name, content) => ({ tag: 'meta', attrs: { name, content }, injectTo: 'head' });
      const prop = (property, content) => ({ tag: 'meta', attrs: { property, content }, injectTo: 'head' });
      return [
        meta('description', site.seo.description),
        { tag: 'link', attrs: { rel: 'canonical', href: `${base}/` }, injectTo: 'head' },
        { tag: 'link', attrs: { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }, injectTo: 'head' },
        // Open Graph: read by WhatsApp, LinkedIn, Slack and most chat apps to draw the preview card.
        prop('og:type', 'website'),
        prop('og:site_name', site.seo.title),
        prop('og:title', site.seo.title),
        prop('og:description', site.seo.description),
        prop('og:url', `${base}/`),
        prop('og:image', image),
        prop('og:image:width', '1200'),
        prop('og:image:height', '630'),
        prop('og:image:alt', site.seo.shareImageAlt),
        // Twitter (X) reads its own tags; "summary_large_image" asks for the wide card.
        meta('twitter:card', 'summary_large_image'),
        meta('twitter:title', site.seo.title),
        meta('twitter:description', site.seo.description),
        meta('twitter:image', image),
        meta('twitter:image:alt', site.seo.shareImageAlt),
        { tag: 'script', attrs: { type: 'application/ld+json' }, children: jsonLd, injectTo: 'head' },
      ];
    },
    generateBundle() {
      const urls = PAGES.map((p) => `  <url><loc>${attr(base + p)}</loc></url>`).join('\n');
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      });
      // Everything may be crawled; the sitemap line tells crawlers where the page list is.
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n` });
    },
  };
}

// Tells the browser, in index.html, about files it will need soon, so it fetches them
// in parallel with the main script instead of discovering them one after another.
// - The three fonts used in the first screen's headings and text. Without this, a heading is
//   first drawn in a fallback font and re-wraps when the real one arrives, which moves the page (a layout shift).
// - The code file of the page in the address bar (About, Work or Contact are separate files).
//   File names contain a content hash that changes every build, so this must run at build time.
function preloadHints() {
  const PAGE_FILES = { '/about': 'src/pages/About.jsx', '/work': 'src/pages/Work.jsx', '/contact': 'src/pages/Contact.jsx' };
  const FONTS = [/instrument-serif-latin-400-normal-.*\.woff2$/, /instrument-serif-latin-400-italic-.*\.woff2$/, /inter-latin-400-normal-.*\.woff2$/];
  return {
    name: 'preload-hints',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, { bundle }) {
        if (!bundle) return html;
        const files = Object.values(bundle);
        const tags = FONTS.map((re) => files.find((f) => re.test(f.fileName)))
          .filter(Boolean)
          .map((f) => ({ tag: 'link', attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${f.fileName}`, crossorigin: '' }, injectTo: 'head' }));

        // For each page, its own chunk plus the shared chunks it imports (but not the main entry, already loading).
        const map = {};
        for (const [path, src] of Object.entries(PAGE_FILES)) {
          const chunk = files.find((f) => f.type === 'chunk' && f.facadeModuleId && f.facadeModuleId.replace(/\\/g, '/').endsWith(src));
          if (!chunk) continue;
          const list = new Set([chunk.fileName]);
          for (const name of chunk.imports) if (!bundle[name].isEntry) list.add(name);
          map[path] = [...list].map((n) => `/${n}`);
        }
        // A tiny inline script, because one index.html serves every address: it reads the address and adds the right hints.
        tags.push({
          tag: 'script',
          children: `(function(){var m=${JSON.stringify(map)},p=location.pathname.replace(/\\/+$/,'')||'/';(m[p]||[]).forEach(function(h){var l=document.createElement('link');l.rel='modulepreload';l.href=h;document.head.appendChild(l)})})()`,
          injectTo: 'head',
        });
        return tags;
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), sampleContentWarning(), seoFiles(), preloadHints()],
});
