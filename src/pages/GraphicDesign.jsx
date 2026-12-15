import { useCallback, useEffect, useMemo, useState } from 'react';
import { Reveal, SectionHead, Eyebrow } from '../components/chrome.jsx';
import { DoodleStrip } from '../components/Doodles.jsx';
import { PosterCard, ProjectDialog } from '../components/PosterCard.jsx';
import { graphicProjects } from '../data/graphicProjects.js';

const CATEGORIES = ['All', ...Array.from(new Set(graphicProjects.map((p) => p.category)))];

const SERVICES = [
  { n: 'i', title: 'Brand Identity & Logos', text: 'Wordmarks, marks and the rules that keep them consistent everywhere they appear.' },
  { n: 'ii', title: 'Posters & Campaigns', text: 'Print and street formats designed to be read at speed — and remembered at leisure.' },
  { n: 'iii', title: 'Packaging & Editorial', text: 'Labels, bags, lookbooks and magazines where the physical object is part of the brand.' },
  { n: 'iv', title: 'Social Media Design', text: 'Launch grids, story stickers and campaign templates your team can reuse with confidence.' },
];

/* Auto-playing featured spotlight with manual controls. */
function Spotlight({ onOpen }) {
  const featured = useMemo(() => graphicProjects.filter((p) => p.featured), []);
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = useCallback((d) => setIdx((i) => (i + d + featured.length) % featured.length), [featured.length]);
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => go(1), 4200);
    return () => clearInterval(t);
  }, [paused, go]);
  const current = featured[idx];
  return (
    <div
      className="spotlight"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="spotlight-art" key={current.id} dangerouslySetInnerHTML={{ __html: current.artHtml }} />
      <div className="spotlight-bar">
        <button type="button" className="spot-arrow" onClick={() => go(-1)} aria-label="Previous featured piece">←</button>
        <button
          type="button"
          className="spotlight-title"
          style={{ background: 'none', border: 0, cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit', padding: 0 }}
          onClick={() => onOpen(current)}
          aria-label={`View details: ${current.title}`}
        >
          {current.title}
        </button>
        <span className="spot-dots" role="group" aria-label="Choose featured piece">
          {featured.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={`spot-dot${i === idx ? ' active' : ''}`}
              onClick={() => setIdx(i)}
              aria-pressed={i === idx}
              aria-label={`Show ${p.title}`}
            />
          ))}
        </span>
        <button type="button" className="spot-arrow" onClick={() => go(1)} aria-label="Next featured piece">→</button>
      </div>
    </div>
  );
}

export default function GraphicDesign() {
  const [category, setCategory] = useState('All');
  const [active, setActive] = useState(null);
  const [order, setOrder] = useState(null);

  const visible = useMemo(() => {
    const base = category === 'All' ? graphicProjects : graphicProjects.filter((p) => p.category === category);
    if (!order) return base;
    const rank = new Map(order.map((id, i) => [id, i]));
    return [...base].sort((a, b) => (rank.get(a.id) ?? 0) - (rank.get(b.id) ?? 0));
  }, [category, order]);

  const shuffleWall = () => {
    const ids = (category === 'All' ? graphicProjects : graphicProjects.filter((p) => p.category === category)).map((p) => p.id);
    for (let i = ids.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setOrder(ids);
  };

  return (
    <>
      <section className="section" style={{ paddingTop: 56, overflow: 'hidden' }} aria-labelledby="graphic-title">
        <DoodleStrip />
        <div className="wrap" style={{ maxWidth: 840 }}>
          <Reveal>
            <Eyebrow>Graphic Design</Eyebrow>
            <h1 id="graphic-title" style={{ fontSize: 'clamp(2.2rem,7vw,3.4rem)' }}>
              Graphics with a <span className="serif-i" style={{ color: 'var(--orchid)' }}>voice.</span>
            </h1>
            <p className="lead">
              Identities, posters, packaging and social campaigns — every sample below was
              designed in-house. Select any piece to see it up close and request something like it.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 8 }}>
              <a className="btn btn-dark" href="/contact?service=Graphic%20Design">Commission a piece <span className="arr">→</span></a>
              <a className="btn btn-ghost" href="#portfolio">Browse portfolio</a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="spotlight-title">
        <div className="wrap">
          <SectionHead
            eyebrow="Spotlight"
            title={<span id="spotlight-title">On rotation</span>}
            lead="Featured pieces, auto-playing. Hover to pause, tap a name to open it up close."
          />
          <Reveal><Spotlight onOpen={setActive} /></Reveal>
        </div>
      </section>

      <section className="section section-alt" id="portfolio" aria-labelledby="portfolio-title">
        <div className="wrap">
          <SectionHead
            eyebrow="Portfolio"
            title={<span id="portfolio-title">Selected graphic work</span>}
            lead="Filter by craft, then tap a tile for the full story — deliverables included, no mystery."
          />
          <Reveal>
            <div className="filter-bar" role="group" aria-label="Filter portfolio by category">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  className="filter-btn"
                  aria-pressed={category === c}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
              <button type="button" className="filter-btn shuffle-btn" onClick={shuffleWall}>
                ✳ Shuffle the wall
              </button>
            </div>
          </Reveal>
          <div className="poster-grid" aria-live="polite">
            {visible.map((p) => (
              <Reveal key={p.id}><PosterCard project={p} onOpen={setActive} /></Reveal>
            ))}
          </div>
          {visible.length === 0 ? (
            <p className="muted" style={{ marginTop: 20 }}>Nothing in this category yet — ask us, we love a new brief.</p>
          ) : null}
        </div>
      </section>

      <section className="section" aria-labelledby="graphic-services-title">
        <div className="wrap">
          <SectionHead
            eyebrow="Services"
            title={<span id="graphic-services-title">What we can design for you</span>}
          />
          <div>
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 80} className="service-row">
                <span className="n">{s.n}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
                <a className="btn btn-ghost btn-sm" href="/contact?service=Graphic%20Design">Enquire <span className="arr">→</span></a>
              </Reveal>
            ))}
          </div>
          <Reveal style={{ textAlign: 'center', marginTop: 40 }}>
            <p className="muted" style={{ marginBottom: 16 }}>Quotations are prepared individually after a short conversation.</p>
            <a className="btn btn-dark" href="/contact?service=Graphic%20Design">Tell us about your piece <span className="arr">→</span></a>
          </Reveal>
        </div>
      </section>

      <ProjectDialog project={active} service="Graphic Design" onClose={() => setActive(null)} />
    </>
  );
}
