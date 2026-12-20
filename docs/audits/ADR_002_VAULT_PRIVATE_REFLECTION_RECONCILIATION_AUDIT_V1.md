# ADR-002 — Vault and Private Reflection Reconciliation Audit

**Status:** Technical audit / proposal only — no implementation or ADR change authorized by this document  
**Audit date:** 2026-12-20  
**Baseline:** `main` at `27c3a8e52bed1c3cbd6b7d0be23a6a88f3674394`  
**Decision under review:** `docs/architecture/decisions/ADR-002-private-reflection-and-vault-boundary.md` (blob `92682357e610272d44e648f75ba853c5b352bf1d`)

## 1. Executive finding

The current Day 001 Mobile implementation persists encrypted private reflection to the remote Vault during the sealing flow, before the identity, device/key lifecycle, and recovery gates required by ADR-002 have been demonstrated as complete. This is a conflict with the accepted ADR, even though the inspected path encrypts the text before calling the persistence adapter.

The Web Day 001 implementation is materially different: its reflection fields remain in page state, are not included in the completion Evidence, and are not persisted by the inspected seal path. The Web UI explicitly warns that the text is memory-only and may be lost when the page closes or reloads.

The two clients also have different completion gates: Mobile requires non-empty mirror text; Web does not. This creates an unnecessary platform-specific requirement for entering private content.

**Recommended disposition:** preserve ADR-002 unchanged; reconcile the Day 001 clients toward optional, ephemeral reflection and disable the Mobile remote write in this journey until all ADR gates have evidence and formal approval. This document does not implement that recommendation.

## 2. Scope and evidence standard

This is a source-level review of the current GitHub `main` files listed below. It is not a live database, deployed application, device, browser-profile, penetration, or end-to-end recovery test. A code path demonstrates what the inspected source is written to do; it does not prove production deployment or backend policy.

Reviewed source:

- `apps/mobile/src/features/kether/Day001GoldenV2Mobile.tsx`, blob `0202fbffc256cd176c64400d38737b895082106e`.
- `apps/web/app/day-001/Day001GoldenV2Web.tsx`, blob `a8891cedef21f4c1d9176a690bb60e97e41e9739`.
- `apps/mobile/src/features/vault/vault-crypto.ts`, blob `5a2c422b28bc7879955a635eeb13337d3a8d15f6`.
- `packages/supabase-client/src/vault.ts` (reviewed in the preceding Vault adapter audit).
- ADR-002, full current text.

No Supabase remote project, external service, device, or production runtime was accessed. No tests were executed in this audit.

## 3. ADR-002 requirements

ADR-002 was accepted on 2026-12-18. Its controlling requirements include:

1. Do not persist private reflection until anonymous local identity, encryption, and recovery gates are satisfied.
2. Do not invent or derive an unstable identifier merely to satisfy the Vault `userId` contract.
3. Define device enrollment and key lifecycle, including additional devices, profile changes, data clearing, device/key loss, rotation, and deletion.
4. Until recovery is designed, implemented, and tested, explain that loss of the relevant device/profile key may make ciphertext unrecoverable.
5. Encrypt client-side before any permitted persistent write; never put plaintext into generic progress storage, telemetry, analytics, public repositories, or agent/external-AI boundaries.
6. Any future remote sync is separate, optional, explicit opt-in, and disabled by default.
7. Before the gates pass, reflection must remain ephemeral with a clear warning; the ADR prefers omitting the field from the first technical slice over making a misleading privacy promise.
8. Do not send private reflection to HNK Agents or external AI in the MVP.

The ADR's historical Context section says the Day 001 UI did not activate the Vault persistence path for transient text fields. That statement no longer describes the inspected current Mobile seal path. This audit records the implementation/decision drift; it does not rewrite the ADR or reinterpret its accepted requirements.

## 4. Implementation comparison

