# Receiving enquiries by email with Formspree

The contact form works two ways:

1. **Formspree set** → submissions POST to your Formspree endpoint and land in
   your inbox.
2. **Formspree empty** → submissions save to the local SQLite database
   (`database/calloway.db`) via the built-in server, and the form tells the
   visitor that honestly.

To switch on email delivery:

1. Create a free form at <https://formspree.io> and copy its endpoint. It looks
   like `https://formspree.io/f/abcdwxyz`. (Use your real endpoint — never a
   guessed or placeholder one; an invalid endpoint would silently lose mail.)
2. In the project folder, copy `.env.example` to `.env` and set:

   ```
   VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/abcdwxyz
   ```

3. Rebuild so Vite bakes the endpoint into the client bundle:

   ```powershell
   npm.cmd run build
   ```

4. Restart the server (`node server.js`). No server change needed — when the
   endpoint is present the browser posts straight to Formspree.

Notes:

- Field names already match the form: `full_name`, `email`, `subject`,
  `service_required`, `project_description`, plus the `company` honeypot
  (Formspree ignores honeypot-style fields; bots that fill it still get
  accepted by the fallback server path only when Formspree is unset).
- To return to local-only storage, blank the variable in `.env` and rebuild.
- Local submissions can be inspected/reset with any SQLite viewer, or reset
  empty with `npm.cmd run db:init`.
