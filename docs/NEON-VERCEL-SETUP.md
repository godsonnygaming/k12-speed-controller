# Neon + Vercel Setup — K12 Speed Controller v1.0.0

## 1. Neon

Create the Neon project with:

- AWS
- AWS Asia Pacific 1 (Singapore)
- Postgres database ON
- Other Neon services are not required for this release

Open **SQL Editor** and run:

```text
database/schema.sql
```

Then open **Connect → Postgres database** and copy the connection string.

## 2. Vercel

Open:

**Project → Settings → Environment Variables**

Add:

```text
DATABASE_URL
ADMIN_KEY
RESEND_API_KEY
RESEND_FROM_EMAIL
RESEND_FROM_NAME
```

For the production deployment, `DATABASE_URL` is mandatory.

## 3. Deploy

Push the complete repository to GitHub.

Vercel should use:

```text
Root Directory: .
Node.js: 26.x
Framework: Other
```

No separate API route files are needed. `api/[...path].js` is the single entrypoint.

## 4. Verify

Open:

```text
https://k12-speed-controller.vercel.app/api/health
```

Expected:

```json
{
  "ok": true,
  "version": "1.0.0",
  "storage": "neon"
}
```

Then:

```text
https://k12-speed-controller.vercel.app/api/email/status
```

Finally:

```text
https://k12-speed-controller.vercel.app/admin
```

## 5. Verify persistence

Register a test account from the extension, then run in Neon SQL Editor:

```sql
SELECT key, updated_at
FROM k12_state
ORDER BY updated_at DESC;
```

To inspect registered users:

```sql
SELECT jsonb_array_elements(value) AS user_record
FROM k12_state
WHERE key = 'users';
```

The account should remain after a new Vercel deployment.

## Security

Never put `DATABASE_URL`, `RESEND_API_KEY`, or `ADMIN_KEY` in the extension, GitHub source, or screenshots.
