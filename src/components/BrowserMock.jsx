function Motif({ kind, accent, fg }) {
  const strokeProps = { stroke: accent, fill: 'none', strokeWidth: 3, strokeLinecap: 'round' };
  if (kind === 'sun') {
    return (
      <svg width="110" height="70" viewBox="0 0 110 70" aria-hidden="true">
        <circle cx="55" cy="38" r="22" fill={accent} />
        <path d="M55 4v8M55 64v6M18 38H8M102 38h-8M28 12l6 6M82 58l6 6M82 12l-6 6M28 58l6-6" stroke={fg} fill="none" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === 'arch') {
    return (
      <svg width="120" height="66" viewBox="0 0 120 66" aria-hidden="true">
        <path d="M14 62V34a22 22 0 0 1 44 0v28" {...strokeProps} />
        <path d="M62 62V22a16 16 0 0 1 32 0v40" {...strokeProps} opacity=".55" />
        <path d="M4 62h112" stroke={fg} strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === 'wave') {
    return (
      <svg width="180" height="44" viewBox="0 0 180 44" aria-hidden="true">
        <path d="M4 26c18-20 30 14 48 0s30 14 48 0 30 14 48 0 26 10 28 4" {...strokeProps} />
        <path d="M4 38c18-14 30 10 48 0s30 10 48 0 30 10 48 0" {...strokeProps} opacity=".5" />
      </svg>
    );
  }
  if (kind === 'grid') {
    return (
      <svg width="130" height="54" viewBox="0 0 130 54" aria-hidden="true">
        <rect x="4" y="6" width="34" height="42" {...strokeProps} />
        <rect x="48" y="6" width="34" height="26" {...strokeProps} opacity=".6" />
        <rect x="48" y="40" width="34" height="8" fill={accent} />
        <rect x="92" y="6" width="34" height="42" {...strokeProps} opacity=".35" />
      </svg>
    );
  }
  if (kind === 'blob') {
    return (
      <svg width="110" height="64" viewBox="0 0 110 64" aria-hidden="true">
        <path d="M55 6c22 0 40 12 40 28S80 58 56 58 14 50 14 32 34 6 55 6Z" fill={accent} opacity=".9" />
        <circle cx="44" cy="30" r="4" fill="#fff" />
        <circle cx="66" cy="30" r="4" fill="#fff" />
      </svg>
    );
  }
  return (
    <div style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 32, lineHeight: 1 }}>
      Aa <span style={{ color: accent }}>Bb</span> Cc
    </div>
  );
}

/* A miniature website inside a browser frame — used for portfolio previews. */
export default function BrowserMock({ project }) {
  const pal = project.palette || {};
  const bg = pal.bg || '#FFFFFF';
  const fg = pal.fg || '#171D20';
  const accent = pal.accent || '#171D20';
  const soft = pal.soft || '#E4E2DA';
  const host = `${(project.brand || 'site').toLowerCase().replace(/\s+/g, '')}.sample`;
  return (
    <div>
      <div className="browser-bar" aria-hidden="true">
        <i /><i /><i />
        <span className="browser-url">{host}</span>
      </div>
      <div className="mock" style={{ background: bg, color: fg }} role="img" aria-label={`Mock-up preview of the ${project.title} website design`}>
        <div className="mock-nav">
          <span className="mock-brand">{project.brand}</span>
          <span className="mock-links">
            {(project.links || []).map((l) => <span key={l}>{l}</span>)}
          </span>
        </div>
        <h4>{project.headline}</h4>
        <p style={{ color: fg, opacity: 0.82 }}>{project.copy}</p>
        <span className="mock-cta" style={{ background: accent, color: bg, border: `2px solid ${fg}` }}>
          {project.cta} →
        </span>
        <div className="mock-motif" style={{ borderTop: `2px dashed ${soft}` }}>
          <Motif kind={project.motif} accent={accent} fg={fg} />
        </div>
      </div>
    </div>
  );
}
