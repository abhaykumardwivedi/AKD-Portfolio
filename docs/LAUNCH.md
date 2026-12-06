# Launch: what is done and what is left

The checklist from `PID_PRD.md` section 15.3, with its state on 7 December 2026.

| Item | State |
|---|---|
| `site.links.email` is the real address | **To do.** It is still `abhay@example.com`. The build prints a warning until it changes. |
| Résumé: `public/resume.pdf` exists and `site.links.resume` is `'/resume.pdf'`, or the links are hidden | Done for now: `resume` is `null`, so every Résumé link is hidden. Add the PDF and set the path when it is ready. |
| The "Preview: … samples" line is gone from the footer | **To do.** It disappears by itself once the email above is real. |
| All four addresses load directly and after a refresh | Done locally (also with a trailing slash and with a `#section`). On Vercel, `vercel.json` does the same job. Check once more after deploying. |
| Every external link opens the right page in a new tab with `rel="noopener"` | Done. |
| Lighthouse scores meet section 6 | Done. See `docs/lighthouse/`. |
| Checked on a real phone (drag cards, sideways tiles, compare slider) | **To do.** Tested with touch emulation only. |
| Checked with the keyboard only and with "reduce motion" on | Done. |
| The share image shows when the link is pasted into WhatsApp and LinkedIn | **To do after deploying.** It needs the live address. LinkedIn's Post Inspector shows the card and refreshes its copy. |

## Steps, in order

1. **Real details.** In `src/content/site.js`, set `links.email`. If the résumé is ready, copy it to `public/resume.pdf` and set `links.resume: '/resume.pdf'`.
2. **GitHub.** Create an empty repository named `akd-portfolio`, then from this folder:
   ```bash
   git remote add origin https://github.com/<your-username>/akd-portfolio.git
   git push -u origin main
   ```
3. **Vercel.** On vercel.com choose **Add New → Project** and import the repository. Leave **Root Directory** as the repository root, choose **Framework Preset: Vite**, build command `npm run build`, output directory `dist`, then deploy. No environment variables are needed.
4. **The address.** Note the address Vercel gives (or add a custom domain under **Settings → Domains**). Put it in `site.seo.url` in `src/content/site.js`, commit and push. That one line updates the canonical link, the share tags, `sitemap.xml` and `robots.txt`.
5. **Final checks** on the live site: the four addresses and a refresh on each, the share card in WhatsApp and LinkedIn, and a real phone.

From then on, every push to `main` redeploys the site.
