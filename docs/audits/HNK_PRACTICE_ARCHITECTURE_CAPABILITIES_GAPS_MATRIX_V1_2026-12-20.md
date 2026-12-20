# HNK Practice — Architecture, Capabilities and Gaps Matrix V1

**Audit date:** 2026-12-20  
**Audited repository:** `bibliahnkmav/codex-hnk-project`  
**Audited ref:** `main` at `6dbd9a19258920bab7ac70d50d45cac971bddff9`  
**Method:** static source and documentation inspection  
**Status:** REVALIDATED STATIC AUDIT — owner review / execution validation remain separate  
**Scope:** Constitution of Lucidity, epistemology, bridge, Quest Engine/Library, Practice Contract, Vault, Evidence Ledger, HNK Practice Portal, local progress, export/import and offline readiness.

## 1. Executive conclusion

CODEX-HNK contains substantial reusable foundations for HNK Practice, including the Lucidity contract/bridge, Quest Runtime, Quest Library, Day-specific practice contracts, Vault cryptographic components and a specialized Evidence Ledger.

However, **HNK Practice is not yet an executable end-to-end product**. The `/practice` route is a presentation/catalog shell; it explicitly says that no practice is available for execution. The existing web Quest snapshot adapter still uses `localStorage`. IndexedDB code found in this audit serves Vault device enrollment, encrypted queues and media/key storage, not a generic HNK Practice progress repository.

The architecture direction remains coherent: reuse the existing Quest Runtime, preserve Day-specific contracts, keep generic progress separate, and do not persist private reflection until the Vault identity/key/recovery gates are satisfied.

This document records implementation evidence and gaps. It does not approve new architecture, content, or release scope.

## 2. Status vocabulary

- **IMPLEMENTED — SOURCE:** implementation is present in the inspected repository.
- **IMPLEMENTED — PARTIAL:** a building block exists, but the complete product capability or lifecycle is not present.
- **SPECIFIED / APPROVED DIRECTION:** documented decision or target, not proof of implementation.
- **NOT IMPLEMENTED / NOT IDENTIFIED:** no corresponding implementation was found in the inspected scope.
- **NOT EXECUTION-VERIFIED:** source/tests exist, but this audit did not execute them.
- **DRAFT:** product or design document remains in draft/review status.

## 3. Architecture and capability matrix

