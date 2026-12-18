# HNK Practice — Technical Feasibility Audit V0

**Status:** Static repository audit; findings require owner review  
**Audited ref:** main at the time of inspection  
**Product decisions:** Portal HNK is the primary entry; initial duration is flexible  
**Scope:** Existing contracts, quest runtime, journey model, web shell, local persistence, Vault, and privacy boundaries  
**Important:** This is source inspection, not a local build, test run, security assessment, or deployment verification.

## 1. Executive finding

CODEX already contains substantial reusable practice infrastructure. HNK Practice should not create a second quest/practice engine.

The best fit is a thin Portal HNK product layer in apps/web that:
- discovers and presents approved practice content;
- maps eligible practice flows onto the existing QuestDefinition / QuestRuntime / ExperienceDirector / renderer abstractions;
- uses @hnk/practice-contract only where its current day-bound session/evidence model is appropriate;
- adds a local-first persistence adapter for general practice progress;
- uses existing Vault cryptography only after resolving the local identity and recovery boundary.

The current contracts do not yet establish a complete generic, anonymous, local-first HNK Practice product. Reuse is feasible, but integration work and explicit decisions remain.

## 2. Findings by subsystem

### 2.1 Web application and current portal

**Observed**
- apps/web is Next.js 16 / React 19 and is already a workspace package.
- Root apps/web/app/page.tsx currently renders the CODEX 365 editorial home, Living Book prototype, PortalHome tree, and KnowledgeTree.
- Existing PortalHome is a Kether/Chokhmah/Binah tree entry, not the HNK Practice portal defined in the Product Brief.
- The global layout wraps pages in CodexShell, WebClientHydrationGate, and WebHnkRuntimeProvider.
- /day-001 is a specialized Golden Day flow and includes an authentication boundary when Supabase is configured.

**Assessment**
- The HNK Practice portal is not yet implemented.
- Avoid replacing the current CODEX home page as the first implementation step. Introduce a distinct route (proposed: /practice) and integrate it into navigation after the first flow is validated. A later navigation decision can promote it as the main entry without disrupting the existing CODEX experience.
- Keep the first Practice flow independent of the Day 001 Golden Day authentication/sealing flow.

### 2.2 @hnk/practice-contract

**Observed**
- The package exists and is consumed by apps/web.
- It defines PracticeSessionIdentity, PracticeSessionSnapshot, PracticePersistencePort, and PracticeSyncService.
- The identity is currently Day-oriented: day, clientSessionId, questDefinitionId, canonicalSourceSha, and mode.
- Evidence builders exported from the package are specialized by Day; they are not a generic catalog/practice-content schema.
- The persistence port is adapter-neutral, but the provided sync service queues server-oriented START_SESSION and SAVE_RECORD operations. Offline start/save returns null after queueing.

**Assessment**
- Reuse typed evidence builders for existing canonical Day flows; do not force general HNK Practice sessions into a Day-specific evidence contract.
- The package can inform the new local adapter and shared session vocabulary, but a generic product session identity/state is a gap.
- Do not change existing Day contracts or canonical evidence semantics as part of the first Portal implementation.
- Prefer a separately versioned, narrowly scoped local-progress contract or an explicit extension proposal after checking package governance. It must not duplicate QuestRuntime's phase state machine.

### 2.3 @hnk/quest-engine and renderer architecture

**Observed**
- QuestRuntime supports IDLE, ACTIVE, PAUSED, INTERRUPTED, SAFETY_STOP, EVIDENCE_PENDING, and COMPLETE.
- It supports snapshot/restore, phase completion, checkpoints, pause, interruption, safety stop, and resume.
- ExperienceDirector resolves phases, required/optional availability, and resumption.
- QuestRendererRegistry is a renderer adapter, not a second business-logic engine.
- The phase vocabulary includes narrative, instruction, reading, focus, journal, structured journal, real-world action, and other specialized types.
- Canonical completion is intentionally separate; the runtime does not grant XP itself.

