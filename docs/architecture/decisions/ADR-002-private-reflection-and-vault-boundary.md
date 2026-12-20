# ADR-002 — Private Reflection, Local Identity, and Vault Boundary

**Status:** ACCEPTED — explicitly approved by the project owner on 2026-12-18  
**Date:** 2026-12-18  
**Scope:** Private notes/reflections, local identity, device binding, encryption, recovery, and future synchronization

## Context

The HNK Practice first-journey specification describes reflection as optional and private. It also proposes local-only storage in the MVP. The repository audit found useful Vault building blocks, including AES-256-GCM payload encryption, device-key wrapping, IndexedDB device enrollment, and ciphertext queueing.

However, the existing `WebVaultTextPort` requires a `userId`, the audited capability reports `recoveryConfigured: false`, and the Day 001 UI does not activate the Vault persistence path for its transient text fields. These components do not, by themselves, establish a complete anonymous local-first private-notes lifecycle.

The product promise of privacy must not be implemented by inventing a user ID, silently storing intimate prose in ordinary progress storage, or claiming encryption/recovery that the application does not provide.

## Decision

1. Reuse and extend the existing Vault contracts and cryptographic implementation where appropriate; do not create a parallel encryption system without a documented technical reason.
2. Before persisting private reflection, define a stable **anonymous local principal** and its relationship to the Vault's required `userId`. Do not fabricate, hardcode, or derive an unstable identifier merely to satisfy the current API.
3. Define the device enrollment and key lifecycle, including first use, additional devices, browser profile changes, browser-data deletion, device loss, key loss, rotation, and deletion.
4. Explicitly decide whether recovery is supported. Until a recovery design is implemented and tested, communicate that loss of the browser profile/device key may make encrypted notes unrecoverable.
5. Private reflection must be encrypted client-side before any persistent write. It must never be stored as plaintext in the generic progress store, public repository, GitHub issue/commit, telemetry, analytics, agent context, or remote service.
6. Any future remote synchronization is a separate, optional, explicit opt-in. Only ciphertext and the minimum required opaque metadata may leave the device. No silent sync.
7. For the first implementation slice, **do not persist private reflection** until the identity, encryption, and recovery gates below are satisfied. If a reflection field is shown before then, it must be explicitly ephemeral, with a clear warning that its contents will not survive the session. Prefer omitting the field from the first technical slice rather than presenting a misleading privacy promise.
8. Do not send private reflection to HNK Agents or any external AI service in the MVP.

## Consequences

**Positive**
- Avoids false privacy and security claims.
- Reuses the existing Vault architecture rather than introducing an incompatible storage path.
- Makes device loss and recovery behavior an explicit product decision.
- Keeps private content outside public and telemetry surfaces.

**Costs and risks**
- Persisted reflection may be deferred beyond the first working Portal journey.
- Anonymous identity and key recovery require product and security design.
- Client-side encryption does not protect content while it is actively displayed or entered on a compromised device/browser.
- Exported plaintext backups, if ever supported, create a separate sensitive-data handling boundary and must be opt-in with clear warnings.

## Required implementation gates

Before private reflection persistence is enabled:

- document anonymous local principal creation, stability, collision resistance, and mapping to the Vault contract;
- define device enrollment and key wrapping behavior;
- define whether and how recovery works; do not represent `recoveryConfigured: false` as recovery;
- test AES-GCM encryption/decryption, authentication failure, key mismatch, corrupted ciphertext, and key rotation;
- test browser restart, profile reset, storage clearing, device loss, and recovery scenarios;
- define deletion of ciphertext, wrapped keys, local metadata, and any queued remote ciphertext;
- audit logs, telemetry, error reporting, crash reporting, and agent/tool boundaries for accidental plaintext exposure;
- review backup/export semantics separately from encrypted Vault storage;
- provide accurate user-facing explanations of what is encrypted, where keys live, and what happens if the key is lost.

## Acceptance criteria

- No persisted private note exists outside the approved Vault boundary.
- No private prose appears in telemetry, analytics, GitHub, or remote plaintext storage.
- The user can understand whether notes are ephemeral, locally encrypted, recoverable, or synced.
- Sync is disabled by default and requires explicit opt-in.
- Device loss and browser-data deletion behavior are tested and documented.
- The implementation does not claim a recovery capability that is not operational.

## Rejected alternatives

- **Store private notes in the generic IndexedDB progress store as plaintext:** rejected because local-only does not mean encrypted or private against local profile access, and it would blur the progress/private-content boundary.
- **Invent a `userId` to satisfy the current Vault adapter:** rejected because it would conceal an unresolved identity model and could create unstable or conflicting key ownership.
- **Enable remote sync by default:** rejected because it violates the local-first privacy promise and requires a separate opt-in and security gate.
- **Send reflection text to agents/telemetry for convenience:** rejected for the MVP because intimate user content is excluded from those boundaries.

## Product-spec alignment note

The First Journey V0 currently describes private reflection as locally stored in the MVP. This accepted ADR establishes the stricter technical implementation gate: the first technical slice must not persist such text until the Vault identity/encryption/recovery design is complete. This ADR does not silently amend the product specification; a separate product-spec revision should distinguish:
- optional reflection as a user experience;
- ephemeral reflection before Vault readiness;
- encrypted persisted reflection only after the Vault gates pass.

This is a required product-documentation follow-up, not an automatic change to the Product Brief or First Journey approval status.

## Open questions

- What exact anonymous local principal format is compatible with existing Vault contracts and future optional sync?
- Is recovery by user-held recovery material desired, or should the first version explicitly be device-bound and unrecoverable?
- Should encrypted note export be allowed, and if so, how will key portability be handled?

## References

- `docs/product/HNK_PRACTICE_FIRST_JOURNEY_V0.md`
- `docs/architecture/HNK_PRACTICE_SESSION_EVIDENCE_PERSISTENCE_V1.md`
- Existing Vault contracts and `@hnk/vault-web-crypto-lab` implementation (as described in the technical feasibility audit).
