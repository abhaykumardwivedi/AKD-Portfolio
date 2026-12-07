import Closing from '../components/home/Closing.jsx';
import Hero from '../components/home/Hero.jsx';
import SkillsMarquee from '../components/home/SkillsMarquee.jsx';
import Statement from '../components/home/Statement.jsx';
import WorkRows from '../components/home/WorkRows.jsx';
import Page from '../components/shared/Page.jsx';

// Home is an overview only. The details live on the other pages.
export default function Home() {
  return (
    <Page path="/">
      <Hero />
      <Statement />
      <WorkRows />
      <SkillsMarquee />
      <Closing />
    </Page>
  );
}
