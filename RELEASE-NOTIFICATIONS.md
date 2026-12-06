# v1.0.0 Notification UX

- Unread notification count is shown on the bell badge.
- Opening Notifications marks the currently loaded notifications as read.
- New server notifications detected by the 5-second sync trigger a floating popup.
- Admin balance credits now target the authenticated user by user ID.
- Admin role/premium/status changes create targeted notifications for that user.
- No database migration is required; the existing `k12_state` schema remains compatible.

## Notification UX final patch
- Notification popup now appears for newly-created notifications after the first successful sync.
- Notification button is single-click and stops duplicate event handling.
- Unread badge uses a compact red counter with pulse animation and `99+` cap.
- Existing notifications are not replayed as popups on initial startup.
