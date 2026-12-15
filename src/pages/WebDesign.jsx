import { useState } from 'react';
import { Reveal, SectionHead, Eyebrow } from '../components/chrome.jsx';
import { DoodleStrip } from '../components/Doodles.jsx';
import BrowserMock from '../components/BrowserMock.jsx';
import { webProjects } from '../data/webProjects.js';
import { packages } from '../data/packages.js';
import { tiltHandlers } from '../components/FX.jsx';

const pkgTilt = tiltHandlers(5);

const PALETTE_POOL = [
  ...webProjects.map((p) => p.palette),
  { bg: '#171D20', fg: '#F5F3EE', accent: '#E95B9D', soft: '#343D41' },
  { bg: '#FBE9F2', fg: '#171D20', accent: '#B8326B', soft: '#F5B4D0' },
  { bg: '#E3EBFF', fg: '#10182E', accent: '#2B4BC8', soft: '#B9CCFF' },
];

/* Live remixer: swap concepts and shuffle palettes on the big stage. */
function Remixer() {
  const [idx, setIdx] = useState(0);
  const [pal, setPal] = useState(0);
  const step = (d) => setIdx((i) => (i + d + webProjects.length) % webProjects.length);
  const shufflePalette = () => {
    setPal((p) => {
      let next = p;
      while (next === p) next = Math.floor(Math.random() * PALETTE_POOL.length);
      return next;
    });
  };
  const surprise = () => {
    setIdx((i) => {
      let next = i;
      while (next === i) next = Math.floor(Math.random() * webProjects.length);
      return next;
    });
    shufflePalette();
  };
  const project = { ...webProjects[idx], palette: PALETTE_POOL[pal % PALETTE_POOL.length] };
  return (
    <div className="remix-stage">
      <div className="remix-controls">
        <button type="button" className="filter-btn" onClick={() => step(-1)} aria-label="Previous concept">← Prev</button>
        <button type="button" className="filter-btn" onClick={() => step(1)} aria-label="Next concept">Next →</button>
        <button type="button" className="filter-btn" onClick={shufflePalette}>✳ Shuffle palette</button>
        <button type="button" className="filter-btn" onClick={surprise}>⚄ Surprise me</button>
      </div>
      <div className="remix-frame" key={`${idx}-${pal}`}>
        <BrowserMock project={project} />
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 16 }} role="group" aria-label="Choose a concept">
        {webProjects.map((p, i) => (
          <button
            key={p.id}
            type="button"
            className="filter-btn"
            aria-pressed={idx === i}
            onClick={() => setIdx(i)}
          >
            {p.brand}
          </button>
        ))}
      </div>
      <p style={{ color: '#B9BDB9', margin: '14px 2px 0', fontSize: '.92rem' }}>
        {project.title} — now wearing palette {pal % PALETTE_POOL.length + 1} of {PALETTE_POOL.length}. Every real build starts exactly like this: a direction, a mood, an argument.
      </p>
    </div>
  );
}

const SERVICES = [
  { n: 'i', title: 'Business Websites', text: 'Clear structure, services up front, enquiries one tap away — built to be edited by you.' },
  { n: 'ii', title: 'Portfolios & Personal Sites', text: 'Gallery-led layouts with fast loads and typography that lets the work speak.' },
  { n: 'iii', title: 'Landing Pages & Campaigns', text: 'Single-purpose pages for launches and offers, with a route to payment or signup.' },
  { n: 'iv', title: 'E-commerce & Booking', text: 'Shop or booking-ready structures with calm checkout copy and mobile-first flow.' },
];

const FAQS = [
  {
    q: 'How much does a website cost?',
    a: 'We prepare quotations individually after a short conversation, so there are no fixed prices here. Most engagements fall into one of the three packages below — tell us about the project and we will reply with a clear, itemised quote and timeline.',
  },
  {
    q: 'Can I update the site myself afterwards?',
    a: 'Yes. Every build includes a plain-language walkthrough, and structured pages are laid out so routine edits (text, prices, photos, dates) are straightforward without touching code.',
  },
  {
    q: 'Do you write the words?',
    a: 'We polish headlines and page copy as part of The Studio and Custom packages. You always approve the final text — we just make it read as well as it looks.',
  },
  {
    q: 'What do you need from me to start?',
    a: 'A conversation, your existing logo or brand assets if you have them, and a handful of reference sites you like. We handle the rest and show you directions early.',
  },
  {
    q: 'How long does a typical build take?',
    a: 'A Starter site is usually a couple of weeks; larger business or custom builds a little longer. You get a realistic timeline with the quote, before you commit to anything.',
  },
];

