import { useEffect, useRef, useState } from 'react';

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- Scroll progress bar (orchid gradient, top of viewport) ---- */
export function ScrollProgress() {
  const ref = useRef(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return <div className="scroll-progress" ref={ref} aria-hidden="true" />;
}

/* ---- Soft orchid glow that trails the cursor (fine pointers only) ---- */
export function CursorGlow() {
  const ref = useRef(null);
  useEffect(() => {
    if (reducedMotion() || !window.matchMedia('(pointer: fine)').matches) return undefined;
    let raf = 0;
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 3;
    let x = tx;
    let y = ty;
    const onMove = (e) => { tx = e.clientX; ty = e.clientY; };
    const loop = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      const el = ref.current;
      if (el) el.style.transform = `translate(${x - 190}px, ${y - 190}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <div className="cursor-glow" ref={ref} aria-hidden="true" />;
}

/* ---- Interactive particle field for the hero (canvas, no deps) ---- */
export function ParticleCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || reducedMotion()) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let raf = 0;
    let running = true;
    let width = 0;
    let height = 0;
    let particles = [];
    const mouse = { x: -9999, y: -9999 };
    const COLORS = ['233,91,157', '23,29,32', '166,164,158', '245,180,208'];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = width < 640 ? 34 : width < 1024 ? 56 : 80;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.9 + 0.7,
        c: COLORS[Math.floor(Math.random() * COLORS.length)],
        tw: Math.random() * Math.PI * 2,
      }));
    };

    const step = () => {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.tw += 0.02;
        if (p.x < -6) p.x = width + 6; else if (p.x > width + 6) p.x = -6;
        if (p.y < -6) p.y = height + 6; else if (p.y > height + 6) p.y = -6;
        // Gentle repel from the pointer keeps the field feeling alive.
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 12000 && d2 > 0.01) {
          const d = Math.sqrt(d2);
          p.x += (dx / d) * 0.6;
          p.y += (dy / d) * 0.6;
        }
        const alpha = 0.35 + Math.abs(Math.sin(p.tw)) * 0.45;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.c},${alpha})`;
        ctx.fill();
      }
      // Faint connective web between near neighbours.
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 11000) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(233,91,157,${0.10 * (1 - d2 / 11000)})`;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(step);
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };

    resize();
    step();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0].isIntersecting;
        if (visible && !running) { running = true; raf = requestAnimationFrame(step); }
        if (!visible) { running = false; cancelAnimationFrame(raf); }
      },
      { threshold: 0.02 },
    );
    io.observe(canvas);
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return <canvas className="hero-canvas" ref={ref} aria-hidden="true" />;
}

/* ---- Animated number that counts up when scrolled into view ---- */
export function Counter({ to, suffix = '', prefix = '', duration = 1400 }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (reducedMotion()) { setValue(to); return undefined; }
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          setValue(Math.round(to * eased));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to, duration]);

  return (
    <span ref={ref}>
      {prefix}{value}{suffix}
    </span>
  );
}

/* ---- 3D tilt handlers (fine pointers, motion-safe) ---- */
export function tiltHandlers(max = 6) {
  const enabled = () =>
    !reducedMotion() && typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;
  return {
    onMouseMove(e) {
      if (!enabled()) return;
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) translateY(-4px)`;
    },
    onMouseLeave(e) {
      e.currentTarget.style.transform = '';
    },
  };
}

