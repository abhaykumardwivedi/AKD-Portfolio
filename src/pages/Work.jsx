import NextBand from '../components/shared/NextBand.jsx';
import Page from '../components/shared/Page.jsx';
import BrainBarterCase from '../components/work/BrainBarterCase.jsx';
import DragStrip from '../components/work/DragStrip.jsx';
import PlaceMateCase from '../components/work/PlaceMateCase.jsx';
import SeeingCase from '../components/work/SeeingCase.jsx';
import Toolbox from '../components/work/Toolbox.jsx';
import WorkHero, { SECTION_IDS } from '../components/work/WorkHero.jsx';
import { site } from '../content/site.js';

const byId = (id) => site.projects.find((p) => p.id === id);

export default function Work() {
  return (
    <Page path="/work">
      <WorkHero />
      <BrainBarterCase project={byId('brainbarter')} />
      <SeeingCase project={byId('seeing-in-the-dark')} />
      <PlaceMateCase project={byId('placemate')} />
      <DragStrip id={SECTION_IDS[3]} />
      <Toolbox id={SECTION_IDS[4]} />
      <NextBand next={site.contact.next} />
    </Page>
  );
}