| Area | Current repository evidence | Status | Gap / next gate |
|---|---|---|---|
| Constitution of Lucidity | `docs/governance/HNK_CONSTITUICAO_LUCIDEZ_V1.md`; `packages/lucidity-contract/` schema, implementation and tests | IMPLEMENTED — SOURCE | Revalidate with the project's current canonical governance; no claim of runtime-wide adoption from package existence alone. |
| Epistemic contract | `packages/lucidity-contract/src/index.mjs`; states include TESTIMONY, HYPOTHESIS, SOURCE_BACKED, EVIDENCE_ATTACHED, REVIEWED, CANON_APPROVED/REJECTED and SUPERSEDED; axes BELIEVE/DOUBT/PROVE | IMPLEMENTED — SOURCE | Verify all consuming domains use the contract consistently; test execution not performed in this audit. |
| Lucidity Bridge | `packages/lucidity-bridge/src/index.mjs`; unit tests and L2 integration tests exist | IMPLEMENTED — SOURCE / NOT EXECUTION-VERIFIED | Broad integration across CODEX domains and products is not established by the presence of bridge code or tests. |
| Quest Engine | `packages/quest-engine/src/runtime.ts`, `experience-director.ts`, `renderer-registry.ts`, `persistence.ts`; runtime tests exist | IMPLEMENTED — SOURCE | Reuse the current lifecycle; verify required renderer coverage and edge cases in the actual first practice. Tests were not run here. |
| Quest Library | `packages/quest-library/src/library.ts` and `portal-library.ts`; loaders import numbered Day quest/pack/canon files | IMPLEMENTED — DAY-ORIENTED | It is not evidence of a complete cross-domain, non-Day HNK Practice catalog. Define/implement a thin versioned catalog without forcing generic practices into numbered Days. |
| Practice Contract | `packages/practice-contract/src/` contains Day-specific builders (Day 001 onward), shared types and sync service | IMPLEMENTED — DAY-SPECIFIC | Do not repurpose Day-bound evidence/session semantics as the generic Portal progress model. |
| Day-independent runtime boundary | ADR-003 and the implementation audit document a generic practice definition running through the existing Quest Runtime; runtime tests cover generic and Day boundaries | IMPLEMENTED — SOURCE / NOT EXECUTION-VERIFIED | Runtime foundation does not supply catalog, content, Portal execution, generic persistence or release readiness. |
| Vault cryptography | `packages/vault-web-crypto-lab/` contains AES-GCM encryption, key wrapping, device/recovery envelope primitives and crypto tests | IMPLEMENTED — PARTIAL | Cryptographic primitives do not prove an end-user anonymous local identity, recovery workflow or complete private-reflection lifecycle. |
| Vault web adapters | `apps/web/app/_runtime/WebVaultTextPort.ts` uses a required `userId`, device-bound keys and ciphertext queueing; capability reports `recoveryConfigured: false`. Media adapter also reports recovery false. | IMPLEMENTED — PARTIAL | Anonymous local principal, key lifecycle, loss/recovery, deletion and full security QA remain gates. ADR-002 prohibits persisted private reflection until these gates pass. |
| Evidence Ledger | `packages/evidence-ledger/src/index.mjs` and `docs/architecture/HNK_EVIDENCE_LEDGER_V1.md` define a typed experimental evidence-coverage ledger | IMPLEMENTED — SPECIALIZED | It is not a generic personal-practice progress store. V1 declares user-controlled file persistence, no server/browser persistence, and no automatic truth, causal or metaphysical inference. |
| HNK Practice product definition | `docs/product/HNK_PRACTICE_PRODUCT_BRIEF_V0.md` and `HNK_PRACTICE_FIRST_JOURNEY_V0.md` | DRAFT | Both documents explicitly remain Draft for product review. Do not report them as formally approved product specifications. |
| HNK Practice `/practice` route | `apps/web/app/practice/page.tsx` renders orientation and three domain cards; states that no practice is available for execution in this version | IMPLEMENTED — PRESENTATION SHELL | No executable catalog/detail/runtime flow or end-to-end first practice is demonstrated. |
| Generic local progress | `QuestSnapshotStore` abstraction exists; `apps/web/app/_runtime/quest-snapshot-store.ts` implements it with `window.localStorage` | SPECIFIED / APPROVED DIRECTION; GENERIC INDEXEDDB ADAPTER NOT IDENTIFIED | ADR-001 approves IndexedDB direction, but a generic IndexedDB-backed progress/snapshot adapter, schema migrations, quota/corruption handling and resume tests were not found in the inspected implementation. |
| Vault IndexedDB | `packages/vault-web-crypto-lab/src/indexeddb.ts`, web Vault queue and media adapter contain IndexedDB stores | IMPLEMENTED — PARTIAL / DIFFERENT PURPOSE | These stores are for device enrollment, encrypted Vault queues, or media/key material. They are not the generic HNK Practice progress database approved by ADR-001. |
| Progress export/import | ADR-001 requires versioned export/import for non-intimate progress | SPECIFIED; GENERIC PRACTICE IMPLEMENTATION NOT IDENTIFIED | Define format/version, validation, duplicate handling, rollback, deletion and privacy behavior; add tests before claiming availability. |
| Offline readiness | `apps/web/e2e/day001-offline.e2e.mjs` is Day 001-specific; ADR-001 requires explicit tests for each content/route claimed offline | PARTIAL / NOT PROVEN FOR HNK PRACTICE | No HNK Practice `/practice` offline journey or generic offline catalog/session proof was identified. Do not infer offline readiness from IndexedDB or Day 001 demo behavior. |

## 4. Important distinctions

### 4.1 Runtime foundation is not a complete product

The Quest Engine can support Day-independent practice definitions while retaining Day-specific server completion. That is an implemented source-level boundary. The `/practice` page does not yet instantiate this runtime for an approved practice.

### 4.2 IndexedDB exists, but not for generic progress

The repository contains IndexedDB implementations. Their inspected purposes are Vault device enrollment, encrypted text queueing, and encrypted media/key storage. The web `QuestSnapshotStore` still uses `localStorage`. Therefore the accurate status is **IndexedDB building blocks exist; ADR-001 generic progress adapter remains unimplemented/not identified**.

### 4.3 Vault primitives do not equal recovery readiness

The crypto library includes recovery-envelope primitives and tests. The current web text/media Vault adapters still report `recoveryConfigured: false`; the text adapter also requires a `userId`. This is why the approved ADR-002 boundary still blocks persisted private reflection.

### 4.4 Evidence Ledger is not a general user-progress database

