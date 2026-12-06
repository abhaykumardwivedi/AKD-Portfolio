import { lazy, Suspense, useEffect, useRef } from 'react';
import { Route, Routes } from 'react-router';
import CursorLabel from './components/frame/CursorLabel.jsx';
import Footer from './components/frame/Footer.jsx';
import Header from './components/frame/Header.jsx';
import HeroBackdrop from './components/frame/HeroBackdrop.jsx';
import Loader from './components/frame/Loader.jsx';
import PageWipe from './components/frame/PageWipe.jsx';
import ScrollProgress from './components/frame/ScrollProgress.jsx';
import SmokeCanvas from './components/frame/SmokeCanvas.jsx';
import Toast from './components/frame/Toast.jsx';
import { usePageTransition } from './hooks/usePageTransition.js';
import { preloadPage } from './lib/pages.js';
import { startSmoothScroll } from './lib/scroll.js';
import { normalisePath } from './lib/stage.js';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';

// Home is part of the first download, because most visits start there.
// The other pages are separate files, fetched when a link to them is hovered or clicked.
const About = lazy(() => preloadPage('/about'));
const Work = lazy(() => preloadPage('/work'));
const Contact = lazy(() => preloadPage('/contact'));

export default function App() {
  const wipeRef = useRef(null);
  const labelRef = useRef(null);
  // `shown` is the page on screen. It lags behind the address bar while the wipe covers the screen.
  const shown = usePageTransition(wipeRef, labelRef);
  const onHome = normalisePath(shown.pathname) === '/';

  useEffect(() => {
    startSmoothScroll();
  }, []);

  // The order matters: the hero backdrop is painted first, the smoke canvas over it,
  // and the pages (z-index 1) over both. The rest are fixed layers on top.
  return (
    <>
      <HeroBackdrop visible={onHome} />
      <SmokeCanvas />
      <Loader />
      <ScrollProgress />
      <CursorLabel />
      <PageWipe wipeRef={wipeRef} labelRef={labelRef} />
      <Toast />
      <Header />
      {/* The footer waits with the page: if it were drawn first, the page arriving
          a moment later would push it down the screen (a layout shift). */}
      <Suspense fallback={null}>
        <Routes location={shown}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/work" element={<Work />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </Suspense>
    </>
  );
}