**Assessment**
- This is the preferred existing engine for sequential, phase-based practices that can be represented as a Quest Definition.
- HNK Practice should not award CODEX XP, canonical progression, or completion seals for generic personal practices unless an existing governed progression contract explicitly authorizes it.
- The portal can use a simpler discovery/detail UI while handing an active practice to the existing runtime.
- Verify required phase types and renderer coverage for the first MVP practice. Missing renderers must fail visibly rather than silently mark a phase complete.

### 2.4 @hnk/quest-library

**Observed**
- The library loads bundled Day quest definitions, canon manifests, and quest packs.
- The portal-aware loader currently addresses the numbered Day experience, not a general cross-domain practice catalog.

**Assessment**
- Reuse its loading/validation patterns and canonical source handling.
- Do not add personal development, biblical study, Kardecist study, or general reflection as fake numbered Days.
- The Portal needs an approved catalog/index for practice content. Determine whether this should be a governed extension of Quest Library or a thin product catalog referencing existing Quest Definitions and source registries.

### 2.5 @hnk/journey-contract

**Observed**
- The current contract models numbered journey Days with AVAILABLE / DORMANT states, navigation, unlocks, and Day progress.
- JourneyProgressRecord is Day-bound and monotonic: progress cannot move backwards.

**Assessment**
- Useful for the existing CODEX 365 Day journey.
- Not suitable as the sole model for a flexible Portal HNK, where users can explore different domains, pause, stop early, revisit, or choose a practice outside the Day sequence.
- Keep the existing journey contract unchanged. The Portal can link into it for numbered Days while using practice-specific local progress for non-Day practices.

### 2.6 Local persistence and offline

**Observed**
- @hnk/quest-engine exposes a generic QuestSnapshotStore interface and snapshot encode/decode helpers.
- The current web implementation createWebQuestSnapshotStore() stores snapshots in window.localStorage.
- The Vault cryptography package has IndexedDB storage for device-key enrollment.
- The Vault web adapter has an IndexedDB queue for encrypted ciphertext, but this is not a general practice-session/progress database.
- The current practice sync service is oriented to remote persistence and queueing, not a complete anonymous local-first repository.

**Assessment**
- Use IndexedDB for HNK Practice local session/progress; do not use localStorage for journals or other private content.
- Adapt QuestSnapshotStore to an IndexedDB implementation without changing QuestRuntime.
- Define versioned object stores and migrations, transaction boundaries, quota/error behavior, and deletion/export behavior.
- Treat browser storage as device-local and potentially evictable; never promise it is a durable backup.

### 2.7 Vault and private reflection

**Observed**
- @hnk/vault-contract defines text/media ports and models encrypted text with no server plaintext.
- @hnk/vault-web-crypto-lab implements AES-256-GCM payload encryption and device key wrapping.
- Device enrollment is stored in IndexedDB; the device KEK is required to be non-extractable.
- The current WebVaultTextPort takes a required userId, derives a device-bound key, and can optionally queue ciphertext for Supabase. Its reported capability has recoveryConfigured: false.
- The current Day 001 page describes its text fields as local-only transient UI state and says the Web Vault intimate persistence path is not yet active there.

**Assessment**
- The cryptographic building blocks are valuable, but they do not automatically satisfy anonymous local-first journaling.
- Do not pass a fabricated or unstable user ID merely to bypass the current identity requirement.
- Decide how an anonymous local profile is named, how device binding works, what happens on browser data clearing/device loss, and whether recovery is supported.
- Until that decision and tests exist, either omit private notes from the first technical slice or keep them ephemeral with a clear warning that they will be lost when the session ends. Do not claim they are encrypted/persisted if they are not.
- Any later sync must remain opt-in, ciphertext-only, and separately reviewed.

### 2.8 Telemetry and evidence

