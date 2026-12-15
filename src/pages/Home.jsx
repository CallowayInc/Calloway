import { useRef, useState } from 'react';
import { Reveal, SectionHead } from '../components/chrome.jsx';
import { PosterCard, ProjectDialog } from '../components/PosterCard.jsx';
import { graphicProjects } from '../data/graphicProjects.js';
import { webProjects } from '../data/webProjects.js';
import { ParticleCanvas, Counter, PalettePlayground } from '../components/FX.jsx';
import SketchPad from '../components/SketchPad.jsx';
import { MountainBackdrop, DoodleScatter, BrushDivider } from '../components/Doodles.jsx';

function Star4({ style, color = '#E95B9D', size = 22, delay = 0 }) {
  return (
    <svg className="star4" style={{ ...style, animationDelay: `${delay}s` }} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z" fill={color} />
    </svg>
  );
}

/* Ink brushstrokes + sketch lines + splatters behind the logo rings. */
function BrushLayer() {
  return (
    <svg className="brush" viewBox="0 0 600 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d="M600 -10 L360 18 C 440 90, 520 165, 600 215 Z" fill="#171D20" opacity=".92" />
      <path d="M600 96 C 510 145, 445 215, 408 308 L478 332 C 505 258, 552 192, 600 158 Z" fill="#171D20" opacity=".78" />
      <path d="M600 210 C 535 250, 492 300, 470 356 L516 372 C 540 322, 568 282, 600 256 Z" fill="#171D20" opacity=".5" />
      <path className="draw" d="M600 52 C 525 105, 465 168, 432 242" fill="none" stroke="#E95B9D" strokeWidth="7" strokeLinecap="round" opacity=".9" />
      <path className="draw" d="M585 300 C 540 330, 512 358, 498 392" fill="none" stroke="#F5B4D0" strokeWidth="5" strokeLinecap="round" opacity=".85" />
      <path d="M60 90 C 180 60, 300 70, 420 130" fill="none" stroke="#A6A49E" strokeWidth="1.5" opacity=".7" />
      <path d="M40 430 C 150 400, 260 410, 360 460" fill="none" stroke="#A6A49E" strokeWidth="1.5" opacity=".6" />
      <path d="M120 60 L120 180 M84 120 L156 120" stroke="#A6A49E" strokeWidth="1" opacity=".55" />
      <path d="M470 430 L470 520 M435 475 L505 475" stroke="#A6A49E" strokeWidth="1" opacity=".5" />
      <circle cx="520" cy="70" r="4" fill="#171D20" opacity=".75" />
      <circle cx="548" cy="105" r="2.5" fill="#171D20" opacity=".6" />
      <circle cx="492" cy="120" r="3" fill="#E95B9D" opacity=".85" />
      <circle cx="438" cy="300" r="3.5" fill="#171D20" opacity=".55" />
      <circle cx="458" cy="330" r="2" fill="#171D20" opacity=".5" />
      <circle cx="90" cy="300" r="3" fill="#171D20" opacity=".4" />
      <circle cx="115" cy="325" r="2" fill="#E95B9D" opacity=".75" />
      <circle cx="300" cy="70" r="2.5" fill="#171D20" opacity=".45" />
      <circle cx="540" cy="410" r="3" fill="#171D20" opacity=".5" />
    </svg>
  );
}

