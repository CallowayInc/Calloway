/* Reset/create the SQLite database from database/schema.sql.
 * Usage: node server/init-db.js   (also: npm run db:init) */
import { initDb, DB_PATH } from './database.js';

initDb();
console.log(`Database initialised at ${DB_PATH}`);
