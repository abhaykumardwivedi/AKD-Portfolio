import { useState } from 'react';
import { toEl } from '../../lib/scroll.js';
import ArrowLink from '../shared/ArrowLink.jsx';
import AiCards from './AiCards.jsx';
import CaseHeader from './CaseHeader.jsx';
import FeatureExplorer from './FeatureExplorer.jsx';
import StackList from './StackList.jsx';

// BrainBarter on the Work page: intro and stack, "The AI inside", then the explorer with three demos.
export default function BrainBarterCase({ project }) {
  const w = project.work;
  // The explorer's selected part lives here, because the AI cards above it can change it too.
  const [feature, setFeature] = useState(w.explorer.features[0].id);

  const openFromCard = (id) => {
    setFeature(id);
    toEl(document.getElementById('ex'));
  };

  return (
    <section className="paper case" id={project.id}>
      <div className="wrap">
        <CaseHeader project={project} />
        <div className="cintro">
          <div data-rv>
            <p className="lead">{w.lead}</p>
            <p className="lead2">{w.lead2}</p>
            <div className="acts">
              {project.links.map((l) => (
                <ArrowLink key={l.href} href={l.href} mag>
                  {l.label}
                </ArrowLink>
              ))}
            </div>
          </div>
          <StackList items={w.stack} />
        </div>
        <AiCards ai={w.ai} onPick={openFromCard} />
        <FeatureExplorer explorer={w.explorer} selected={feature} onSelect={setFeature} />
      </div>
    </section>
  );
}
