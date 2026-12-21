# Security Spec — Lapak Gama & Abil Admin Catalog

## Data Invariants
1. **Public Read, Admin-Only Write (`products`)**: Anyone can read `/products/{productId}` (public pricelist containing zero PII), but only a **verified** admin (`request.auth.token.email_verified == true` and email in `['lalagamaa77@gmail.com', 'sagamap.15@gmail.com']`, or present in `/admins/{uid}`) may create, update, or delete products.
2. **No Self-Assigned Admin (`admins`)**: Client SDK writes (`create`, `update`, `delete`) to `/admins/{adminUid}` are strictly denied (`if false`).
3. **Immutable Identity & Timestamps**: On `create`, `id == productId`, `createdAt == request.time`, `updatedAt == request.time`, and `updatedBy == request.auth.uid`. On `update`, `id` and `createdAt` must remain unchanged, and `updatedAt == request.time`.
4. **Strict Schema & Bounds**: No extra/shadow fields allowed (`hasOnly`). Strings, hex colors, category enum, `sortOrder`, and `packages` array (`1..20` entries, numeric prices `0..10000000`) are strictly validated.

## Dirty Dozen Payloads (Must All Return `PERMISSION_DENIED`)
1. Unauthenticated `create` on `/products/netflix` -> denied (`!isSignedIn()`).
2. Non-admin verified user `create` on `/products/hacked` -> denied (`!isAdmin()`).
3. Email spoofing: user with `email: 'lalagamaa77@gmail.com'` and `email_verified: false` -> denied (`!isVerified()`).
4. Self-privilege escalation: `setDoc('/admins/attackerUid', { uid: 'attackerUid' })` -> denied (`allow write: if false`).
5. Shadow field on `create`: valid product plus `{ isFeatured: true }` -> denied (`hasOnly`).
6. Value poisoning on `update`: `{ name: 'x'.repeat(500) }` -> denied (`isValidProduct`).
7. Invalid category enum: `{ category: 'Malware' }` -> denied (`category in [...]`).
8. Negative price: `{ packages: [{ id: 'p1', label: '1b', price: -5000 }] }` -> denied (`price >= 0`).
9. Empty packages array: `{ packages: [] }` -> denied (`packages.size() >= 1`).
10. Over-sized packages array (25 items) -> denied (`packages.size() <= 20`).
11. Poisoned document ID (`products/${'a'.repeat(200)}`) or invalid chars (`products/bad$id`) -> denied (`isValidId`).
12. Tampered `createdAt` or `updatedBy` on `update` -> denied (`createdAt == existing().createdAt`, `updatedBy == request.auth.uid`).

## Red Team Audit Summary
- **Identity Spoofing**: Closed via `updatedBy == request.auth.uid` and `email_verified == true`.
- **Shadow Update / Value Poisoning**: Closed via `isValidProduct(incoming())` running on both `create` and `update`, plus strict `affectedKeys().hasOnly(...)` on `update`.
- **PII Isolation**: `/products` stores zero PII; `/admins` restricts `get` to `request.auth.uid == adminUid || isAdmin()` and denies `list`.
- **Denial of Wallet Guard**: Evaluation order is Auth -> Static Validation (`isValidId`, `isValidProduct`) -> Admin DB check.
