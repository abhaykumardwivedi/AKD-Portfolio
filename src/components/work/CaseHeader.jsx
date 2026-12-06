import { Status } from '../shared/Button.jsx';

// The header of a project section: number, big name, status and tagline.
export default function CaseHeader({ project }) {
  return (
    <header className="ch" data-rv>
      <span className="cno serif">{project.number}</span>
      <h2 className="serif ct">{project.name}</h2>
      <div className="cmeta">
        <Status status={project.status} />
        <span>{project.tagline}</span>
      </div>
    </header>
  );
}
