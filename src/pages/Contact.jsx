import ContactHero from '../components/contact/ContactHero.jsx';
import DirectLinks from '../components/contact/DirectLinks.jsx';
import MessageComposer from '../components/contact/MessageComposer.jsx';
import Page from '../components/shared/Page.jsx';

export default function Contact() {
  return (
    <Page path="/contact">
      <ContactHero />
      <MessageComposer />
      <DirectLinks />
    </Page>
  );
}