/* Mountain ridge along the foot of the hero, fading into the ivory. */
function Mountains() {
  return (
    <svg className="hero-mountains" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="mtnFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#394147" />
          <stop offset="62%" stopColor="#171D20" stopOpacity=".92" />
          <stop offset="100%" stopColor="#F5F3EE" />
        </linearGradient>
      </defs>
      <path
        d="M0 220 L0 138 L90 96 L150 128 L225 66 L285 112 L355 84 L435 126 L500 58 L570 116 L640 92 L715 132 L785 76 L855 122 L925 98 L995 138 L1065 82 L1135 126 L1205 102 L1285 140 L1355 108 L1440 130 L1440 220 Z"
        fill="#C7C2B4" opacity=".75"
      />
      <path
        d="M0 220 L0 158 L85 116 L145 146 L215 84 L275 126 L335 100 L415 146 L475 76 L545 130 L615 106 L685 150 L755 92 L825 136 L895 112 L965 156 L1035 98 L1105 142 L1175 118 L1255 156 L1325 122 L1395 146 L1440 128 L1440 220 Z"
        fill="url(#mtnFade)"
      />
      <path
        d="M215 84 L275 126 L335 100 M475 76 L545 130 M755 92 L825 136 M1035 98 L1105 142"
        fill="none" stroke="#E95B9D" strokeWidth="2.5" strokeLinecap="round" opacity=".55"
      />
      <path d="M240 118 l14 18 M500 112 l16 20 M780 126 l14 18 M1062 132 l16 20" stroke="#F5F3EE" strokeWidth="2" opacity=".35" strokeLinecap="round" />
      <ellipse className="mist" cx="330" cy="168" rx="190" ry="16" fill="#FFFFFF" opacity=".28" />
      <ellipse className="mist" cx="1020" cy="176" rx="230" ry="18" fill="#FFFFFF" opacity=".22" style={{ animationDelay: '-5s' }} />
    </svg>
  );
}

