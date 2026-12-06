import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { site } from './src/content/site.js';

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

export default defineConfig({
  plugins: [react(), sampleContentWarning()],
});
