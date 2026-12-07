# Lighthouse reports

Lighthouse 13.7.0, phone profile (simulated mid-range phone on a slow 4G connection), run on 7 December 2026 against `npm run preview` (the built site). Open the `.html` files in a browser for the full reports.

| Page | Performance | Accessibility | Best Practices | SEO | Largest Contentful Paint | Total Blocking Time | Layout shift |
|---|---|---|---|---|---|---|---|
| `/` | 98 | 100 | 100 | 100 | 0.8 s | 140 ms | 0 |
| `/about` | 94 | 100 | 100 | 100 | 3.0 s | 40 ms | 0 |
| `/work` | 97 | 100 | 100 | 100 | 2.6 s | 50 ms | 0 |
| `/contact` | 99 | 100 | 100 | 100 | 2.2 s | 30 ms | 0 |

Targets (PID_PRD.md section 6): Performance 90 or more, the other three 95 or more. All met.

Note: on About and Work, the Largest Contentful Paint is a little above the 2.5 s budget in section 14.1. The page's text only becomes visible when the loader has opened (at least about 850 ms by design, then a 950 ms opening). The loader is part of the approved design, so it was kept.

Scores move by a few points between runs, depending on how busy the computer is.