function FaqItem({ item, open, onToggle }) {
  const panelId = `faq-${item.q.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`;
  return (
    <div className={`faq-item${open ? ' open' : ''}`}>
      <button type="button" className="faq-q" aria-expanded={open} aria-controls={panelId} onClick={onToggle}>
        <span>{item.q}</span>
        <span className="plus" aria-hidden="true">+</span>
      </button>
      <div className="faq-a" id={panelId} role="region">
        <div className="faq-a-in">{item.a}</div>
      </div>
    </div>
  );
}

export default function WebDesign() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <section className="section" style={{ paddingTop: 56, overflow: 'hidden' }} aria-labelledby="web-title">
        <DoodleStrip />
        <div className="wrap" style={{ maxWidth: 840 }}>
          <Reveal>
            <Eyebrow>Web Design</Eyebrow>
            <h1 id="web-title" style={{ fontSize: 'clamp(2.2rem,7vw,3.4rem)' }}>
              Websites, <span className="serif-i" style={{ color: 'var(--orchid)' }}>precisely</span> built.
            </h1>
            <p className="lead">
              Fast, accessible, mobile-first websites with layouts your customers can
              understand at a glance — designed from a blank page, never poured into a template.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 8 }}>
              <a className="btn btn-dark" href="/contact?service=Web%20Design">Start a website <span className="arr">→</span></a>
              <a className="btn btn-ghost" href="#packages">See packages</a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="web-services-title">
        <div className="wrap">
          <SectionHead
            eyebrow="Services"
            title={<span id="web-services-title">What we can build for you</span>}
          />
          <div>
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 80} className="service-row">
                <span className="n">{s.n}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
                <a className="btn btn-ghost btn-sm" href="/contact?service=Web%20Design">Enquire <span className="arr">→</span></a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="remix-title">
        <div className="wrap">
          <SectionHead
            eyebrow="Live remixer"
            title={<span id="remix-title">Shuffle the direction</span>}
            lead="This is how a build begins — moods swapped, palettes argued over. Press the buttons and watch the concept change its clothes."
          />
          <Reveal><Remixer /></Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="web-work-title">
        <div className="wrap">
          <SectionHead
            eyebrow="Sample concepts"
            title={<span id="web-work-title">Recent directions</span>}
            lead="Original sample concepts designed in-house. Each mock-up shows the look, structure and mood of a real build — your site is designed around your business, not these."
          />
          <div className="work-grid">
            {webProjects.map((p, i) => (
              <Reveal key={p.id} delay={(i % 2) * 100} className="work-card">
                <BrowserMock project={p} />
                <div className="work-meta">
                  <span className="industry-chip">{p.industry}</span>
                  <h3>{p.title}</h3>
                  <p>{p.blurb}</p>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
                    {p.tags.map((t) => <span key={t} className="tag accent">{t}</span>)}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt" id="packages" aria-labelledby="packages-title">
        <div className="wrap">
          <SectionHead
            eyebrow="Packages"
            title={<span id="packages-title">Three ways to work with us</span>}
            lead="Quotations are prepared individually after a short conversation — no prices here, and no surprises later. Pick the shape that fits; we will tailor the scope."
          />
          <div className="package-grid">
            {packages.map((pkg, i) => (
              <Reveal key={pkg.id} delay={i * 110} className={`package${pkg.featured ? ' featured' : ''}`} {...pkgTilt}>
                <span className="pkg-chip">{pkg.chip}</span>
                <h3>{pkg.name}</h3>
                <p>{pkg.blurb}</p>
                <ul>
                  {pkg.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
                <p className="best"><strong>Best for:</strong> {pkg.bestFor}</p>
                <a
                  className={`btn ${pkg.featured ? 'btn-accent' : 'btn-dark'} btn-sm`}
                  style={{ marginTop: 18 }}
                  href={`/contact?service=${encodeURIComponent('Web Design')}`}
                >
                  Enquire about {pkg.name} <span className="arr">→</span>
                </a>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="note-strip" role="note">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="10" stroke="#B8326B" strokeWidth="2" />
                <path d="M12 11v5M12 8.2v.3" stroke="#B8326B" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
              <p style={{ margin: 0 }}>
                <strong>Why no prices?</strong> Every business is different, and a fixed price would
                force a template-shaped answer. Tell us what you are making and we reply with a
                clear quote, a timeline, and exactly what is included — before you spend anything.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="wrap" style={{ maxWidth: 840 }}>
          <SectionHead
            eyebrow="Questions"
            title={<span id="faq-title">Before you ask</span>}
          />
          <Reveal>
            <div>
              {FAQS.map((item, i) => (
                <FaqItem
                  key={item.q}
                  item={item}
                  open={openFaq === i}
                  onToggle={() => setOpenFaq(openFaq === i ? -1 : i)}
                />
              ))}
            </div>
          </Reveal>
          <Reveal style={{ textAlign: 'center', marginTop: 36 }}>
            <a className="btn btn-dark" href="/contact?service=Web%20Design">Ask the rest over coffee <span className="arr">→</span></a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
