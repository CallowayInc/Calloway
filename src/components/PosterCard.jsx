import { useEffect, useRef } from 'react';
import { tiltHandlers } from './FX.jsx';

const tilt = tiltHandlers(6);

/* Portfolio tile (button-styled for keyboard access). */
export function PosterCard({ project, onOpen }) {
  return (
    <button
      type="button"
      className="poster-card"
      onClick={() => onOpen(project)}
      aria-label={`View details: ${project.title}`}
      {...tilt}
    >
      <span className="poster-art">
        <span className="poster-cat">{project.category}</span>
        <span style={{ display: 'block', height: '100%' }} dangerouslySetInnerHTML={{ __html: project.artHtml }} />
      </span>
      <span className="poster-meta">
        <h3>{project.title}</h3>
        <p className="sub">{project.subtitle}</p>
      </span>
    </button>
  );
}

/* Native <dialog> detail view for a portfolio piece. */
export function ProjectDialog({ project, service, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (project && !dlg.open) dlg.showModal();
    if (!project && dlg.open) dlg.close();
  }, [project]);

  if (!project) {
    return (
      <dialog ref={ref} className="project-dialog" aria-label="Project details" onClose={onClose}>
        <div className="dialog-body" />
      </dialog>
    );
  }

  return (
    <dialog
      ref={ref}
      className="project-dialog"
      aria-label={`Project details: ${project.title}`}
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) ref.current.close(); }}
    >
      <button type="button" className="dialog-close" aria-label="Close project details" onClick={() => ref.current?.close()}>×</button>
      <div className="dialog-art" dangerouslySetInnerHTML={{ __html: project.artHtml }} />
      <div className="dialog-body">
        <span className="pkg-chip">{project.category}</span>
        <h3 style={{ marginTop: 16, fontSize: '1.65rem' }}>{project.title}</h3>
        <p style={{ color: 'var(--accent-deep)', fontWeight: 600, marginBottom: 4 }}>{project.subtitle}</p>
        <p style={{ fontSize: '.8rem', fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--gray-2)' }}>
          {project.year}
        </p>
        <p style={{ color: '#33393D' }}>{project.blurb}</p>
        <p><strong>Includes:</strong> {(project.deliverables || []).join(' · ')}</p>
        <p style={{ marginTop: 20 }}>
          <a className="btn btn-dark" href={`/contact?service=${encodeURIComponent(service)}`}>
            I want something like this <span className="arr">→</span>
          </a>
        </p>
      </div>
    </dialog>
  );
}
