import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';

// Fonts are served from our own domain (Fontsource), so there is no extra trip to Google
// and the text does not jump when the font arrives. Only the weights the design uses are loaded.
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';

// All the CSS is small (under 10 KB compressed), so it loads at once. Then a page never
// appears without its styles during a page change.
import './styles/tokens.css';
import './styles/base.css';
import './styles/chrome.css';
import './styles/home.css';
import './styles/about.css';
import './styles/work.css';
import './styles/contact.css';

import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* BrowserRouter gives the site real addresses (/about, /work) instead of #hash addresses. */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
