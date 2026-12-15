import { useEffect, useRef, useState } from 'react';
import config from '../config.js';
import { PalettePlayground } from './FX.jsx';

const NAV = [
  { href: '/', label: 'Home', route: '/' },
  { href: '/about', label: 'About', route: '/about' },
  { href: '/web-design', label: 'Web Design', route: '/web-design' },
  { href: '/graphic-design', label: 'Graphic Design', route: '/graphic-design' },
];

export function Header({ route }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [route]);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);
  return (
    <header className="site-header">
      <div className="header-in">
        <a className="brand" href="/" aria-label="Calloway Inc. — home">
          <img src="/logo-mark.png" alt="" width="40" height="45" />
          <span className="brand-word">
            CALLOWAY
            <small>Inc. — Design Studio</small>
          </span>
        </a>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>
        <nav className={`main-nav${open ? ' open' : ''}`} id="main-nav" aria-label="Main">
          {NAV.map((item) => (
            <a
              key={item.route}
              href={item.href}
              className={route === item.route ? 'active' : undefined}
              aria-current={route === item.route ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}
          <a href="/contact" className="nav-cta">Let’s Talk <span className="arr">→</span></a>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="/logo-mark-white.png" alt="Calloway Inc. logo" width="66" height="74" loading="lazy" />
            <p className="footer-tagline">Websites and graphics, precisely made and impossible to mistake for templates.</p>
            <PalettePlayground compact />
          </div>
          <nav aria-label="Footer">
            <h3>Explore</h3>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/web-design">Web Design</a>
            <a href="/graphic-design">Graphic Design</a>
            <a href="/contact">Contact</a>
          </nav>
          <div className="footer-contact">
            <h3>Talk to us</h3>
            <p><a href={`mailto:${config.email}`}>{config.email}</a></p>
            <p>
              <a href={config.instagram} target="_blank" rel="noopener noreferrer">
                Instagram — {config.instagramHandle}
              </a>
            </p>
            <p style={{ color: '#8E948F', fontSize: '.92rem' }}>
              Project quotations are prepared individually after a short conversation.
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {year} Calloway Inc. All rights reserved.</span>
          <span>Designed and built in-house.</span>
        </div>
      </div>
    </footer>
  );
}

/* Scroll-reveal wrapper */
export function Reveal({ children, className = '', delay = 0, as: Tag = 'div', style, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      el.classList.add('in');
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: delay ? `${delay}ms` : undefined, ...style }} {...rest}>
      {children}
    </Tag>
  );
}

/* Small orchid squiggle used under highlighted words */
export function Squiggle() {
  return (
    <svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
      <path d="M3 9 C 45 3, 85 11, 122 6 S 175 4, 197 7" />
    </svg>
  );
}

export function Eyebrow({ children, dark = false }) {
  return <span className={`eyebrow${dark ? ' on-dark' : ''}`}>{children}</span>;
}

export function SectionHead({ eyebrow, title, lead, center = false, dark = false }) {
  return (
    <Reveal className={`sec-head${center ? ' center' : ''}`}>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {lead ? <p className="lead" style={dark ? { color: '#C9CDC9' } : undefined}>{lead}</p> : null}
    </Reveal>
  );
}

/* Fixed vertical page indicator (right edge, large screens): 01–05. */
const PAGES = [
  { route: '/', label: 'Home' },
  { route: '/about', label: 'About' },
  { route: '/web-design', label: 'Web Design' },
  { route: '/graphic-design', label: 'Graphic Design' },
  { route: '/contact', label: 'Contact' },
];

export function PageIndicator({ route }) {
  return (
    <nav className="page-indicator" aria-label="Page indicator">
      <span className="pi-line" aria-hidden="true" />
      {PAGES.map((p, i) => (
        <a
          key={p.route}
          href={p.route}
          className={route === p.route ? 'active' : undefined}
          aria-current={route === p.route ? 'page' : undefined}
          aria-label={`Go to ${p.label}`}
          title={p.label}
        >
          {String(i + 1).padStart(2, '0')}
        </a>
      ))}
      <span className="pi-line" aria-hidden="true" />
    </nav>
  );
}
