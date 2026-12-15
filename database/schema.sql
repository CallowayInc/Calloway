CREATE TABLE IF NOT EXISTS contacts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  service_required TEXT NOT NULL,
  project_description TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
