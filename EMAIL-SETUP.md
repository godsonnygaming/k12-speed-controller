# K12 Speed Controller v1.0.0 — Email Recovery Setup

K12 v1.0.0 includes:
- Optional recovery email on registration.
- Add/change recovery email from Account.
- Email verification with a 6-digit code.
- Forgot password using username + verified email.
- Password reset with a 6-digit code.
- Session revocation after a successful password reset.
- Resend timeout/error handling and a 60-second resend cooldown.
- Resend Message ID returned by the API for troubleshooting.

## Resend on Vercel

In **Vercel → Settings → Environment Variables**, add:

```text
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=your-verified-sender@example.com
RESEND_FROM_NAME=K12 Speed Controller
```

For testing, Resend may provide a test sender such as `onboarding@resend.dev` depending on your account. For real branded sending, use a sender/domain that Resend allows your account to send from.

After changing environment variables, redeploy the Vercel project.

## Check configuration

Open:

```text
https://YOUR-DOMAIN/api/email/status
```

A healthy configuration reports `configured: true`. The endpoint never exposes the full API key.

## User flow

1. Register with an email, or open **Tài khoản → Email khôi phục** later.
2. Save the email.
3. Send and confirm the 6-digit verification code.
4. From login, choose **QUÊN MẬT KHẨU?**.
5. Enter username + verified email.
6. Enter the 6-digit code and a new strong password.
7. All existing sessions are invalidated after a successful reset.

## Security

- Passwords use scrypt hashes; plaintext passwords are not stored.
- Verification/reset codes expire after 10 minutes.
- Sending codes has a server-side 60-second cooldown.
- `RESEND_API_KEY` stays server-side and must never be placed in the extension or GitHub.


## Neon note

Email verification and password-reset records are persisted through the same Neon production store. They are not kept in Vercel `/tmp`.
