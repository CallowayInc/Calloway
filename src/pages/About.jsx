import { useState } from 'react';
import { Reveal, SectionHead, Eyebrow } from '../components/chrome.jsx';
import { DoodleStrip, DoodleScatter } from '../components/Doodles.jsx';
import { Counter, tiltHandlers } from '../components/FX.jsx';
import { graphicProjects } from '../data/graphicProjects.js';
import { webProjects } from '../data/webProjects.js';

const logoTilt = tiltHandlers(5);

const PRINCIPLES = [
  {
    n: '01',
    title: 'Sketch before software',
    text: 'Every idea starts on paper — thumbnails, rough type studies, quick compositions. Software is for finishing thoughts, not having them.',
    detail: 'In practice: three pencil directions before anyone opens a laptop. The pencil is faster, and braver, than the bezier curve. Most of our favourite layouts were decided in the first ten minutes, with a stubby pencil.',
  },
  {
    n: '02',
    title: 'Type is the design',
    text: 'Hierarchy, spacing and a well-chosen face do most of the talking. Decoration earns its place or it goes.',
    detail: 'In practice: if a page still works when you turn the colours off, the type is carrying it properly. Colour and ornament are the garnish — structure is the meal.',
  },
  {
    n: '03',
    title: 'Honest, useful files',
    text: 'Print-ready artwork with fonts outlined, bleed respected and colours specified. Websites you can actually edit without us on standby.',
    detail: 'In practice: you receive files named like a grown-up, a folder that makes sense, and a walkthrough recorded in plain language. No “final_v27_REAL.psd” emergencies at print time.',
  },
  {
    n: '04',
    title: 'Samples, not stock',
    text: 'Everything in our portfolio was designed in-house for this studio. What you see is the standard you get.',
    detail: 'In practice: every tile on this site was sketched, set and shipped by us — even the fictional ones. If it is on the wall, it passed the wall test.',
  },
];

const SERVICES = [
  {
    n: 'i',
    title: 'Web Design',
    text: 'Business sites, portfolios, landing pages and shop-ready builds — mobile-first and fast.',
    href: '/web-design',
    cta: 'See web work',
  },
  {
    n: 'ii',
    title: 'Graphic Design',
    text: 'Brand identities, posters, packaging, editorial and social campaigns with a point of view.',
    href: '/graphic-design',
    cta: 'Browse graphics',
  },
];

export default function About() {
  const [flipped, setFlipped] = useState({});
  const toggle = (n) => setFlipped((f) => ({ ...f, [n]: !f[n] }));
  return (
    <>
      <section className="section" style={{ paddingTop: 56, position: 'relative', overflow: 'hidden' }} aria-labelledby="about-title">
        <DoodleStrip />
        <DoodleScatter opacity={0.18} />
        <div className="wrap grid-2" style={{ alignItems: 'center' }}>
          <Reveal>
            <Eyebrow>About Calloway Inc.</Eyebrow>
            <h1 id="about-title" style={{ fontSize: 'clamp(2.2rem,7vw,3.4rem)' }}>
              Ideas. Designed<br />
              with <span className="serif-i" style={{ color: 'var(--orchid)' }}>Intention.</span>
            </h1>
            <p className="lead">
              Calloway is an independent creative studio for web and graphic design.
              We are small on purpose — every project gets senior hands, direct conversation
              and the same care whether it is a one-page site or a full identity.
            </p>
            <p className="muted">
              No account managers relaying your words through three inboxes. You talk to the
              people sketching, typesetting and shipping your work.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 8 }}>
              <a className="btn btn-dark" href="/contact">Start a conversation <span className="arr">→</span></a>
              <a className="btn btn-ghost" href="/graphic-design">See the work</a>
            </div>
          </Reveal>
          <Reveal delay={140}>
            <figure className="logo-stage" {...logoTilt}>
              <img src="/logo-mark.png" alt="Calloway Inc. logo — the original charcoal mark" width="320" height="356" loading="lazy" />
              <figcaption>
                The studio mark, exactly as drawn — charcoal on ivory, no box, no redraw.
                Derived transparent assets let it sit natively on any background.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="principles-title">
        <div className="wrap">
          <SectionHead
            eyebrow="How we work"
            title={<span id="principles-title">Four habits behind every piece</span>}
            lead="These are not wall-poster values. They are the checks we run before anything leaves the studio."
          />
          <Reveal>
            <p className="muted" style={{ marginBottom: 18 }}>Go on — flip a card. The backs are where the honesty lives.</p>
            <div className="flip-grid">
              {PRINCIPLES.map((p) => (
                <button
                  key={p.n}
                  type="button"
                  className={`flip-card${flipped[p.n] ? ' flipped' : ''}`}
                  aria-pressed={Boolean(flipped[p.n])}
                  aria-label={`${p.title} — ${flipped[p.n] ? 'flip back' : 'flip to read more'}`}
                  onClick={() => toggle(p.n)}
                >
                  <span className="flip-inner">
                    <span className="flip-face flip-front">
                      <span className="flip-num">{p.n}</span>
                      <span className="flip-title">{p.title}</span>
                      <span className="flip-text">{p.text}</span>
                      <span className="flip-hint">Flip it ↻</span>
                    </span>
                    <span className="flip-face flip-back">
                      <span className="flip-title">{p.title}</span>
                      <span className="flip-text">{p.detail}</span>
                      <span className="flip-hint">Flip back ↺</span>
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="about-services-title">
        <div className="wrap">
          <SectionHead
            eyebrow="What we make"
            title={<span id="about-services-title">Two crafts, one standard</span>}
          />
          <div>
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 100} className="service-row">
                <span className="n">{s.n}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
                <a className="btn btn-ghost btn-sm" href={s.href}>{s.cta} <span className="arr">→</span></a>
              </Reveal>
            ))}
          </div>
          <div className="stat-strip" style={{ marginTop: 36 }}>
            <Reveal className="stat">
              <div className="stat-num"><Counter to={2} prefix="0" /></div>
              <p>Crafts, one studio, zero hand-offs</p>
            </Reveal>
            <Reveal className="stat" delay={90}>
              <div className="stat-num"><Counter to={PRINCIPLES.length} suffix={<span className="accent">×</span>} /></div>
              <p>Working principles — flip them above to test us</p>
            </Reveal>
            <Reveal className="stat" delay={180}>
              <div className="stat-num"><Counter to={graphicProjects.length + webProjects.length} /></div>
              <p>Portfolio samples, every one designed in-house</p>
            </Reveal>
            <Reveal className="stat" delay={270}>
              <div className="stat-num"><Counter to={100} suffix={<span className="accent">%</span>} /></div>
              <p>Original — no templates, no stock, no shortcuts</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section-dark" aria-labelledby="about-cta-title" style={{ textAlign: 'center' }}>
        <div className="wrap">
          <Reveal>
            <p className="statement" style={{ color: '#fff', margin: '0 auto 26px' }}>
              Bring the idea. We’ll bring the <span className="serif-i" style={{ color: 'var(--soft)' }}>questions</span> — and then the work.
            </p>
            <a className="btn btn-accent" href="/contact"><span id="about-cta-title">Tell us about your project</span> <span className="arr">→</span></a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
