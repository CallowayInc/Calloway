import { useState } from 'react';
import config from '../config.js';
import { Reveal, Eyebrow } from '../components/chrome.jsx';
import { DoodleStrip } from '../components/Doodles.jsx';
import { Confetti, tiltHandlers } from '../components/FX.jsx';

const cardTilt = tiltHandlers(4);
const SUBJECT_IDEAS = [
  'New website for my business',
  'Logo and brand identity enquiry',
  'Poster series for our event',
  'Portfolio site for my creative work',
  'Packaging design for a small product',
  'Social campaign for our launch',
  'Redesign of our current website',
  'Something different — let’s talk',
];
const RING_C = 2 * Math.PI * 26;

const SERVICES = ['Web Design', 'Graphic Design', 'Branding', 'Other'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMPTY = { full_name: '', email: '', subject: '', service_required: '', project_description: '', company: '' };

function validate(values) {
  const errors = {};
  if (!values.full_name.trim()) errors.full_name = 'Please tell us your name.';
  if (!values.email.trim()) errors.email = 'We need an email to reply to.';
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = 'That email doesn’t look quite right — mind checking it?';
  if (!values.subject.trim()) errors.subject = 'Give your enquiry a short subject.';
  if (!values.service_required) errors.service_required = 'Choose the service that fits best.';
  if (!values.project_description.trim()) errors.project_description = 'Tell us a little about the project.';
  else if (values.project_description.trim().length < 20) errors.project_description = 'A sentence or two more helps us reply properly (20 characters minimum).';
  return errors;
}

export default function Contact() {
  const prefill = new URLSearchParams(window.location.search).get('service') || '';
  const [values, setValues] = useState({
    ...EMPTY,
    service_required: SERVICES.includes(prefill) ? prefill : '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ kind: '', text: '' });
  const [sending, setSending] = useState(false);
  const [burst, setBurst] = useState(0);
  const usingFormspree = Boolean(config.formspreeEndpoint);

  const descLen = values.project_description.trim().length;
  const ringPct = Math.min(1, descLen / 140);
  const descMsg =
    descLen < 20
      ? `${descLen}/20 characters minimum — keep going, every great brief starts somewhere.`
      : descLen < 80
        ? `${descLen} characters — good start. A little more detail earns a sharper quote.`
        : descLen < 140
          ? `${descLen} characters — nice detail level.`
          : `${descLen} characters — that's a proper brief. Lovely.`;

  const rollSubject = () => {
    setValues((v) => {
      let next = SUBJECT_IDEAS[Math.floor(Math.random() * SUBJECT_IDEAS.length)];
      if (next === v.subject) next = SUBJECT_IDEAS[(SUBJECT_IDEAS.indexOf(next) + 1) % SUBJECT_IDEAS.length];
      return { ...v, subject: next };
    });
    setErrors((err) => (err.subject ? { ...err, subject: undefined } : err));
  };

  const pickService = (s) => {
    setValues((v) => ({ ...v, service_required: s }));
    setErrors((err) => (err.service_required ? { ...err, service_required: undefined } : err));
  };

  const set = (name) => (e) => {
    setValues((v) => ({ ...v, [name]: e.target.value }));
    setErrors((err) => (err[name] ? { ...err, [name]: undefined } : err));
  };

  async function onSubmit(e) {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      setStatus({ kind: 'error', text: 'Please fix the highlighted fields and try again.' });
      return;
    }
    setSending(true);
    setStatus({ kind: '', text: '' });
    const payload = {
      full_name: values.full_name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      service_required: values.service_required,
      project_description: values.project_description.trim(),
      company: values.company,
    };
    try {
      if (usingFormspree) {
        const res = await fetch(config.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error('formspree');
        setStatus({
          kind: 'success',
          text: 'Thank you — your message has been sent. We’ll reply within a couple of working days.',
        });
      } else {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json().catch(() => ({}));
        if (res.status === 422 && data.errors) {
          setErrors(data.errors);
          setStatus({ kind: 'error', text: 'The server spotted a few issues — please check the fields below.' });
          return;
        }
        if (!res.ok) throw new Error('server');
        setStatus({
          kind: 'success',
          text: 'Thank you — your enquiry has been saved. (This demo build stores messages locally in SQLite; connect Formspree to receive them by email.) We’ll reply within a couple of working days.',
        });
      }
      setBurst((b) => b + 1);
      setValues({ ...EMPTY, service_required: payload.service_required });
    } catch {
      setStatus({
        kind: 'error',
        text: 'Something went wrong sending that. Please try again, or email us directly at calloway.np@gmail.com.',
      });
    } finally {
      setSending(false);
    }
  }

  const field = (name, errorId) => (errors[name] ? { 'aria-invalid': 'true', 'aria-describedby': errorId } : {});

  return (
    <section className="section" style={{ paddingTop: 56, overflow: 'hidden' }} aria-labelledby="contact-title">
      <DoodleStrip />
      <div className="wrap">
        <div className="contact-layout">
          <Reveal>
            <Eyebrow>Contact</Eyebrow>
            <h1 id="contact-title" style={{ fontSize: 'clamp(2.2rem,7vw,3.2rem)' }}>
              Tell us about your <span className="serif-i" style={{ color: 'var(--orchid)' }}>project.</span>
            </h1>
            <p className="lead" style={{ marginBottom: 28 }}>
              A short, honest note beats a perfect brief. We reply within a couple of
              working days with questions, next steps and a clear quotation.
            </p>

            <form className="form-card" onSubmit={onSubmit} noValidate>
              <Confetti burstKey={burst} />
              <div className={`form-status ${status.kind === 'success' ? 'show success' : ''}`} role="status">
                {status.text}
              </div>
              <div className={`form-status ${status.kind === 'error' ? 'show error' : ''}`} role="alert">
                {status.text}
              </div>

              <div className="field">
                <label htmlFor="full_name">Full name <span className="req" aria-hidden="true">*</span></label>
                <input id="full_name" name="full_name" type="text" autoComplete="name" required
                  value={values.full_name} onChange={set('full_name')} {...field('full_name', 'err-full_name')} />
                <p className={`field-error${errors.full_name ? ' show' : ''}`} id="err-full_name">{errors.full_name}</p>
              </div>

              <div className="field">
                <label htmlFor="email">Email address <span className="req" aria-hidden="true">*</span></label>
                <input id="email" name="email" type="email" autoComplete="email" inputMode="email" required
                  value={values.email} onChange={set('email')} {...field('email', 'err-email')} />
                <p className={`field-error${errors.email ? ' show' : ''}`} id="err-email">{errors.email}</p>
              </div>

              <div className="field">
                <label htmlFor="subject">Subject <span className="req" aria-hidden="true">*</span></label>
                <input id="subject" name="subject" type="text" required placeholder="e.g. New portfolio website for my photography"
                  value={values.subject} onChange={set('subject')} {...field('subject', 'err-subject')} />
                <button type="button" className="dice-btn" onClick={rollSubject}>⚄ Roll a subject idea</button>
                <p className={`field-error${errors.subject ? ' show' : ''}`} id="err-subject">{errors.subject}</p>
              </div>

              <div className="field">
                <label htmlFor="service_required">Service required <span className="req" aria-hidden="true">*</span></label>
                <div className="service-chips" role="group" aria-label="Quick-pick a service">
                  {SERVICES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      className="chip-btn"
                      aria-pressed={values.service_required === s}
                      onClick={() => pickService(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <select id="service_required" name="service_required" required
                  value={values.service_required} onChange={set('service_required')} {...field('service_required', 'err-service_required')}>
                  <option value="" disabled>Choose a service…</option>
                  {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <p className={`field-error${errors.service_required ? ' show' : ''}`} id="err-service_required">{errors.service_required}</p>
              </div>

              <div className="field">
                <label htmlFor="project_description">Project description <span className="req" aria-hidden="true">*</span></label>
                <textarea id="project_description" name="project_description" rows="6" required
                  placeholder="What are you making, who is it for, and when would you like it by?"
                  value={values.project_description} onChange={set('project_description')}
                  {...field('project_description', 'err-project_description')} />
                <p className={`field-error${errors.project_description ? ' show' : ''}`} id="err-project_description">{errors.project_description}</p>
                <div className="char-meta">
                  <svg className="char-ring" width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
                    <circle className="ring-bg" cx="32" cy="32" r="26" fill="none" strokeWidth="6" />
                    <circle
                      className="ring-fg"
                      cx="32" cy="32" r="26" fill="none" strokeWidth="6" strokeLinecap="round"
                      strokeDasharray={RING_C}
                      strokeDashoffset={RING_C * (1 - ringPct)}
                    />
                    <text x="32" y="37" textAnchor="middle" transform="rotate(90 32 32)" style={{ fontSize: 15, fontWeight: 800, fill: 'var(--charcoal)', fontFamily: 'Archivo,sans-serif' }}>
                      {descLen >= 140 ? '✓' : descLen}
                    </text>
                  </svg>
                  <p className="char-msg" aria-live="polite">{descMsg}</p>
                </div>
              </div>

              {/* Honeypot — bots fill this in; humans never see it. */}
              <div className="hp-field" aria-hidden="true">
                <label htmlFor="company">Company (leave blank)</label>
                <input id="company" name="company" type="text" tabIndex="-1" autoComplete="off"
                  value={values.company} onChange={set('company')} />
              </div>

              <button type="submit" className="btn btn-dark" disabled={sending} style={{ width: '100%' }}>
                {sending ? <><span className="spinner" aria-hidden="true" />Sending…</> : <>Send enquiry <span className="arr">→</span></>}
              </button>
              <p className="field-hint" style={{ marginTop: 14, textAlign: 'center' }}>
                Prefer email? <a href={`mailto:${config.email}`}>{config.email}</a>
              </p>
            </form>
          </Reveal>

          <Reveal delay={140}>
            <div className="contact-card" {...cardTilt}>
              <span className="icon-chip" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="14" rx="2" stroke="#B8326B" strokeWidth="1.8"/><path d="m3 7 9 6 9-6" stroke="#B8326B" strokeWidth="1.8" strokeLinejoin="round"/></svg>
              </span>
              <h3>Email us directly</h3>
              <p><a href={`mailto:${config.email}`}>{config.email}</a></p>
            </div>
            <div className="contact-card" {...cardTilt}>
              <span className="icon-chip" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" stroke="#B8326B" strokeWidth="1.8"/><circle cx="12" cy="12" r="4" stroke="#B8326B" strokeWidth="1.8"/><circle cx="17.2" cy="6.8" r="1.3" fill="#B8326B"/></svg>
              </span>
              <h3>Instagram</h3>
              <p><a href={config.instagram} target="_blank" rel="noopener noreferrer">{config.instagramHandle}</a> — work-in-progress and studio notes.</p>
            </div>
            <div className="contact-card accent-card" {...cardTilt}>
              <h3>What happens next?</h3>
              <ol>
                <li>We read everything personally — no auto-replies pretending otherwise.</li>
                <li>You get a reply within a couple of working days.</li>
                <li>We agree scope, timeline and a clear quotation before any work starts.</li>
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
