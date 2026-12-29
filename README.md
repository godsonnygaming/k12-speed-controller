# K12 Speed Controller — v1.0.0

> Official Release • Chrome Extension + Vercel + Neon PostgreSQL • Created by SonnyGaming

K12 Speed Controller v1.0.0 is the complete Chrome extension and API release. The extension keeps the existing video controls, study scanner, account, Premium, rewards, giveaways, community, ranking and Admin Control Center.

## Production architecture

```text
Chrome Extension
      │
      ▼
Vercel — 1 Serverless Function
      │
      ├── Authentication / Sessions
      ├── Premium / Licenses
      ├── Payments / Top-up / Redeem
      ├── Tasks / Rewards / Giveaways
      ├── Community / Notifications
      └── Admin API
      │
      ▼
Neon PostgreSQL — persistent production storage
```

**Production storage is Neon.** The Vercel runtime filesystem is not used as the production database. JSON files under `server/data/` are intentionally not shipped with real user data or secrets.

## What's included

### Extension
- K12Online video speed controls up to 6×.
- Play/pause, seek, volume, mute, PiP/fullscreen and next-video controls where supported.
- Visible-page study scanner.
- Vietnamese / English.
- Light / Dark / Auto theme.
- Motion controls.
- Professional login / registration UI.
- Recovery email and verification flow.
- Forgot-password flow.
- Premium / License Key activation.
- Premium purchase and balance flows.
- Tasks, rewards and giveaways.
- Notifications.
- Community and public ranking.
- Production Vercel server configured by default.

### Backend
- One Vercel Serverless Function.
- Neon PostgreSQL persistence.
- Account registration/login/logout.
- Password hashing with Node `scrypt`.
- Session persistence.
- Recovery email verification.
- Password reset with expiring codes.
- Usage heartbeat and ranking.
- Roles and Premium state.
- Licenses.
- Top-ups and balance transactions.
- Redeem codes and coupons.
- Payment requests.
- Tasks and reward requests.
- Giveaways and entries.
- Community and reports.
- Notifications.
- Admin Control Center.
- Resend email delivery.

## Neon setup

### 1. Create Neon project

Recommended region for users in Vietnam:

```text
AWS Asia Pacific 1 (Singapore)
```

### 2. Create the schema

Open **Neon → SQL Editor** and run:

```text
database/schema.sql
```

The API also creates `k12_state` automatically, but running the schema manually first is recommended.

### 3. Get the connection string

In Neon:

**Connect → Postgres database → Connection string**

Copy the connection string without exposing it publicly.

### 4. Add Vercel environment variables

In:

**Vercel → Project → Settings → Environment Variables**

Add:

```text
DATABASE_URL=your-neon-connection-string
ADMIN_KEY=your-long-random-admin-secret
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=your-verified-sender
RESEND_FROM_NAME=K12 Speed Controller
```

Use **Production** at minimum. Preview/Development can also be enabled when needed.

### 5. Redeploy

After changing environment variables, create a new Vercel deployment/redeploy.

## Vercel configuration

Recommended:

| Setting | Value |
|---|---|
| Framework | Other |
| Root Directory | `.` |
| Build Command | Default / empty |
| Output Directory | Default / empty |
| Node.js | `26.x` |

`vercel.json` routes all `/api/*` requests through `api/[...path].js`, keeping the deployment at three Serverless Functions.

## Production checks

Health:

```text
https://k12-speed-controller.vercel.app/api/health
```

A healthy Neon deployment should report:

```json
{
  "ok": true,
  "version": "1.0.0",
  "storage": "neon"
}
```

Email:

```text
https://k12-speed-controller.vercel.app/api/email/status
```

Admin:

```text
https://k12-speed-controller.vercel.app/admin
```

## Verify data is actually in Neon

After registering a test account, open Neon SQL Editor:

```sql
SELECT key, updated_at
FROM k12_state
ORDER BY updated_at DESC;
```

The `users` collection should contain the account.

To inspect users:

```sql
SELECT
  jsonb_array_elements(value)->>'username' AS username,
  jsonb_array_elements(value)->>'role' AS role
FROM k12_state
WHERE key = 'users';
```

Do not publish the database connection string.

## Local development

Requirements:

- Node.js 26.x
- Chrome / Chromium

Install:

```bash
npm install
```

Start:

```bash
npm start
```

Health:

```text
http://localhost:8787/api/health
```

Without `DATABASE_URL`, local development uses the local JSON runtime store. **Vercel production requires `DATABASE_URL` and will refuse to run as a `/tmp` database.**

To test locally against Neon, set `DATABASE_URL` in your local environment before starting the server.

## Smoke test

Run:

```bash
npm run smoke
```

Expected:

```text
K12 smoke test: PASS
```

## Extension installation

1. Open `chrome://extensions`.
2. Enable Developer mode.
3. Select **Load unpacked**.
4. Choose the repository root.
5. Open K12 Speed Controller.

The extension is already configured with:

```text
https://k12-speed-controller.vercel.app
```

as its production server.

## Security

- Never commit `DATABASE_URL`.
- Never commit `RESEND_API_KEY`.
- Never commit the real `ADMIN_KEY`.
- Passwords are stored as scrypt hashes, not plaintext.
- Recovery and verification codes expire.
- Existing sessions are revoked after a successful password reset.
- Email endpoints have server-side cooldown protection.
- Production database state is stored in Neon rather than Vercel `/tmp`.

## Release

**K12 Speed Controller v1.0.0 — Neon Production Release**

The version remains `1.0.0` in the extension manifest, package metadata and API health response.

### Neon production note
The production API uses Neon as the primary persistent store. `k12_state` is refreshed at the beginning of each request so login and Admin user lists do not depend on a stale Vercel function instance cache. Existing Neon data is preserved.


## Official v1.0.0 Release
This is the official production release. User UI controls and one-click theme switching are polished and Neon/Vercel remains the production storage architecture.
