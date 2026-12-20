# ADR-001 — Local-first Practice Progress and Session Persistence

**Status:** ACCEPTED — explicitly approved by the project owner on 2026-12-18  
**Date:** 2026-12-18  
**Scope:** HNK Practice progress, resumable sessions, and non-intimate local preferences

## Context

The HNK Practice Product Brief establishes a no-account, local-first browser experience. The first journey requires flexible sessions that can be paused and resumed without pressure.

The repository audit found:

- `@hnk/quest-engine` exposes `QuestSnapshotStore` and snapshot encode/decode helpers.
- The current web snapshot-store implementation uses `window.localStorage`.
- The existing `@hnk/practice-contract` is currently Day-oriented and includes Day-specific session/evidence semantics and remote sync queueing.
- The existing `@hnk/journey-contract` models numbered CODEX Days and monotonic Day progress; it is not a generic Portal progress model.
- Existing Vault IndexedDB components are for device-key enrollment and encrypted ciphertext queueing, not a generic practice-progress database.

This is a source-level feasibility finding, not a build, browser, quota, migration, or persistence test.

## Decision

1. Use **IndexedDB** as the local persistence technology for generic HNK Practice progress and resumable session metadata.
2. Implement an IndexedDB-backed adapter for the existing `QuestSnapshotStore` interface, preserving `QuestRuntime` as the owner of quest phase/state transitions.
3. Keep the product-specific progress record narrow and versioned. It may contain stable practice ID/version, domain ID, local session ID, status, current step/snapshot reference, local timestamps, source references, and non-sensitive preferences.
4. Do not repurpose the Day-bound `@hnk/practice-contract` or `@hnk/journey-contract` as the generic Portal data model. Preserve their existing Day semantics.
5. Provide export/import for the non-intimate progress dataset, with an explicit format version and validation before import.
6. Treat browser storage as device-local and potentially evictable. It is not a durable backup and must not be described as one.
7. Claim offline availability only for content and flows that have passed explicit offline tests. Do not infer offline readiness merely from use of IndexedDB.
8. Keep remote analytics/telemetry out of the initial implementation. Local state transitions can be tested without sending user events remotely.

## Data boundary

Allowed in this progress store:
- practice and content identifiers/versions;
- domain and source references;
- session status and resumable runtime snapshot;
- timestamps and non-sensitive display preferences.

Not allowed in this store under this ADR:
- private reflection prose, prayers, dreams, voice transcripts, clinical or health information, credentials, or intimate personal narratives.

Private reflection persistence is governed separately by ADR-002.

## Consequences

**Positive**
- Supports account-free use and local resume.
- Reuses the existing Quest Runtime snapshot abstraction.
- Avoids changing the established CODEX Day journey and evidence contracts.
- Makes local data versioning and migration explicit.

**Costs and risks**
- IndexedDB requires transaction/error handling, schema migrations, and quota/eviction behavior.
- Browser data can be cleared by the user, browser, or device lifecycle.
- Export files may expose personal progress metadata and need clear user-facing handling.
- Offline behavior requires service/content caching and end-to-end tests beyond the persistence adapter.

## Required implementation gates

Before claiming implementation readiness or enabling this capability, define and test:

- object-store names, key strategy, indexes, and schema version;
- migration behavior for older/unknown versions;
- atomic snapshot writes and interrupted-write recovery;
- quota errors, blocked upgrades, unavailable IndexedDB, and corrupt records;
- export/import validation, duplicate handling, and rollback on failed import;
- explicit deletion of local progress;
- same-device reload/resume behavior;
- offline behavior for each content asset and route claimed to be available offline;
- tests proving that no private prose enters progress records or telemetry.

## Acceptance criteria

- A user can begin without an external account.
- A supported practice can pause and resume on the same browser/device after reload.
- No fixed duration, streak, penalty, or forced completion is introduced.
- Existing Day progress and evidence semantics remain unchanged.
- Progress export/import is versioned and validated.
- UI accurately explains that local browser data may be lost and is not a durable backup.

## Rejected alternatives

- **Use localStorage for all progress:** rejected as the target persistence layer because the existing web adapter uses it but the product requires a versioned store with more robust transaction and migration semantics.
- **Reuse the Day journey as the Portal model:** rejected because its numbered, monotonic progression does not match flexible cross-domain practice.
- **Create a second runtime/state machine:** rejected because `QuestRuntime` already provides phase lifecycle, pause, interruption, and snapshot/restore.

## Open questions

- Which existing IndexedDB wrapper/migration utilities, if any, should the adapter reuse?
- Should non-sensitive progress export be JSON-only or include a documented archive envelope?
- Which assets are required for a first practice to be considered offline-capable?

## References

- `docs/product/HNK_PRACTICE_PRODUCT_BRIEF_V0.md`
- `docs/product/HNK_PRACTICE_FIRST_JOURNEY_V0.md`
- `docs/architecture/HNK_PRACTICE_SESSION_EVIDENCE_PERSISTENCE_V1.md`
- Technical feasibility audit from branch `product/hnk-practice-brief-v0` (source inspection only).