The Evidence Ledger is a specialized, typed experimental evidence-coverage artifact. Its own contract says it does not infer truth, causality or metaphysical proof and uses user-controlled file persistence. It must not be treated as HNK Practice progress persistence.

### 4.5 Source-level tests are not test results

The inspected packages contain test files. This audit did not run package-manager commands, browser tests, accessibility checks, privacy/security checks, or offline tests. No test is marked PASS by this document.

## 5. Decisions and constraints preserved

This audit does not change the existing owner-approved direction:

1. Reuse the existing `QuestRuntime`; do not create a second practice engine.
2. Keep `@hnk/practice-contract` and `@hnk/journey-contract` Day semantics intact.
3. Use IndexedDB for generic non-intimate local progress through an adapter for `QuestSnapshotStore`, after implementing and testing the required schema and failure handling.
4. Do not store private reflection in generic progress or persist it before ADR-002 identity, encryption, recovery/loss, deletion and security gates pass.
5. Do not claim offline support without explicit end-to-end evidence for the exact flow and assets.
6. Do not award generic XP, canonical Day completion, rank or seals without a separate governing authorization.
7. Preserve Christian/Biblical and Kardecist source separation and HNK-MAV editorial authority.
8. Keep product specifications in their actual Draft for product review state until the owner explicitly approves them.

## 6. Recommended next implementation order

1. Resolve ADR wording inconsistencies without changing the accepted technical decisions or gates.
2. Decide and implement the versioned cross-domain catalog/admission boundary, including source/version/approval provenance.
3. Choose one low-risk first practice with complete required renderer coverage and approved content; if approved HNK-MAV content and rights are not available, use a neutral engineering fixture.
4. Connect the practice to the existing Quest Runtime and demonstrate start, pause, resume, early exit and return to Portal.
5. Implement the generic IndexedDB `QuestSnapshotStore` adapter with schema/migration, atomicity, quota, corruption, blocked upgrade and deletion behavior.
6. Add versioned progress export/import and tests if included in the release scope.
7. Keep persisted private reflection deferred until ADR-002 is fully satisfied.
8. Run package/web typecheck and tests, Day regressions, browser E2E, accessibility, privacy/security and exact offline checks; record commit SHA, command, environment and exit status.
9. Only then assess release readiness.

## 7. Evidence references inspected

- `docs/architecture/HNK_PRACTICE_TECHNICAL_FEASIBILITY_AUDIT_V0.md`
- `docs/implementation/HNK_PRACTICE_RUNTIME_TECHNICAL_AUDIT_V0.md`
- `docs/architecture/HNK_PRACTICE_DAY_INDEPENDENT_RUNTIME_BOUNDARY_V0.md`
- `docs/architecture/HNK_PRACTICE_CONTENT_CATALOG_CONTRACT_V0.md`
- `docs/architecture/HNK_PRACTICE_SESSION_EVIDENCE_PERSISTENCE_V1.md`
- `docs/architecture/decisions/ADR-001-local-first-practice-progress.md`
- `docs/architecture/decisions/ADR-002-private-reflection-and-vault-boundary.md`
- `docs/architecture/decisions/ADR-003-portal-and-quest-runtime-integration.md`
- `docs/architecture/decisions/ADR-004-technical-evidence-and-hnk-ontology.md`
- `packages/lucidity-contract/src/index.mjs` and `src/index.test.mjs`
- `packages/lucidity-bridge/src/index.mjs`, `src/index.test.mjs`, and `test/l2-integration.test.mjs`
- `packages/quest-engine/src/runtime.ts`, `src/persistence.ts`, and `test/runtime.test.mjs`
- `packages/quest-library/src/library.ts` and `src/portal-library.ts`
- `packages/practice-contract/src/index.ts`
- `packages/vault-web-crypto-lab/src/indexeddb.ts` and `test/crypto.test.ts`
- `apps/web/app/_runtime/quest-snapshot-store.ts`
- `apps/web/app/_runtime/WebVaultTextPort.ts` and `WebMediaVaultPort.ts`
- `packages/evidence-ledger/src/index.mjs`
- `docs/architecture/HNK_EVIDENCE_LEDGER_V1.md`
- `apps/web/app/practice/page.tsx`
- `apps/web/e2e/day001-offline.e2e.mjs`

## 8. Audit limitation

This is a static inspection of source and documentation at the audited commit. It is not a checkout/build/test execution, penetration test, browser validation, accessibility audit, remote database validation or production assessment. Findings describe the inspected paths and must be updated when new commits change them.
