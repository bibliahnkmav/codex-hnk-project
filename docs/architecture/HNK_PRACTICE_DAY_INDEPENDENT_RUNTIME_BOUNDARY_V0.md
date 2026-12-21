# HNK Practice — Day-Independent Quest Runtime Boundary V0

**Status:** APPROVED DESIGN — implementation proposed in PR #9; not release authorization  
**Date:** 2026-12-18  
**Target:** `packages/quest-engine` consumed by `apps/web/app/practice`  
**Baseline:** `main` at merge commit `9ffb1f751f290e39106b15bcaf67f68a637b85ea`

## 1. Purpose

Define the smallest safe boundary that lets HNK Practice execute a versioned, non-Day practice through the existing `QuestRuntime`, `ExperienceDirector`, and `QuestRendererRegistry`, without fabricating a CODEX Day, weakening Day contracts, or creating a second state machine.

This document records the approved design. PR #9 implements the minimum runtime boundary and focused tests; release readiness remains unproven until the repository commands and QA gates are executed.

## 2. Re-inspected source facts

The following files were read from the current `main` after PR #7 merged:

- `packages/quest-engine/src/types.ts`
- `packages/quest-engine/src/runtime.ts`
- `packages/quest-engine/src/experience-director.ts`
- `packages/quest-engine/src/renderer-registry.ts`
- `packages/quest-engine/src/render-surface.ts`
- `packages/quest-engine/src/registry.ts`
- `packages/quest-engine/src/catalog.ts`
- `packages/quest-engine/src/persistence.ts`
- `packages/quest-engine/package.json`
- `apps/web/package.json`
- root `package.json`

Verified constraints:

1. `QuestDefinition` requires `day`, `canonical`, and a Day-oriented runtime object.
2. `QuestRegistry` indexes by Day, validates 1–365, and resolves definitions through Day and ID.
3. `QuestCatalog` loads only by Day.
4. `QuestRuntime` and `ExperienceDirector` use the definition's `kind`, `phases`, and `runtime.checkpoint_states`; their phase lifecycle does not intrinsically need a Day number or canonical XP metadata.
5. `ExperienceDirector.assertDefinition()` currently accepts only `kind === "hnk.quest_definition"`.
6. `QuestRuntime.completePhase()` moves to `EVIDENCE_PENDING` when no next phase exists and required phases are complete.
7. `confirmServerCompletion()` requires a current `COMPLETION` phase and is explicitly a server-validation boundary.
8. `interrupt()` marks a session `INTERRUPTED`; `resume()` can resume `INTERRUPTED` sessions. There is no distinct early-exit label or local-completion method today.
9. `QuestRendererRegistry` is keyed by `QuestPhaseType`; `renderQuestPhase()` throws when a required renderer is absent.
10. The Quest Engine package's own `test` script is currently a placeholder message; repository-level executable validation scripts and web `node --test` tests exist, but no Quest Engine-specific test suite was found in the recursive path inventory.

## 3. Proposed runtime definition contract

The implementation adds a small shared input type in `packages/quest-engine/src/types.ts`, named `QuestRuntimeDefinition`:

- `kind`: discriminated runtime kind, initially `"hnk.quest_definition" | "hnk.practice_definition"`.
- `id`: stable non-empty definition ID.
- `phases`: ordered `QuestPhase[]`.
- `runtime`: only the runtime lifecycle metadata actually read by the engine, initially optional `checkpoint_states?: string[]`.

The existing `QuestDefinition` remains the canonical Day definition and must remain source-compatible. It should satisfy the runtime input structurally, while retaining its required `day`, `canonical`, `version`, `status`, title, and Day-specific metadata.

The generic Portal practice definition must not include fake `day`, `canonical`, XP, Sephira, world, angel, Day completion, or canonical seal fields merely to satisfy the old type.

### Proposed type relationship

- `QuestRuntimeDefinition`: minimum lifecycle input accepted by `QuestRuntime` and `ExperienceDirector`.
- `QuestDefinition extends QuestRuntimeDefinition`: existing Day-specific canonical definition with its current required fields and literal `kind: "hnk.quest_definition"`.
- A separate Portal catalog record owns discovery metadata and references a runtime definition; it does not own runtime state transitions.
- `QuestRegistry` and `QuestCatalog` remain Day-only and continue accepting only `QuestDefinition`.

Names and exact optionality may be refined during implementation after reviewing all compile-time consumers. Do not broaden the Day registry as part of this change.

## 4. Runtime lifecycle and completion boundary

The generic runtime currently lacks a safe local completion method for a practice without a server-backed `COMPLETION` phase. Simply calling `confirmServerCompletion()` would misrepresent the Portal's local practice outcome as a server validation event.

Implemented behavior in PR #9:

