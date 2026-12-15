/* SQLite access via Node's built-in node:sqlite (Node >= 22.5).
 * No npm dependencies: the production server stays zero-dependency. */
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync, readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = join(dirname(fileURLToPath(import.meta.url)), '..');
export const DB_PATH = process.env.CALLOWAY_DB || join(rootDir, 'database', 'calloway.db');
const SCHEMA_PATH = join(rootDir, 'database', 'schema.sql');

let db = null;

export function getDb() {
  if (db) return db;
  mkdirSync(dirname(DB_PATH), { recursive: true });
  db = new DatabaseSync(DB_PATH);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec(readFileSync(SCHEMA_PATH, 'utf8'));
  return db;
}

export function initDb() {
  const database = getDb();
  database.exec(readFileSync(SCHEMA_PATH, 'utf8'));
  return database;
}

export function insertContact(contact) {
  const database = getDb();
  const stmt = database.prepare(
    `INSERT INTO contacts (full_name, email, subject, service_required, project_description)
     VALUES (?, ?, ?, ?, ?)`,
  );
  const info = stmt.run(
    contact.full_name,
    contact.email,
    contact.subject,
    contact.service_required,
    contact.project_description,
  );
  return Number(info.lastInsertRowid);
}

export function countContacts() {
  const database = getDb();
  const row = database.prepare('SELECT COUNT(*) AS n FROM contacts').get();
  return Number(row.n);
}

export function dbExists() {
  return existsSync(DB_PATH);
}