export default function Home() {
  const [active, setActive] = useState(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const introRef = useRef(null);
  const featured = graphicProjects.filter((p) => p.featured).slice(0, 4);
  const velmora = graphicProjects.find((p) => p.id === 'velmora-identity');
  const pulse = graphicProjects.find((p) => p.id === 'pulse-fest-poster');

  const onMouseMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setParallax({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    });
  };
  const layer = (d) => ({ transform: `translate3d(${parallax.x * d}px, ${parallax.y * d}px, 0)` });

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="hero" aria-labelledby="home-title" onMouseMove={onMouseMove}>
        <div className="aurora aurora-a" aria-hidden="true" />
        <div className="aurora aurora-b" aria-hidden="true" />
        <div className="aurora aurora-c" aria-hidden="true" />
        <MountainBackdrop />
        <ParticleCanvas />
        <span
          className="ghost-word"
          aria-hidden="true"
          style={{ transform: `translate(calc(-50% + ${parallax.x * -16}px), calc(-50% + ${parallax.y * -10}px))` }}
        >
          CALLOWAY
        </span>

        <div className="wrap hero-grid">
          <div>
            <Reveal>
              <span className="capsule"><i aria-hidden="true" />Creative Studio</span>
            </Reveal>
            <h1 id="home-title" className="hero-headline">
              <span className="mask"><span className="mask-line">Ideas. Designed</span></span>
              <span className="mask">
                <span className="mask-line" style={{ animationDelay: '.13s' }}>
                  with <span className="serif-line">Intention.</span>
                </span>
              </span>
            </h1>
            <Reveal delay={220}>
              <p className="lead" style={{ maxWidth: '30em' }}>
                Calloway is a creative studio focused on crafting exceptional
                web and graphic experiences.
              </p>
              <div className="hero-actions">
                <a className="btn btn-dark btn-sweep" href="/graphic-design">
                  <span>Explore Our Work</span><span className="arr">→</span>
                </a>
                <button
                  type="button"
                  className="btn-play"
                  onClick={() => introRef.current?.showModal()}
                  aria-haspopup="dialog"
                >
                  <span className="play-ring" aria-hidden="true">
                    <svg width="15" height="16" viewBox="0 0 15 16" fill="none">
                      <path d="M3 2.2v11.6L13 8 3 2.2Z" fill="#171D20" />
                    </svg>
                  </span>
                  Watch Intro
                </button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={160} className="hero-art" aria-label="Calloway logo artwork — the studio mark in charcoal within concentric construction rings, over ink brushstrokes">
            <div className="layer" style={layer(4)} aria-hidden="true"><BrushLayer /></div>
            <div className="layer" style={layer(7)} aria-hidden="true">
              <div className="construct-h" />
              <div className="construct-v" />
              <div className="ring ring-3" />
              <div className="ring ring-1" />
              <div className="ring ring-2" />
              <div className="ring ring-4" />
              <span className="tick tick-tl" />
              <span className="tick tick-tr" />
              <span className="tick tick-bl" />
              <span className="tick tick-br" />
            </div>
            <div className="layer" style={layer(12)} aria-hidden="true">
              <img className="hero-logo" src="/logo-mark.png" alt="" width="300" height="334" />
            </div>
            <div className="layer" style={layer(18)} aria-hidden="true">
              <Star4 style={{ top: '12%', left: '8%' }} color="#E95B9D" size={24} />
              <Star4 style={{ bottom: '16%', right: '10%' }} color="#171D20" size={18} delay={0.7} />
              <Star4 style={{ top: '58%', left: '2%' }} color="#F5B4D0" size={15} delay={1.3} />
              <Star4 style={{ top: '20%', right: '22%' }} color="#A6A49E" size={13} delay={1.9} />
            </div>
            <span className="sticker sticker-1 pink" style={{ '--tilt': '-4deg' }} aria-hidden="true">✳ Web Design</span>
            <span className="sticker sticker-2" style={{ '--tilt': '3deg' }} aria-hidden="true">✳ Branding</span>
            <span className="sticker sticker-3" style={{ '--tilt': '4deg' }} aria-hidden="true">Est. with intention</span>
            <span className="rot-badge" aria-hidden="true">
              <svg className="rot-ring" viewBox="0 0 120 120">
                <defs>
                  <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
                </defs>
                <circle cx="60" cy="60" r="58" fill="rgba(255,255,255,.82)" stroke="#171D20" strokeWidth="1.5" />
                <text style={{ fontFamily: 'Archivo,sans-serif', fontWeight: 800, fontSize: 11.5, letterSpacing: 2.6, fill: '#171D20' }}>
                  <textPath href="#badge-circle">CALLOWAY INC • CREATIVE STUDIO • </textPath>
                </text>
              </svg>
              <span className="rot-core">
                <svg width="26" height="26" viewBox="0 0 24 24"><path d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z" fill="#E95B9D" /></svg>
              </span>
            </span>
          </Reveal>
        </div>

        <a className="scroll-cue" href="#craft" aria-label="Scroll down to explore">
          <span className="mouse" aria-hidden="true" />
          <span className="sc-line" aria-hidden="true" />
          <span className="sc-text">Scroll Down</span>
        </a>
      </section>

      {/* Intro modal (animated studio introduction) */}
      <dialog
        ref={introRef}
        className="intro-dialog"
        aria-label="Introduction to Calloway Inc."
        onClick={(e) => { if (e.target === introRef.current) introRef.current.close(); }}
      >
        <div className="intro-body">
          <button type="button" className="dialog-close" aria-label="Close introduction" onClick={() => introRef.current?.close()}>×</button>
          <img src="/logo-mark.png" alt="Calloway Inc. logo" width="150" height="167" />
          <h3>
            Ideas. Designed with <span className="serif-i" style={{ color: 'var(--orchid)' }}>Intention.</span>
          </h3>
          <p>
            Calloway is a small, independent studio for web and graphic design. We sketch first,
            set type second, and build websites and brands that are precise, fast and impossible
            to mistake for templates.
          </p>
          <div className="intro-actions">
            <a className="btn btn-dark btn-sm" href="/graphic-design" onClick={() => introRef.current?.close()}>
              Explore Our Work <span className="arr">→</span>
            </a>
            <a className="btn btn-ghost btn-sm" href="/contact" onClick={() => introRef.current?.close()}>
              Let’s Talk
            </a>
          </div>
        </div>
      </dialog>

      {/* Marquee */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((n) => (
            <span key={n}>
              Web Design <b>✳</b>&nbsp; Brand Identity <b>✳</b>&nbsp; Poster Design <b>✳</b>&nbsp; Packaging <b>✳</b>&nbsp; Social Creatives <b>✳</b>&nbsp; Typography <b>✳</b>&nbsp; Editorial <b>✳</b>&nbsp; Logo Design <b>✳</b>&nbsp;&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* Animated stats */}
      <section className="section" style={{ padding: '56px 0 8px' }} aria-label="Studio at a glance">
        <div className="wrap">
          <div className="stat-strip">
            <Reveal className="stat">
              <div className="stat-num"><Counter to={2} prefix="0" /></div>
              <p>Crafts under one roof — web &amp; graphic, same standard</p>
            </Reveal>
            <Reveal className="stat" delay={90}>
              <div className="stat-num"><Counter to={graphicProjects.length} /></div>
              <p>Graphic samples in the portfolio, all designed in-house</p>
            </Reveal>
            <Reveal className="stat" delay={180}>
              <div className="stat-num"><Counter to={webProjects.length} /></div>
              <p>Web concepts with full browser mock-ups to explore</p>
            </Reveal>
            <Reveal className="stat" delay={270}>
              <div className="stat-num"><Counter to={100} suffix={<span className="accent">%</span>} /></div>
              <p>Original work — no templates, no stock shortcuts</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Craft showcase */}
      <section className="section" id="craft" aria-labelledby="craft-title" style={{ position: 'relative', overflow: 'hidden' }}>
        <DoodleScatter />
        <span className="mega-sticker" aria-hidden="true">✳ Pick your craft</span>
        <div className="wrap">
          <SectionHead
            eyebrow="Two crafts, one standard"
            title={<span id="craft-title">Pick a craft. We’ll make it unmistakable.</span>}
            lead="Structured websites people enjoy using, and graphics people can’t unsee. Same studio, same care for detail."
          />
          <div className="craft-grid">
            <Reveal className="craft">
              <span className="craft-eyebrow">01 — Web Design</span>
              <h3>Websites, precisely built</h3>
              <p>Business websites, portfolios, landing pages and shops — fast, accessible and easy to update.</p>
              <div className="craft-visual" aria-hidden="true">
                <div style={{ border: '1px solid var(--line)', borderRadius: 12, overflow: 'hidden' }}>
                  <div className="browser-bar"><i /><i /><i /><span className="browser-url">yourbusiness.sample</span></div>
                  <div style={{ padding: '18px 20px', background: '#fff' }}>
                    <div style={{ height: 12, width: '46%', background: 'var(--charcoal)', borderRadius: 6, marginBottom: 9 }} />
                    <div style={{ height: 12, width: '68%', background: 'var(--orchid)', borderRadius: 6, marginBottom: 14 }} />
                    <div style={{ height: 9, width: '82%', background: '#EAE6DA', borderRadius: 5, marginBottom: 6 }} />
                    <div style={{ height: 9, width: '58%', background: '#EAE6DA', borderRadius: 5 }} />
                  </div>
                </div>
              </div>
              <a className="btn btn-dark" href="/web-design">Explore web design <span className="arr">→</span></a>
            </Reveal>

            <Reveal className="craft dark" delay={120}>
              <span className="craft-eyebrow">02 — Graphic Design</span>
              <h3>Graphics with a voice</h3>
              <p>Identities, posters, packaging and social campaigns — every sample in our portfolio was designed in-house.</p>
              <div className="craft-visual" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }} aria-hidden="true">
                <div style={{ borderRadius: 12, overflow: 'hidden', height: 150 }} dangerouslySetInnerHTML={{ __html: velmora.artHtml }} />
                <div style={{ borderRadius: 12, overflow: 'hidden', height: 150 }} dangerouslySetInnerHTML={{ __html: pulse.artHtml }} />
              </div>
              <a className="btn btn-accent" href="/graphic-design">Browse the portfolio <span className="arr">→</span></a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Featured work */}
      <section className="section section-alt" aria-labelledby="featured-title" style={{ position: 'relative', overflow: 'hidden' }}>
        <DoodleScatter stroke="#171D20" opacity={0.16} />
        <div className="wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 18, marginBottom: 10 }}>
            <Reveal>
              <span className="eyebrow">Selected work</span>
              <h2 id="featured-title" style={{ marginBottom: 0 }}>Recent favourites</h2>
            </Reveal>
            <Reveal delay={100}>
              <a className="btn btn-ghost btn-sm" href="/graphic-design">All graphic work →</a>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <div className="poster-grid" style={{ marginTop: 28 }}>
              {featured.map((p) => (
                <Reveal key={p.id}><PosterCard project={p} onOpen={setActive} /></Reveal>
              ))}
            </div>
            <p className="muted" style={{ marginTop: 18, fontSize: '.95rem' }}>Select any piece to see it up close.</p>
          </Reveal>
        </div>
      </section>

      {/* About preview */}
      <section className="section" aria-labelledby="about-preview-title">
        <div className="wrap grid-2" style={{ alignItems: 'center' }}>
          <Reveal>
            <span className="eyebrow">Who’s Calloway?</span>
            <h2 id="about-preview-title">A small studio with exacting standards.</h2>
            <p className="lead">
              We believe good design isn’t decoration — it’s how a business says
              “this is who we are” before it opens its mouth.
            </p>
            <p className="muted">
              Every project starts with questions, moves through sketches and real type,
              and ends with files (or a live site) you can actually use. No templates, no shortcuts.
            </p>
            <a className="btn btn-dark" href="/about" style={{ marginTop: 10 }}>Meet the studio <span className="arr">→</span></a>
          </Reveal>
          <Reveal delay={140}>
            <figure className="logo-stage">
              <img src="/logo-mark.png" alt="Calloway Inc. logo — charcoal mark on ivory" width="320" height="356" loading="lazy" />
              <figcaption>The mark behind the studio — original charcoal artwork, presented without a box.</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="section section-alt" aria-labelledby="process-title" style={{ position: 'relative', overflow: 'hidden' }}>
        <DoodleScatter opacity={0.22} />
        <div className="wrap">
          <SectionHead
            eyebrow="Working together"
            title={<span id="process-title">Conversation first. Then craft.</span>}
          />
          <div className="steps">
            <Reveal className="step">
              <span className="step-num">1</span>
              <h3>We talk</h3>
              <p>You tell us what you’re making, who it’s for, and what success looks like. A good conversation beats a forty-page brief.</p>
            </Reveal>
            <Reveal className="step" delay={100}>
              <span className="step-num">2</span>
              <h3>We design</h3>
              <p>Directions, layouts and type treatments in front of you quickly. You react, we refine — together.</p>
            </Reveal>
            <Reveal className="step" delay={200}>
              <span className="step-num">3</span>
              <h3>We ship</h3>
              <p>Polished print files or a live website, handed over with a walkthrough so you can use what you commissioned.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Palette remixer + doodle sketchpad */}
      <section className="section" aria-labelledby="play-title" style={{ position: 'relative', overflow: 'hidden' }}>
        <DoodleScatter stroke="#171D20" opacity={0.14} />
        <div className="wrap">
          <SectionHead
            eyebrow="Play with the studio"
            title={<span id="play-title">Remix it. Scribble on it.</span>}
            lead="This site is a living sample of how we work. Re-theme every page from one click, then leave your own mark below."
          />
          <Reveal className="card" style={{ marginBottom: 26 }}>
            <PalettePlayground />
            <p className="muted" style={{ margin: '14px 0 0', fontSize: '.92rem' }}>
              Midnight, Sunset, Acid, Grape or Mono — your pick sticks across every page (and the footer switcher).
            </p>
          </Reveal>
          <Reveal delay={120}>
            <SketchPad />
          </Reveal>
        </div>
      </section>

      {/* Paintbrush divider into the finale */}
      <Reveal style={{ padding: '10px 0 0' }}>
        <div className="wrap" aria-hidden="true"><BrushDivider /></div>
      </Reveal>

      {/* CTA */}
      <section className="section section-dark dark-watermark" aria-labelledby="cta-title" style={{ textAlign: 'center' }}>
        <DoodleScatter stroke="#F5B4D0" opacity={0.2} />
        <div className="wrap">
          <Reveal>
            <h2 id="cta-title" style={{ fontSize: 'clamp(1.9rem, 4vw, 3rem)' }}>
              Have a project <span className="serif-i" style={{ color: 'var(--soft)' }}>in mind?</span>
            </h2>
            <p className="lead" style={{ margin: '0 auto 30px' }}>
              Bring the idea, the reference, or the rough sketch. We’ll bring the questions,
              the pencil work and a clear next step.
            </p>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              <a className="btn btn-accent btn-sweep" href="/contact"><span>Start a project</span><span className="arr">→</span></a>
              <a className="btn btn-light" href="mailto:calloway.np@gmail.com">calloway.np@gmail.com</a>
            </div>
          </Reveal>
        </div>
      </section>

      <ProjectDialog project={active} service="Graphic Design" onClose={() => setActive(null)} />
    </>
  );
}
