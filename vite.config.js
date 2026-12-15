import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// React app (src/) built to dist/. Production server (server.js) serves
// dist/ plus the /api/contact SQLite endpoint. In dev, Vite proxies /api
// to that server so the local form flow works on :5173 too (start
// `node server.js` alongside `npm run dev`; Formspree needs no server).
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: { '/api': 'http://127.0.0.1:3000' },
  },
});
