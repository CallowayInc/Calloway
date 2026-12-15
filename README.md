# Calloway Inc. — website v3

A dynamic, mobile-first React site for **Calloway Inc.**, a creative studio for
web and graphic design. Warm ivory, deep charcoal and orchid pink; Archivo +
Fraunces italic + Inter, all self-hosted.

## Run it

```powershell
cd "C:\Users\pc\Downloads\-y-y--\CALL0WAY"
npm.cmd install        # first time only (npm.cmd avoids PowerShell execution policy)
npm.cmd run build      # builds dist/
node server.js         # production server
```

Then open **http://127.0.0.1:3000**. Stop with `Ctrl+C`.

Development (hot reload, form proxies to the server on :3000):

```powershell
node server.js         # terminal 1 (API + SQLite)
npm.cmd run dev        # terminal 2 -> http://127.0.0.1:5173
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Home — animated hero, craft showcase, featured work, process, CTA |
| `/about` | About — studio, principles, services |
| `/web-design` | Web services, browser-mock portfolio, packages, FAQ |
| `/graphic-design` | Graphic portfolio with category filters + detail dialog |
| `/contact` | Enquiry form (Web Design / Graphic Design / Branding / Other) |

Clean URLs, SPA fallback, per-page titles/meta, inline 404. No prices anywhere —
quotations are prepared individually after a conversation.

## Contact form

- **With Formspree:** copy `.env.example` to `.env`, set
  `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/...`, rebuild. See
  `FORMSPREE_SETUP.md`.
- **Without:** enquiries save to SQLite (`database/calloway.db`, table
  `contacts`) via `POST /api/contact` (201 on success, 422 with field errors).
  The form tells the visitor honestly that this build stores locally. Reset
  with `npm.cmd run db:init`.

Both paths validate client- and server-side and include a `company` honeypot.

## Checks

```powershell
npm.cmd run check
```

`scripts/check.mjs` builds nothing itself — run `npm.cmd run build` first. It
starts the server on port 3100 and verifies routes, API behaviour, the
no-prices rule, responsive CSS breakpoints, shipped fonts, and the <21 MB
size budget (excluding `node_modules`).

## Size

Production footprint (source + `dist/`, excluding `node_modules`) is a few MB —
well under the 21 MB budget. `node_modules` (~60+ MB) is a development
artefact; delete it from the shipped folder if handing the project over.

## Fonts & logo

- Fonts: self-hosted `.woff2` in `public/fonts/` (Archivo 500–800, Inter
  400–700, Fraunces Italic 500/600). No external requests.
- Logo: the original artwork (`public/callowaylogo.png`) is never redrawn.
  Transparent derivatives (`logo-mark.png`, `logo-mark-white.png`, favicons)
  are chroma-keyed crops so the mark blends into ivory/white/dark backgrounds.

## Stack

React 19 + Vite 8 (client) · zero-dependency Node ≥22.5 server with built-in
`node:sqlite`. No other runtime dependencies.
