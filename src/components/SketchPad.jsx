import { useEffect, useRef, useState } from 'react';

const INKS = ['#171D20', '#E95B9D', '#B8326B', '#A6A49E'];
const SIZES = [3, 7, 14];

/* A living doodle pad: draw with mouse or touch, swap inks, download your art. */
export default function SketchPad() {
  const canvasRef = useRef(null);
  const drawing = useRef(false);
  const last = useRef(null);
  const [ink, setInk] = useState(INKS[1]);
  const [size, setSize] = useState(7);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const setup = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const snapshot = dirty ? canvas.toDataURL() : null;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (snapshot) {
        const img = new Image();
        img.onload = () => ctx.drawImage(img, 0, 0, rect.width, rect.height);
        img.src = snapshot;
      }
    };
    setup();
    const ro = new ResizeObserver(setup);
    ro.observe(canvas);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pos = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const start = (e) => {
    e.preventDefault();
    canvasRef.current.setPointerCapture?.(e.pointerId);
    drawing.current = true;
    const p = pos(e);
    last.current = p;
    const ctx = canvasRef.current.getContext('2d');
    ctx.beginPath();
    ctx.arc(p.x, p.y, size / 2, 0, Math.PI * 2);
    ctx.fillStyle = ink;
    ctx.fill();
    setDirty(true);
  };

  const move = (e) => {
    if (!drawing.current) return;
    const p = pos(e);
    const ctx = canvasRef.current.getContext('2d');
    ctx.beginPath();
    ctx.moveTo(last.current.x, last.current.y);
    ctx.lineTo(p.x, p.y);
    ctx.strokeStyle = ink;
    ctx.lineWidth = size;
    ctx.stroke();
    last.current = p;
  };

  const stop = () => { drawing.current = false; };

  const clear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setDirty(false);
  };

  const download = () => {
    const canvas = canvasRef.current;
    const out = document.createElement('canvas');
    out.width = canvas.width;
    out.height = canvas.height;
    const ctx = out.getContext('2d');
    ctx.fillStyle = '#F5F3EE';
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(canvas, 0, 0);
    const a = document.createElement('a');
    a.download = 'my-calloway-doodle.png';
    a.href = out.toDataURL('image/png');
    a.click();
  };

  return (
    <div className="sketch-wrap">
      <div className="sketch-toolbar" role="group" aria-label="Sketchpad tools">
        <span className="sketch-label">Ink:</span>
        {INKS.map((c) => (
          <button
            key={c}
            type="button"
            className={`ink-dot${ink === c ? ' active' : ''}`}
            style={{ background: c }}
            aria-pressed={ink === c}
            aria-label={`Ink colour ${c}`}
            onClick={() => setInk(c)}
          />
        ))}
        <span className="sketch-label">Brush:</span>
        {SIZES.map((s) => (
          <button
            key={s}
            type="button"
            className={`brush-btn${size === s ? ' active' : ''}`}
            aria-pressed={size === s}
            aria-label={`Brush size ${s}`}
            onClick={() => setSize(s)}
          >
            <i style={{ width: s + 3, height: s + 3 }} />
          </button>
        ))}
        <span className="sketch-actions">
          <button type="button" className="btn btn-ghost btn-sm" onClick={clear}>Rub it out</button>
          <button type="button" className="btn btn-dark btn-sm" onClick={download} disabled={!dirty}>
            Keep my doodle ↓
          </button>
        </span>
      </div>
      <canvas
        ref={canvasRef}
        className="sketch-canvas"
        aria-label="A blank doodle pad. Draw on it with your mouse or finger."
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={stop}
        onPointerLeave={stop}
        onPointerCancel={stop}
      />
      <p className="sketch-hint">Go on — scribble a mountain, a sun, our next logo. Download it below the line if it’s a keeper.</p>
    </div>
  );
}