| Control | Mobile Day 001 | Web Day 001 | Assessment |
|---|---|---|---|
| Reflection fields | `intention`, `mirror`, and distractions held in component state | Same general user-entered reflection pattern in component state | Both collect private prose |
| Encryption in Day 001 seal path | Calls `encryptVaultText()` before persistence | Does not encrypt or persist reflection in the seal path | Different storage boundary |
| Persistent write | Calls `saveEncryptedVaultEntry()` and receives a Vault entry ID | No Vault write in the inspected `seal()` function | Mobile conflicts with current ADR gate |
| Completion Evidence | Sends `vaultEntryRef` in Boaz and Soul Mirror | Sends `soulMirror: {}`; no reflection text or Vault reference | Web avoids private content in Evidence |
| Reflection required to seal | `canSeal` requires `mirror.trim()` | `canSeal` does not require mirror text | Inconsistent and unnecessary Mobile requirement |
| User warning | The inspected Mobile mirror screen and seal path need a clear ephemeral-vs-persisted statement aligned with actual behavior | Explicitly says text remains in page memory and can be lost on close/reload | Web warning is more accurate for its current behavior |

### 4.1 Mobile write path

In `Day001GoldenV2Mobile.tsx`, `seal()` builds a private payload containing the intention, mirror, distractions, and meaning anchor. It calls `encryptVaultText({ userId, day: 1, kind: 'journal', plaintext })`, then `saveEncryptedVaultEntry(auth.client, { day: 1, payload: privatePayload })`. The returned ID is passed as `vaultEntryRef` in both Boaz and Soul Mirror Evidence.

This establishes that the inspected Mobile code writes ciphertext through the Vault adapter. It does **not** establish that the ADR's identity, recovery, explicit remote-sync consent, or lifecycle gates have passed.

The Mobile `canSeal` predicate also includes `mirror.trim()`, making prose mandatory for completion. This differs from Web.

### 4.2 Web behavior

In `Day001GoldenV2Web.tsx`, `seal()` calls `sealDay001V2()` with operational Evidence and `soulMirror: {}`. The reflection text is not passed to that RPC in the inspected path. The mirror screen says the fields are optional, remain in browser memory, are not sent to the server, and may be lost on close/reload.

This is aligned with the ADR's interim ephemeral posture, subject to runtime verification outside this source review.

## 5. Cryptographic implementation observations

The inspected Mobile `vault-crypto.ts` provides:

- AES-256-GCM encryption/decryption through Expo Crypto;
- a 12-byte nonce and 16-byte GCM tag;
- AAD containing schema, user, day, and entry kind;
- SHA-256 checksum over nonce, ciphertext, and AAD;
- a per-user key stored through Expo SecureStore;
- SecureStore accessibility configured as `WHEN_UNLOCKED_THIS_DEVICE_ONLY`;
- a decryption path that fails with `vault_key_not_found` if the local key is absent.

These are meaningful cryptographic building blocks. They are not equivalent to a tested recovery lifecycle.

The key is device-bound in the inspected implementation. If the key is lost while ciphertext remains remotely stored, this implementation's decrypt path cannot recover the plaintext without that key or a separately implemented recovery mechanism. No such end-to-end recovery flow was demonstrated in this audit.

The AAD binds the encrypted payload to the supplied user/day/kind values cryptographically. That alone does not prove that the backend validates the referenced Vault record's owner, day, purpose, existence, and relationship to the completion session. Those are separate server-side authorization and integrity requirements.

## 6. Requirement-to-evidence matrix

| ADR requirement | Current evidence | Finding |
|---|---|---|
| Anonymous local principal defined, stable, collision-resistant, mapped to Vault | Mobile passes authenticated `auth.userId` into encryption; a complete anonymous-local-principal lifecycle was not demonstrated | Open / not established |
| Device enrollment and key lifecycle documented and implemented | Device SecureStore key creation/read/delete exists; multi-device, profile reset, rotation, and full deletion lifecycle not demonstrated | Partial |
| Recovery design operational and tested | Missing local key causes `vault_key_not_found`; no end-to-end recovery evidence found in this review | Gate not met |
| Client-side encryption before permitted persistence | Mobile encrypts before adapter write | Mechanism present; does not waive other gates |
| No private prose in progress RPC / telemetry / agents | Day 001 Web RPC omits prose; Mobile sends ciphertext reference, not prose, in inspected Evidence | No plaintext in inspected path; broader telemetry boundary not certified |
| Remote sync explicit, optional, disabled by default | Mobile seal path writes remote Vault entry without a separately demonstrated sync opt-in | Conflict / gate not met |
| Ephemeral reflection before Vault readiness | Web is memory-only; Mobile persists remotely | Cross-platform conflict |
| Reflection optional | Web permits empty reflection; Mobile `canSeal` requires non-empty mirror | Cross-platform conflict |
| User accurately informed about storage and loss | Web warns of memory-only loss; Mobile messaging requires reconciliation with actual remote encrypted write and device-bound key behavior | Partial |

