/* Calloway Inc. — production server (zero dependencies).
 *
 * Serves the built React app from dist/ with an SPA fallback for app routes,
 * plus two API endpoints:
 *   GET  /api/health   -> { ok: true, ... }
 *   POST /api/contact  -> validates and stores enquiries in SQLite (201)
 *                         or returns field errors (422). Honeypot: `company`.
 *
 * Run:  node server.js        (after `npm run build`)
 * Env:  PORT (default 3000), HOST (default 127.0.0.1), CALLOWAY_DB (path)
 */
import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { dirname, extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { insertContact, countContacts } from './server/database.js';

const rootDir = dirname(fileURLToPath(import.meta.url));
const distDir = join(rootDir, 'dist');
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '127.0.0.1';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

const SERVICES = ['Web Design', 'Graphic Design', 'Branding', 'Other'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY = 64 * 1024;

function sendJson(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(payload),
    'Cache-Control': 'no-store',
  });
  res.end(payload);
}

function readBody(req) {
  return new Promise((resolveBody, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY) {
        reject(Object.assign(new Error('Body too large'), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolveBody(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function validateContact(input) {
  const errors = {};
  const fullName = String(input.full_name ?? '').trim();
  const email = String(input.email ?? '').trim();
  const subject = String(input.subject ?? '').trim();
  const service = String(input.service_required ?? '').trim();
  const description = String(input.project_description ?? '').trim();

  if (!fullName) errors.full_name = 'Please tell us your name.';
  if (!email) errors.email = 'We need an email to reply to.';
  else if (!EMAIL_RE.test(email)) errors.email = 'That email doesn’t look quite right — mind checking it?';
  if (!subject) errors.subject = 'Give your enquiry a short subject.';
  if (!service) errors.service_required = 'Choose the service that fits best.';
  else if (!SERVICES.includes(service)) errors.service_required = 'Please choose a service from the list.';
  if (!description) errors.project_description = 'Tell us a little about the project.';
  else if (description.length < 20) errors.project_description = 'A sentence or two more helps us reply properly (20 characters minimum).';

  return {
    errors,
    contact: {
      full_name: fullName,
      email,
      subject,
      service_required: service,
      project_description: description,
    },
  };
}

async function handleContact(req, res) {
  let raw;
  try {
    raw = await readBody(req);
  } catch (err) {
    sendJson(res, err.status || 400, { ok: false, error: err.message || 'Could not read request body.' });
    return;
  }

  let data;
  try {
    data = raw ? JSON.parse(raw) : {};
  } catch {
    sendJson(res, 400, { ok: false, error: 'Request body must be valid JSON.' });
    return;
  }

  // Honeypot: a filled `company` field means a bot. Accept silently.
  if (String(data.company ?? '').trim()) {
    sendJson(res, 201, { ok: true, id: null });
    return;
  }

  const { errors, contact } = validateContact(data);
  if (Object.keys(errors).length) {
    sendJson(res, 422, { ok: false, errors });
    return;
  }

  try {
    const id = insertContact(contact);
    sendJson(res, 201, { ok: true, id });
  } catch (err) {
    console.error('Failed to store contact:', err);
    sendJson(res, 500, { ok: false, error: 'Sorry — we could not save your message. Please email calloway.np@gmail.com instead.' });
  }
}

function serveFile(res, filePath, urlPath) {
  const ext = extname(filePath).toLowerCase();
  const type = MIME[ext] || 'application/octet-stream';
  const headers = { 'Content-Type': type };
  if (urlPath.startsWith('/assets/')) {
    headers['Cache-Control'] = 'public, max-age=31536000, immutable';
  } else if (ext === '.html') {
    headers['Cache-Control'] = 'no-cache';
  } else {
    headers['Cache-Control'] = 'public, max-age=86400';
  }
  res.writeHead(200, headers);
  createReadStream(filePath).pipe(res);
}

function serveStatic(req, res, urlPath) {
  const decoded = decodeURIComponent(urlPath);
  const candidate = resolve(distDir, '.' + normalize(decoded));
  const inside = candidate === distDir || candidate.startsWith(distDir + sep);

  if (inside && existsSync(candidate)) {
    const stat = statSync(candidate);
    if (stat.isFile()) {
      serveFile(res, candidate, decoded);
      return;
    }
  }

  // SPA fallback: app routes (no file extension) get index.html.
  const hasExtension = extname(decoded);
  const accept = String(req.headers.accept || '');
  if (!hasExtension || accept.includes('text/html')) {
    const indexPath = join(distDir, 'index.html');
    if (existsSync(indexPath)) {
      serveFile(res, indexPath, '/index.html');
      return;
    }
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not found');
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${HOST}:${PORT}`);

  if (url.pathname === '/api/health') {
    if (req.method !== 'GET') return sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
    let contacts = null;
    try { contacts = countContacts(); } catch { contacts = null; }
    return sendJson(res, 200, { ok: true, service: 'calloway-inc', storage: contacts === null ? 'unavailable' : 'sqlite', contacts });
  }

  if (url.pathname === '/api/contact') {
    if (req.method !== 'POST') return sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
    return handleContact(req, res);
  }

  if (url.pathname.startsWith('/api/')) {
    return sendJson(res, 404, { ok: false, error: 'Unknown API route.' });
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8', Allow: 'GET, HEAD' });
    return res.end('Method not allowed');
  }

  return serveStatic(req, res, url.pathname);
});

server.listen(PORT, HOST, () => {
  console.log(`Calloway Inc. serving dist/ at http://${HOST}:${PORT}`);
  if (!existsSync(join(distDir, 'index.html'))) {
    console.warn('Warning: dist/index.html not found — run `npm run build` first.');
  }
});
