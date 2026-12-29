-- K12 Speed Controller v1.0.0
-- Neon PostgreSQL production state store.
-- Run this once in Neon SQL Editor.
-- The API also creates this table automatically on first request.

CREATE TABLE IF NOT EXISTS k12_state (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_k12_state_updated_at
  ON k12_state (updated_at DESC);

-- Optional sanity check:
-- SELECT key, jsonb_typeof(value) AS value_type, updated_at
-- FROM k12_state
-- ORDER BY key;