- Preserve `confirmServerCompletion()` unchanged for existing Day/server flows.
- Add an explicit local completion operation, tentatively `confirmLocalCompletion()`, for a definition that has no `COMPLETION` phase.
- It may transition `EVIDENCE_PENDING` to `COMPLETE` only when there is no active completion phase and every required non-completion phase is complete.
- Reject local completion when a `COMPLETION` phase exists; that path remains server-gated.
- Do not grant XP, seals, rank, canonical Day completion, or rewards.
- Keep `interrupt()` / `resume()` semantics unchanged. The Portal may present interruption as “encerrar por agora” and allow later resumption, but must not claim a terminal abandonment state that the runtime does not model.
- Do not add a new run state until a distinct terminal early-exit requirement is proven necessary.

This API is implemented with focused regression tests; test execution and review remain required before merge.

## 5. Definition validation and renderer requirements

The runtime boundary should validate only what is necessary for safe execution:

- non-empty stable ID;
- supported runtime kind;
- at least one phase;
- unique, non-empty phase IDs;
- supported phase types;
- valid source kind and structurally valid phase metadata where existing validation conventions allow.

Before a practice is listed as executable, every required phase must have a registered renderer in the Portal's renderer registry. A missing required renderer must produce an unavailable/error state, never a silent skip or auto-completion.

Optional phases without a renderer may be marked unavailable only if the existing directive/skip semantics explicitly permit that behavior. The first implementation should prefer a phase set with complete renderer coverage.

## 6. Source, domain, and provenance

The runtime definition is not the source of editorial or domain authority. The future Portal catalog must independently record:

- stable practice ID and content version;
- CODEX-HNK domain identifier;
- content package/source references and source edition/version;
- source approval state and approver/reference where applicable;
- immutable provenance for all source material;
- rights evidence for the intended use.

The runtime boundary is source-neutral and does not itself grant content rights or editorial approval. Under DEC-2026-12-21-007, catalog entries may reference modular sources from the independent Bíblia HNK-MAV project. The source repository remains read-only for CODEX-HNK. Any runtime use must be gated by the catalog's exact-version provenance, source approval, rights for the intended use, safety review, and complete renderer coverage. Runtime definitions must not bypass those gates or alter the source of record.

Kardecist materials, when introduced, retain their own source and domain labels. Cross-domain comparisons must be explicit and must not silently merge claims.

## 7. Non-regression requirements

The implementation PR must demonstrate:

1. Existing Day `QuestDefinition` objects still construct and run through `QuestRuntime`.
2. Existing Day `ExperienceDirector` resolution behavior remains unchanged.
3. `QuestRegistry` still rejects missing, non-integer, and out-of-range Days and retains collision behavior.
4. `QuestCatalog` remains Day-only and rejects loader/Day mismatches.
5. Day server completion still requires its `COMPLETION` phase and `confirmServerCompletion()`.
6. A generic practice definition without `day` or `canonical` can run through the same runtime and director.
7. Local completion is accepted only for generic definitions without a `COMPLETION` phase and with all required phases complete.
8. Local completion cannot be used to bypass a Day's server completion boundary.
9. Pause, interrupt, resume, snapshot, and restore behavior remains valid for both definition kinds.
10. Missing required renderers block publication/execution of the practice.
11. No XP, Day completion, canonical seals, or progression side effects are emitted by a generic practice.

## 8. Validation plan

Before merge of the implementation PR:

- Add executable unit tests for runtime definition validation and lifecycle transitions.
- Add regression tests for existing Day definitions, registry, catalog, and server completion.
- Add tests for generic definition construction without Day/canonical fields.
- Add tests for local completion positive and negative cases.
- Add renderer coverage tests for all phases in the first practice.
- Run the repository's actual package-manager scripts from the current main (`pnpm@12.1.0`, Node `22.x`), recording exact commands and results.
- Run the web typecheck/test scripts and the relevant existing Day runtime validation scripts.
- Do not mark tests as passed unless commands are actually executed and results retained.

The Quest Engine package's current `test` script is a placeholder; replacing it with a real test command or adding a repository-level test harness is part of implementation planning, not something this design claims has happened.

## 9. Privacy and release boundaries

This runtime design adds no persistence, private reflection, telemetry, analytics, network sync, AI/Agent processing, or offline guarantee.

- ADR-001 permits a future non-intimate IndexedDB progress adapter, but schema, migration, quota, corruption, deletion, export/import, and resume tests are still required.
- ADR-002 does not authorize persisted private reflections until anonymous identity, key lifecycle, recovery/device loss, deletion, and security tests are implemented and pass.
- No private prayer, journal, dreams, voice transcripts, health information, or intimate content belongs in GitHub, generic progress snapshots, logs, telemetry, or unencrypted remote storage.
- HNK ontology remains an accepted domain foundation. Technical verification statements describe only what the instrumented software observes; they do not adjudicate or reduce the HNK ontology.

## 10. Approval and implementation boundary

The user approved this design on 2026-12-18. PR #9 implements the runtime input contract, local completion boundary, definition validation, required renderer coverage, and focused regression tests. Portal catalog, first content package, IndexedDB progress, private reflection, synchronization, agents, XP, and Day progression remain separate gated work.