## 7. Risks

### R1 — Remote persistence before ADR gates

The Mobile Day 001 path writes ciphertext remotely despite the ADR's explicit prohibition on persistence before identity, encryption, and recovery gates are satisfied. Encryption is necessary but not sufficient.

### R2 — Ciphertext without a recoverable key

A remotely retained ciphertext record may become undecryptable if the device-bound key is lost. This is a data-availability and user-expectation risk, not evidence of plaintext exposure.

### R3 — Platform-specific pressure to disclose

Requiring `mirror.trim()` on Mobile while Web treats reflection as optional pressures Mobile users to enter intimate text for a completion action that does not require it on Web.

### R4 — Incomplete proof of Vault reference authorization

The client-side reference and AAD do not, by themselves, prove server-side owner/day/type/session binding. This requires a separate backend and live-policy audit; no live database inspection is included here.

### R5 — Stale ADR context

The ADR's historical description of the Day 001 UI should be reconciled in a future ADR amendment only if the owner authorizes it. The accepted Decision and Required Implementation Gates remain controlling.

## 8. Recommended reconciliation — Option A

This audit recommends the conservative path already implied by the accepted ADR:

1. Keep ADR-002 accepted and unchanged.
2. Make reflection optional on both Mobile and Web.
3. Remove the Mobile non-empty mirror requirement from the Day 001 completion gate.
4. Keep reflection ephemeral in the Day 001 journey until the ADR gates are evidenced as passed.
5. Do not call `saveEncryptedVaultEntry()` from the Day 001 Mobile seal path while remote persistence remains unauthorized.
6. Keep private prose out of completion Evidence and progress RPC payloads.
7. Explain consistently on both platforms that reflection is not saved and may be lost when the session/page closes.
8. Preserve the existing Vault cryptographic implementation for future use; do not delete it or create a parallel crypto system.
9. Before enabling persistence later, complete and review the anonymous-principal, device enrollment, key lifecycle, recovery, deletion, opt-in sync, telemetry-boundary, and negative-test requirements in ADR-002.

Option B — enabling persisted reflection — is not recommended at this stage. It would require a formal design review and evidence that all ADR gates pass before any implementation change.

## 9. Required verification before implementation approval

The following evidence should be produced before enabling persistence:

- documented anonymous local principal format, stability, collision resistance, and mapping;
- device enrollment and key lifecycle including profile reset, device loss, rotation, and deletion;
- explicit recovery decision and tested end-to-end recovery, or an explicit device-bound/unrecoverable product posture;
- positive and negative tests for encryption/decryption, authentication failure, key mismatch, corrupted ciphertext, and rotation;
- tests for restart, profile reset, storage clearing, device loss, and recovery behavior;
- deletion tests covering ciphertext, keys, metadata, and queued remote ciphertext;
- audit of telemetry, crash/error reporting, logs, analytics, and agent/tool boundaries;
- explicit user consent and opt-in sync behavior, disabled by default;
- backend tests for Vault reference owner/day/type/existence and session binding;
- parity tests confirming optional reflection and consistent completion gates across Web and Mobile.

No tests above were executed as part of this document.

## 10. Change boundary and approval

This audit is documentation only. It does not:

- modify ADR-002 or any accepted product decision;
- change Mobile or Web code;
- change Vault schema, migrations, RLS, triggers, or database state;
- enable, disable, or delete any existing user Vault data;
- claim that tests, recovery, or production controls have passed;
- authorize merge.

Any implementation work requires a separately scoped approval. Any merge requires the project's explicit merge authorization (`MS`) after current checks and review evidence are examined.

## 11. Source files

- [ADR-002 — Private Reflection, Local Identity, and Vault Boundary](../architecture/decisions/ADR-002-private-reflection-and-vault-boundary.md)
- [Mobile Day 001 Golden V2](../../apps/mobile/src/features/kether/Day001GoldenV2Mobile.tsx)
- [Web Day 001 Golden V2](../../apps/web/app/day-001/Day001GoldenV2Web.tsx)
- [Mobile Vault cryptography](../../apps/mobile/src/features/vault/vault-crypto.ts)
- [Supabase Vault adapter](../../packages/supabase-client/src/vault.ts)
