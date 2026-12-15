/* Pre-flight checks for the Calloway v3 build.
 * Verifies: built output exists, routes serve, API validation works,
 * no prices anywhere in built HTML/JS, responsive CSS rules present,
 * and total on-disk size stays under 21 MB (node_modules excluded by
 * reporting its size separately).
 * Usage: npm run check   (expects `npm run build` first; starts its own
 * server on CHECK_PORT, default 3100) */
import { spawn } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const PORT = Number(process.env.CHECK_PORT || 3100);
const BASE = `http://127.0.0.1:${PORT}`;
const PRICE_RE = /\bNPR\b|\bRs\.?\s*\d|\$\s*\d|€\s*\d|£\s*\d/;

let failures = 0;
const ok = (cond, label) => {
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${label}`);
  if (!cond) failures += 1;
};

function walk(dir, acc = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

function dirSize(dir) {
  if (!existsSync(dir)) return 0;
  return walk(dir).reduce((sum, f) => sum + statSync(f).size, 0);
}

async function waitForHealth(timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${BASE}/api/health`);
      if (res.ok) return true;
    } catch { /* not up yet */ }
    await new Promise((r) => setTimeout(r, 300));
  }
  return false;
}

async function main() {
  ok(existsSync(join(dist, 'index.html')), 'dist/index.html exists (run npm run build first)');

  const server = spawn(process.execPath, ['server.js'], {
    cwd: root,
    env: { ...process.env, PORT: String(PORT), HOST: '127.0.0.1' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let serverLog = '';
  server.stdout.on('data', (d) => { serverLog += d; });
  server.stderr.on('data', (d) => { serverLog += d; });

  try {
    ok(await waitForHealth(), 'server starts and /api/health responds');

    for (const route of ['/', '/about', '/web-design', '/graphic-design', '/contact']) {
      const res = await fetch(BASE + route, { headers: { Accept: 'text/html' } });
      const body = await res.text();
      ok(res.status === 200 && body.includes('id="root"'), `route ${route} serves the app (200)`);
    }

    const missing = await fetch(`${BASE}/no-such-page`, { headers: { Accept: 'text/html' } });
    ok(missing.status === 200, 'unknown app route falls back to index.html (SPA router shows 404)');

    const valid = await fetch(`${BASE}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        full_name: 'Check Bot',
        email: 'check@example.com',
        subject: 'Check enquiry',
        service_required: 'Web Design',
        project_description: 'This is a pre-flight check message, long enough to pass validation.',
      }),
    });
    ok(valid.status === 201, `valid POST /api/contact -> 201 (got ${valid.status})`);

    const invalid = await fetch(`${BASE}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ full_name: '', email: 'nope', subject: '', service_required: 'Banana', project_description: 'short' }),
    });
    const invalidBody = await invalid.json().catch(() => ({}));
    ok(invalid.status === 422 && invalidBody.errors && Object.keys(invalidBody.errors).length >= 4,
      `invalid POST /api/contact -> 422 with field errors (got ${invalid.status})`);

    const honeypot = await fetch(`${BASE}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ full_name: 'Bot', email: 'b@b.co', subject: 'x', service_required: 'Other', project_description: 'spam spam spam spam spam spam', company: 'Spammy Inc' }),
    });
    ok(honeypot.status === 201, `honeypot POST silently accepted (got ${honeypot.status})`);

    // No prices in shipped text assets.
    const textFiles = walk(dist).filter((f) => ['.html', '.js', '.css', '.json', '.txt', '.svg', '.xml'].includes(extname(f).toLowerCase()));
    const priceHits = textFiles.filter((f) => PRICE_RE.test(readFileSync(f, 'utf8')));
    ok(priceHits.length === 0, `no prices in built output (${priceHits.length} files matched: ${priceHits.map((f) => relative(root, f)).join(', ')})`);

    // Responsive rules present in built CSS.
    const cssFiles = walk(dist).filter((f) => extname(f) === '.css');
    const css = cssFiles.map((f) => readFileSync(f, 'utf8')).join('\n');
    for (const needle of ['640px', '900px', '1024px', '1280px']) {
      ok(new RegExp(`@media\\s*\\((?:min-width:\\s*|width>=)${needle}\\)`).test(css), `CSS includes @media (min-width:${needle}) breakpoint`);
    }
    ok(css.includes('prefers-reduced-motion'), 'CSS includes prefers-reduced-motion');

    // Fonts referenced actually shipped.
    const fontRefs = [...css.matchAll(/url\((\/fonts\/[^)]+)\)/g)].map((m) => m[1]);
    const missingFonts = fontRefs.filter((f) => !existsSync(join(dist, f)));
    ok(missingFonts.length === 0, `all ${fontRefs.length} referenced fonts exist in dist/`);

    // Size budget (production footprint: everything except node_modules).
    const all = walk(root).filter((f) => !relative(root, f).startsWith('node_modules'));
    const total = all.reduce((s, f) => s + statSync(f).size, 0);
    const nm = dirSize(join(root, 'node_modules'));
    console.log(`INFO  node_modules: ${(nm / 1024 / 1024).toFixed(2)} MB (excluded from budget)`);
    console.log(`INFO  total without node_modules: ${(total / 1024 / 1024).toFixed(2)} MB`);
    ok(total < 21 * 1024 * 1024, 'total size (excl. node_modules) under 21 MB');
  } finally {
    server.kill();
    if (failures && serverLog) console.log('--- server log ---\n' + serverLog);
  }

  console.log(failures ? `\n${failures} check(s) FAILED` : '\nAll checks passed.');
  process.exit(failures ? 1 : 0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
