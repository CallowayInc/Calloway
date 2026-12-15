/* Central site configuration.
 *
 * FORMSPREE: set VITE_FORMSPREE_ENDPOINT in a `.env` file (see
 * .env.example) to your real endpoint, e.g.
 *   VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/abcdwxyz
 * While it is empty, the contact form saves enquiries to the local
 * SQLite database via POST /api/contact and says so honestly.
 * Full walkthrough: FORMSPREE_SETUP.md — never invent an endpoint.
 */
const config = {
  formspreeEndpoint: (import.meta.env.VITE_FORMSPREE_ENDPOINT || '').trim(),
  email: 'calloway.np@gmail.com',
  instagram: 'https://www.instagram.com/calloway.inc/',
  instagramHandle: '@calloway.inc',
};

export default config;