**Observed**
- The repository contains Lucidity contracts/telemetry and Evidence Ledger architecture.
- The current Day-specific practice persistence document separates structured evidence from Vault content and excludes intimate prose from the evidence payload.
- The document's closing sentence states: "nenhum dos dois prova sucesso paranormal."

**Assessment and required editorial correction**
- That sentence overreaches the software evidence boundary and conflicts with the HNK ontology declared by the project owner.
- Preserve the legitimate engineering distinction: a runtime record can describe what the software observed, stored, or changed; it does not exhaustively model or adjudicate the full HNK ontology.
- Proposed replacement:
  > "A evidência técnica registra os eventos, estados e artefatos que o software consegue observar e verificar. Seu escopo é limitado ao sistema instrumentado e não constitui julgamento completo da ontologia HNK."
- This correction does not assert that software has verified every HNK phenomenon. It prevents a limited software evidence contract from being written as a denial or adjudication of HNK domain foundations.
- Keep ACTION, OBSERVATION, RESULT, INTERPRETATION, and SOURCE/CANON REF distinct.
- Telemetry must never contain reflection text, prayer, dreams, voice transcripts, health information, or other intimate user content.

## 3. Proposed target architecture

Portal HNK (apps/web, proposed /practice route)
- Practice discovery/catalog (versioned, source-linked)
- Practice detail / instructions
- Quest adapter -> @hnk/quest-engine -> QuestRuntime / ExperienceDirector / QuestRendererRegistry
- Local progress adapter (IndexedDB; proposed) -> generic practice selection/resume metadata and QuestSnapshotStore adapter
- Private reflection boundary -> Vault only after anonymous identity/recovery ADR
- Optional future sync (opt-in, encrypted, separately gated)

Existing numbered CODEX Days remain on their existing contracts:
- @hnk/practice-contract for Day-specific evidence/session
- @hnk/journey-contract for Day navigation/progression
- existing server Completion Contract

The Portal is a product surface and orchestrator. It is not a second quest engine, canonical authority, or replacement for the numbered Day journey.

## 4. Recommended implementation sequence

1. Approve this audit and target boundaries.
2. Create ADRs for local-first progress storage, private Vault identity/recovery, and route/navigation integration.
3. Build a content/catalog inventory: first practice candidates, source IDs, tradition/domain labels, approval/version state, and Quest phase compatibility.
4. Implement a thin /practice portal route using existing design primitives and the current app shell.
5. Implement one deterministic, non-sensitive first practice flow through QuestRuntime and an IndexedDB snapshot adapter.
6. Add backup export/import for non-sensitive progress, with schema version and validation.
7. Add private reflection only after the Vault anonymous identity/recovery ADR and tests pass.
8. Run typecheck, targeted tests, accessibility checks, and a human walkthrough before considering a release.

## 5. Open decisions / gates

| Gate | Decision required | Default recommendation |
|---|---|---|
| Route | New /practice first or replace root? | New route first; preserve current CODEX home |
| Catalog | How are cross-domain practices indexed? | Versioned catalog referencing approved content/Quest Definitions |
| Session identity | Day-bound or generic? | Keep Day-bound contract for Days; separate generic product progress metadata |
| Runtime | New engine or existing? | Existing QuestRuntime |
| Local state | localStorage or IndexedDB? | IndexedDB for progress and all private content |
| Private notes | Persist now or defer? | Defer until anonymous Vault identity/recovery is resolved |
| Offline | What is guaranteed? | Local progress after app/content load; verify cache strategy before promising full offline |
| Sync | Required? | No; optional future feature |
| Progression | Award XP/ranks? | No for generic practices in MVP |
| Telemetry | Remote events? | None required for MVP; never send personal content |

## 6. Audit limitations

- Repository files were inspected through GitHub source APIs.
- No checkout was created, dependencies were not installed, and no test/typecheck/build command was executed.
- No production deployment, database, RLS policy, browser behavior, or cryptographic implementation was penetration-tested.
- Findings describe the inspected source state only and should be revalidated against the branch selected for implementation.
