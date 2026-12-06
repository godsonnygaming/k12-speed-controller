# K12 Speed Controller v1.0.0 — OFFICIAL NEON RELEASE

Official production release for Chrome Extension + Vercel + Neon PostgreSQL.

## Production
- Version: `1.0.0`
- Vercel: single Serverless Function (`api/index.js`)
- Database: Neon PostgreSQL
- Region: AWS Asia Pacific 1 (Singapore)
- Email: Resend
- Runtime: Node.js 26.x

## Required Vercel environment variables

```text
DATABASE_URL
ADMIN_KEY
RESEND_API_KEY
RESEND_FROM_EMAIL
RESEND_FROM_NAME
```

## Database

Run:

```text
database/schema.sql
```

in the Neon SQL Editor.

The production API stores application state in Neon. It does not rely on Vercel `/tmp` for persistent user data.

## Verification

```text
GET /api/health
GET /api/email/status
GET /admin
```

A production health response should contain:

```json
{
  "ok": true,
  "version": "1.0.0",
  "storage": "neon"
}
```
## v1.0.0 Neon Production Fix — 2026-12-06

- Fixed stale in-memory Neon state across Vercel warm Serverless Function instances.
- The API now refreshes `k12_state` from Neon at the start of every request.
- Neon writes snapshot JSON before queueing the database write to avoid mutable-reference races.
- Login now consistently reads the latest user/password record from Neon.
- Admin user listing now consistently sees newly registered users.
- Version remains `1.0.0`; no database reset or schema re-run is required.

## v1.0.0 Notifications Auto Sync Patch
- Remote account changes are checked every 5 seconds while the extension popup is open.
- Premium grants, balance changes, role changes, and Premium expiry updates can immediately surface a floating notification.
- Server notifications are also refreshed every 5 seconds.
- Existing Neon/Vercel storage and schema are unchanged.

## v1.0.0 Official Final Release

This package is the official v1.0.0 production release.

### Final UI polish
- One-click Light/Dark theme toggle from the header.
- Theme control no longer cycles through System on the header button; System remains available in Settings.
- Fixed theme click hit-area/overlay behavior.
- Polished user buttons, tabs, cards, authentication controls and focus states.
- Improved password eye-button alignment and touch target.
- Kept Neon + Vercel production storage and the existing notification autosync.
