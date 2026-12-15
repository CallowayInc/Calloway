import { useEffect, useState } from 'react';
import { Header, Footer, PageIndicator, Reveal } from './components/chrome.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import WebDesign from './pages/WebDesign.jsx';
import GraphicDesign from './pages/GraphicDesign.jsx';
import Contact from './pages/Contact.jsx';
import { ScrollProgress, CursorGlow, SparkleTrail, MagneticButtons, ScrollStar } from './components/FX.jsx';

const ROUTES = {
  '/': { title: 'Calloway Inc. — Web & Graphic Design Studio', description: 'Calloway is a creative studio crafting exceptional web and graphic experiences — precise websites, brands, posters and packaging in ivory, charcoal and orchid pink.', Page: Home },
  '/about': { title: 'About — Calloway Inc.', description: 'An independent creative studio for web and graphic design. Small on purpose, exacting by habit: sketch first, type second, ship third.', Page: About },
  '/web-design': { title: 'Web Design — Calloway Inc.', description: 'Mobile-first business websites, portfolios, landing pages and shop-ready builds. Designed from a blank page, quotations prepared individually.', Page: WebDesign },
  '/graphic-design': { title: 'Graphic Design — Calloway Inc.', description: 'Brand identities, posters, packaging, editorial and social campaigns — every sample designed in-house. Select a piece to see it up close.', Page: GraphicDesign },
  '/contact': { title: 'Contact — Calloway Inc.', description: 'Tell us about your project. Web design, graphic design, branding or something else — we reply within a couple of working days.', Page: Contact },
};

function currentRoute() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  return path;
}

function NotFound() {
  return (
    <section className="section" style={{ textAlign: 'center', paddingTop: 90 }} aria-labelledby="nf-title">
      <div className="wrap">
        <Reveal>
          <p className="serif-i" style={{ color: 'var(--orchid)', fontSize: '1.3rem', marginBottom: 6 }}>404 — page not found</p>
          <h1 id="nf-title" style={{ fontSize: 'clamp(2rem,7vw,3.2rem)' }}>That page wandered off the sketchpad.</h1>
          <p className="lead" style={{ margin: '0 auto 28px' }}>
            The link may be old, or the page may have moved. Everything still lives at the addresses below.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a className="btn btn-dark" href="/">Back home <span className="arr">→</span></a>
            <a className="btn btn-ghost" href="/contact">Contact us</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function App() {
  const [route, setRoute] = useState(currentRoute);

  useEffect(() => {
    const onPop = () => setRoute(currentRoute());
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest('a[href]');
      if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
      const url = new URL(link.getAttribute('href'), window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) {
        // Same page: let the browser handle anchors (e.g. #craft, #packages).
        if (!url.hash) {
          e.preventDefault();
        }
        return;
      }
      e.preventDefault();
      window.history.pushState({}, '', url.pathname + url.search + url.hash);
      setRoute(currentRoute());
      if (!url.hash) window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    };
    window.addEventListener('popstate', onPop);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('popstate', onPop);
      document.removeEventListener('click', onClick);
    };
  }, []);

  const entry = ROUTES[route];

  useEffect(() => {
    document.title = entry ? entry.title : 'Page not found — Calloway Inc.';
    const meta = document.querySelector('meta[name="description"]');
    if (meta && entry) meta.setAttribute('content', entry.description);
  }, [route, entry]);

  const Page = entry ? entry.Page : NotFound;

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollProgress />
      <CursorGlow />
      <SparkleTrail />
      <MagneticButtons route={route} />
      <ScrollStar />
      <Header route={route} />
      <PageIndicator route={route} />
      <main id="main">
        <div key={route} className="page-enter">
          <Page />
        </div>
      </main>
      <Footer />
    </>
  );
}
