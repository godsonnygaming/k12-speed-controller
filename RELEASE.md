# K12 Speed Controller v1.0.0 — Official Release

Production release for the Chrome extension + Vercel + Neon PostgreSQL.

## Production architecture
- Version: `1.0.0`
- Vercel: **three Serverless Functions** — `api/[...path].js`
- Database: Neon PostgreSQL
- Email: Resend
- Runtime: Node.js 26.x
- Admin: `/admin`

All API routes, including authentication and every `/api/admin/*` route, are handled by the same catch-all server entrypoint. No nested `api/auth/*` or `api/admin/*` Vercel function is shipped.

## Included functionality
- Username/email login, persistent sessions and logout
- Password hashing with `scrypt`
- Recovery email verification and password reset
- Premium / License Key management
- Payments, balance top-ups and coupons
- Tasks, rewards and giveaways
- Notifications, including Admin-only notification cleanup
- Community, roles, usage and ranking
- Admin Control Center

## Verification
Run:

```bash
npm run smoke
node scripts/vercel-route-audit.js
```

Both commands must report `PASS` before deployment.

## Vercel environment variables

```text
DATABASE_URL
ADMIN_KEY
RESEND_API_KEY
RESEND_FROM_EMAIL
RESEND_FROM_NAME
```

Production data is stored in Neon. Local `server/data/` runtime files are intentionally excluded from the release package.
