/**
 * Dirty Dozen Security Rules Verification Reference
 * Documents the 12 adversarial payloads that firestore.rules rejects with PERMISSION_DENIED.
 */

export const DIRTY_DOZEN_CASES = [
  '1. Unauthenticated write to site_config/main -> DENIED (isAdmin requires verified auth)',
  '2. Authenticated non-admin write to site_config/main -> DENIED (email mismatch & not in /admins)',
  '3. Unverified email spoof of admin email -> DENIED (email_verified == true enforced)',
  '4. Shadow update adding ghost field isVerified -> DENIED (keys().hasOnly & affectedKeys().hasOnly)',
  '5. Identity spoofing updatedBy != auth.uid -> DENIED (updatedBy == request.auth.uid)',
  '6. Forged updatedAt != request.time -> DENIED (updatedAt == request.time)',
  '7. Resource exhaustion heroTitle > 140 chars -> DENIED (isValidString bounds)',
  '8. Array overflow galleryImages > 6 items -> DENIED (galleryImages.size() <= 6)',
  '9. Malformed phone whatsapp1Number -> DENIED (regex ^[0-9]{10,15}$)',
  '10. Type poisoning showMenuButton as string -> DENIED (is bool check)',
  '11. Invalid configId != main -> DENIED (configId == "main" & isValidId)',
  '12. Self-elevation creating /admins/{uid} -> DENIED (requires existing isAdmin())',
];
