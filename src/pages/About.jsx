import AboutHero from '../components/about/AboutHero.jsx';
import Experience from '../components/about/Experience.jsx';
import FactDeck from '../components/about/FactDeck.jsx';
import NextBand from '../components/shared/NextBand.jsx';
import Page from '../components/shared/Page.jsx';
import { site } from '../content/site.js';

export default function About() {
  return (
    <Page path="/about">
      <AboutHero />
      <FactDeck />
      <Experience />
      <NextBand next={site.about.next} />
    </Page>
  );
}
