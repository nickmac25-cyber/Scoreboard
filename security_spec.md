# GamePlan Firestore Security Specification (Phase 0)

## 1. Data Invariants
1. **Owner-Only Account Isolation**: Every document in `/users/{userId}`, `/users/{userId}/profiles/{profileId}`, and `/users/{userId}/profiles/{profileId}/bets/{betId}` belongs strictly to the verified authenticated user whose `request.auth.uid == userId` (`email_verified == true`).
2. **No PII Stored in Firestore**: No `email`, `phone`, or `address` fields exist in any Firestore document.
3. **Master Gate Parent Integrity**: A `UserProfile` cannot be created or accessed without an existing parent `UserAccount` owned by `request.auth.uid`; a `LoggedPlay` cannot be created or accessed without an existing parent `UserProfile` owned by `request.auth.uid`.
4. **Strict Key & Size Boundaries**: Shadow/ghost fields, unbounded lists, oversized strings, and non-matching path IDs are rejected on both create and update.
5. **Server Timestamp Integrity**: `createdAt` must equal `request.time` on create and remain immutable on update; `updatedAt` must equal `request.time` on create and update.
6. **Terminal Outcome Protection on Plays**: Once a `LoggedPlay` transitions from `pending` to `win`, `loss`, or `push`, its status cannot be mutated in-place (owner can delete and log a corrected entry).

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated Account Read**: Read `/users/uidA` when `request.auth == null` -> `PERMISSION_DENIED`.
2. **Unverified Email Write**: Create `/users/uidA` with `request.auth.token.email_verified == false` -> `PERMISSION_DENIED`.
3. **Cross-User Identity Spoofing**: Authenticated `uidB` writes `/users/uidA` with `ownerId: "uidB"` -> `PERMISSION_DENIED`.
4. **Shadow Field Injection on Account**: Create `/users/uidA` containing extra `isAdmin: true` -> `PERMISSION_DENIED`.
5. **Client Timestamp Forgery**: Create `/users/uidA` with `createdAt: Timestamp(2020-01-01)` -> `PERMISSION_DENIED`.
6. **Immutable `createdAt` Mutation**: Update `/users/uidA` changing `createdAt` -> `PERMISSION_DENIED`.
7. **ID Poisoning**: Create `/users/uidA/profiles/../../bad!id` -> `PERMISSION_DENIED`.
8. **Orphaned Profile Without Parent Account**: Create `/users/uidA/profiles/user-1` before `/users/uidA` exists -> `PERMISSION_DENIED`.
9. **Oversized Array Exhaustion**: Update `/users/uidA/profiles/user-1` with `favorites` length > 50 or invalid `sportOrder` -> `PERMISSION_DENIED`.
10. **Invalid Enum Poisoning**: Update `/users/uidA/profiles/user-1` with `mobileCardMode: "giant"` or `density: true` -> `PERMISSION_DENIED`.
11. **Blanket Collection Scraping**: List `/users/uidA/profiles` as `uidB` -> `PERMISSION_DENIED`.
12. **Terminal State Overwrite**: Update `/users/uidA/profiles/user-1/bets/bet-1` changing `status` from `"win"` to `"loss"` -> `PERMISSION_DENIED`.
