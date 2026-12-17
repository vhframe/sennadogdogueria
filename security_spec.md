# Security Specification — Senna Dog Dogueria

## 1. Data Invariants
1. **Public Read Scope**: Only `site_config/main` may be read publicly without authentication so customers opening the Instagram bio link can view the menu, WhatsApp links, address, and branding. Listing `site_config` or reading any other `configId` is forbidden.
2. **Admin-Only Mutations**: Only verified administrators (`request.auth.token.email == 'vitormtascript@gmail.com' && request.auth.token.email_verified == true` or a verified user present in `/admins/{uid}`) may create or update `site_config/main`.
3. **No Self-Privilege Escalation**: Unauthenticated or non-admin users cannot write to `/admins/{uid}`.
4. **Strict Schema & Bounds**: All strings, arrays (`galleryImages.size() <= 6`), phone regexes (`^[0-9]{10,15}$`), booleans, `updatedBy == request.auth.uid`, and `updatedAt == request.time` are strictly validated on every create and update.
5. **No Deletes on Config**: `site_config/main` cannot be deleted by clients.

## 2. Dirty Dozen Payloads (Must Return `PERMISSION_DENIED`)
1. Unauthenticated write to `site_config/main`.
2. Authenticated non-admin write to `site_config/main`.
3. Spoofed admin email with `email_verified == false` writing to `site_config/main`.
4. Shadow update adding an undeclared ghost field (`isVerified: true`) to `site_config/main`.
5. Identity spoofing setting `updatedBy` to another user's UID.
6. Client-forged timestamp setting `updatedAt` to a static past date instead of `request.time`.
7. Resource exhaustion sending `heroTitle` > 140 characters.
8. Array overflow sending 7+ entries in `galleryImages`.
9. Malformed WhatsApp number (`whatsapp1Number: "abc-123"`) failing `^[0-9]{10,15}$`.
10. Type poisoning setting `showMenuButton` to `"true"` (string instead of boolean).
11. ID poisoning writing to `site_config/../../evil` or an invalid ID > 128 chars.
12. Privilege escalation where a non-admin creates `/admins/{selfUid}` with `role: "admin"`.