/* ---- Cursor sparkle trail (4-point stars, canvas, self-stops when idle) ---- */
export function SparkleTrail() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || reducedMotion() || !window.matchMedia('(pointer: fine)').matches) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);
    const colors = ['233,91,157', '184,50,107', '245,180,208', '23,29,32'];
    let parts = [];
    let raf = 0;
    let lastSpawn = 0;
    const star = (x, y, s, rot, color, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.quadraticCurveTo(0, 0, s, 0);
      ctx.quadraticCurveTo(0, 0, 0, s);
      ctx.quadraticCurveTo(0, 0, -s, 0);
      ctx.quadraticCurveTo(0, 0, 0, -s);
      ctx.fillStyle = `rgba(${color},${alpha})`;
      ctx.fill();
      ctx.restore();
    };
    const loop = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      parts = parts.filter((p) => p.life > 0);
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy; p.vy += 0.02; p.rot += p.vr; p.life -= 0.016;
        star(p.x, p.y, p.size * Math.max(0, p.life), p.rot, p.color, Math.min(1, p.life * 1.6));
      }
      if (parts.length) raf = requestAnimationFrame(loop);
      else { raf = 0; ctx.clearRect(0, 0, window.innerWidth, window.innerHeight); }
    };
    const onMove = (e) => {
      const now = performance.now();
      if (now - lastSpawn < 36 || parts.length > 90) return;
      lastSpawn = now;
      parts.push({
        x: e.clientX + (Math.random() - 0.5) * 14,
        y: e.clientY + (Math.random() - 0.5) * 14,
        vx: (Math.random() - 0.5) * 0.7,
        vy: -Math.random() * 0.9 - 0.2,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.08,
        size: Math.random() * 7 + 4,
        life: 0.9 + Math.random() * 0.4,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
      if (!raf) raf = requestAnimationFrame(loop);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', resize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return <canvas className="sparkle-canvas" ref={ref} aria-hidden="true" />;
}

/* ---- Magnetic pull on buttons (re-binds on route change) ---- */
export function MagneticButtons({ route }) {
  useEffect(() => {
    if (reducedMotion() || !window.matchMedia('(pointer: fine)').matches) return undefined;
    const els = Array.from(document.querySelectorAll('.btn, .filter-btn, .chip-btn'));
    const cleanups = els.map((el) => {
      const move = (e) => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
        const y = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      };
      const leave = () => { el.style.transform = ''; };
      el.addEventListener('mousemove', move);
      el.addEventListener('mouseleave', leave);
      return () => { el.removeEventListener('mousemove', move); el.removeEventListener('mouseleave', leave); el.style.transform = ''; };
    });
    return () => cleanups.forEach((fn) => fn());
  }, [route]);
  return null;
}

/* ---- Star badge that spins with your scroll velocity ---- */
export function ScrollStar() {
  const ref = useRef(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (el) el.style.transform = `rotate(${window.scrollY * 0.45}deg)`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className="scroll-star" ref={ref} aria-hidden="true">
      <svg viewBox="0 0 24 24" width="30" height="30"><path d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z" fill="#E95B9D" stroke="#171D20" strokeWidth="0.8" /></svg>
    </div>
  );
}

/* ---- Whole-site palette remixer ---- */
export const THEMES = [
  { id: 'orchid', name: 'Orchid', orchid: '#E95B9D', deep: '#B8326B', soft: '#F5B4D0', tint: '#FBE9F2' },
  { id: 'midnight', name: 'Midnight', orchid: '#4F7CFF', deep: '#2B4BC8', soft: '#B9CCFF', tint: '#E3EBFF' },
  { id: 'sunset', name: 'Sunset', orchid: '#FF6B35', deep: '#D9480F', soft: '#FFC4A3', tint: '#FFE8D9' },
  { id: 'acid', name: 'Acid', orchid: '#84CC16', deep: '#4D7C0F', soft: '#D9F99D', tint: '#F2FBD8' },
  { id: 'grape', name: 'Grape', orchid: '#8B5CF6', deep: '#6D28D9', soft: '#DDD6FE', tint: '#F1EAFF' },
  { id: 'mono', name: 'Mono', orchid: '#171D20', deep: '#000000', soft: '#C9CDC9', tint: '#ECEBE6' },
];

export function applyTheme(theme) {
  const root = document.documentElement;
  if (!theme || theme.id === 'orchid') {
    ['--orchid', '--accent', '--orchid-deep', '--accent-deep', '--soft', '--accent-soft'].forEach((v) => root.style.removeProperty(v));
    return;
  }
  root.style.setProperty('--orchid', theme.orchid);
  root.style.setProperty('--accent', theme.orchid);
  root.style.setProperty('--orchid-deep', theme.deep);
  root.style.setProperty('--accent-deep', theme.deep);
  root.style.setProperty('--soft', theme.soft);
  root.style.setProperty('--accent-soft', theme.tint);
}

export function PalettePlayground({ compact = false }) {
  const [active, setActive] = useState(() => {
    try { return localStorage.getItem('calloway-theme') || 'orchid'; } catch { return 'orchid'; }
  });
  useEffect(() => { applyTheme(THEMES.find((t) => t.id === active)); }, [active]);
  const pick = (t) => {
    setActive(t.id);
    try { localStorage.setItem('calloway-theme', t.id); } catch { /* private mode */ }
  };
  return (
    <div className={`palette-playground${compact ? ' compact' : ''}`}>
      {!compact ? <p className="pp-label">✳ Remix the vibe — re-themes the whole site, live:</p> : <p className="pp-label">Remix the vibe:</p>}
      <div className="pp-swatches" role="group" aria-label="Choose a colour theme">
        {THEMES.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`swatch${active === t.id ? ' active' : ''}`}
            style={{ background: `linear-gradient(135deg, ${t.orchid} 50%, ${t.soft} 50%)` }}
            aria-pressed={active === t.id}
            aria-label={`${t.name} theme`}
            title={t.name}
            onClick={() => pick(t)}
          />
        ))}
        <span className="pp-name" aria-live="polite">{THEMES.find((t) => t.id === active)?.name}</span>
      </div>
    </div>
  );
}

/* ---- Confetti burst (re-fires whenever burstKey changes) ---- */
export function Confetti({ burstKey }) {
  const [pieces, setPieces] = useState([]);
  useEffect(() => {
    if (!burstKey) return undefined;
    const colors = ['#E95B9D', '#B8326B', '#F5B4D0', '#171D20', '#FFC4A3', '#B9CCFF'];
    const made = Array.from({ length: 42 }, (_, i) => {
      const angle = Math.random() * Math.PI * 2;
      const dist = 90 + Math.random() * 190;
      return {
        id: `${burstKey}-${i}`,
        dx: `${Math.cos(angle) * dist}px`,
        dy: `${Math.sin(angle) * dist - 60}px`,
        rot: `${(Math.random() - 0.5) * 720}deg`,
        c: colors[i % colors.length],
        round: Math.random() > 0.55,
        delay: `${Math.random() * 0.12}s`,
      };
    });
    setPieces(made);
    const t = setTimeout(() => setPieces([]), 1300);
    return () => clearTimeout(t);
  }, [burstKey]);
  if (!pieces.length) return null;
  return (
    <span className="confetti-wrap" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className={`confetti-piece${p.round ? ' round' : ''}`}
          style={{ '--dx': p.dx, '--dy': p.dy, '--rot': p.rot, background: p.c, animationDelay: p.delay }}
        />
      ))}
    </span>
  );
}

