# K12 v1.0.0 Server

`server/server.js` is the shared HTTP handler used locally and by the Vercel API entrypoint.

## Production storage

When `DATABASE_URL` is present, `server/neon-store.js` stores the application state in Neon PostgreSQL.

On Vercel, `DATABASE_URL` is required. The API intentionally does not fall back to `/tmp` as a production database.

The state table is:

```text
k12_state
```

with:

- `key` — collection name
- `value` — JSONB application state
- `updated_at` — last persisted update

## Local

Without `DATABASE_URL`, local development uses `server/data/` as a development-only store.

Start:

```bash
npm start
```

Health:

```text
http://localhost:8787/api/health
```

Admin:

```text
http://localhost:8787/admin
```

## Environment

```text
PORT=8787
DATABASE_URL=...
ADMIN_KEY=...
RESEND_API_KEY=...
RESEND_FROM_EMAIL=...
RESEND_FROM_NAME=K12 Speed Controller
```

Never commit real secrets.
