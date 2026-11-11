CREATE TABLE IF NOT EXISTS submissions (
  id          TEXT PRIMARY KEY,
  name        TEXT NOT NULL,
  property    TEXT NOT NULL,
  type        TEXT,
  rooms       INTEGER,
  email       TEXT NOT NULL,
  message     TEXT,
  ip          TEXT,
  created_at  TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_submissions_created_at ON submissions (created_at);
CREATE INDEX IF NOT EXISTS idx_submissions_ip ON submissions (ip);
