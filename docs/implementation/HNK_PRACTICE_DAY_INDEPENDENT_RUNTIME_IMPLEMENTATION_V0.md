# HNK Practice — Day-Independent Runtime Boundary Implementation V0

**Status:** IMPLEMENTED IN PR — validation pending  
**Date:** 2026-12-18  
**Related design:** `docs/architecture/HNK_PRACTICE_DAY_INDEPENDENT_RUNTIME_BOUNDARY_V0.md`  
**Related decisions:** ADR-001 through ADR-004 (accepted)

## 1. Implemented changes

### Runtime input contract

In `packages/quest-engine/src/types.ts`:

- Added `QuestRuntimeDefinition`, the minimal lifecycle input with stable ID, supported kind, phases, and optional checkpoint metadata.
- Existing `QuestDefinition` now extends that input but retains its Day-specific required `day`, `canonical`, version, status, title, and runtime metadata.
- Generic practice definitions use `kind: "hnk.practice_definition"` and do not need fabricated Day or canonical fields.

### Existing engine reuse

In `packages/quest-engine/src/runtime.ts` and `experience-director.ts`:

- `QuestRuntime` and `ExperienceDirector` accept `QuestRuntimeDefinition`.
- Existing Day definitions remain structurally compatible.
- Definition validation accepts the two explicit runtime kinds and rejects empty IDs, empty phase lists, blank or duplicate phase IDs, unsupported phase/source kinds, and invalid completion flags.
- Checkpoint lookup supports absent runtime metadata.

### Local versus server completion

In `runtime.ts`:

- Added `confirmLocalCompletion()`.
- It is restricted to `hnk.practice_definition`.
- It requires `EVIDENCE_PENDING`, no active phase, no `COMPLETION` phase, and no missing required phases.
- It cannot complete a Day definition or bypass a completion phase.
- `confirmServerCompletion()` and its existing server boundary remain unchanged.
- No XP, seals, Day progression, or canonical rewards are added.

### Required renderer coverage

In `packages/quest-engine/src/renderer-registry.ts`:

- Added `assertQuestRendererCoverage()`.
- A definition with a required phase lacking a registered renderer fails validation.
- Missing renderers for optional phases do not block coverage.

### Executable tests

Added `packages/quest-engine/test/runtime.test.mjs` and changed the package test script to compile the focused runtime modules into an ignored temporary directory before running Node's test runner. The separate package typecheck remains responsible for checking the complete package.

Coverage includes:

- Generic practice without `day` or `canonical`.
- Local completion positive path and missing-required-phase behavior.
- Protection against local completion bypassing a completion phase.
- Day server-completion boundary.
- Day registry rejection of generic practice.
- Invalid and duplicate phase IDs and invalid phase/source metadata.
- Snapshot restore/resume.
- Required renderer coverage.

## 2. Files changed

- `packages/quest-engine/src/types.ts`
- `packages/quest-engine/src/runtime.ts`
- `packages/quest-engine/src/experience-director.ts`
- `packages/quest-engine/src/renderer-registry.ts`
- `packages/quest-engine/package.json`
- `packages/quest-engine/test/runtime.test.mjs`
- `.gitignore`
- `docs/architecture/HNK_PRACTICE_DAY_INDEPENDENT_RUNTIME_BOUNDARY_V0.md`

## 3. Validation status

The changes were authored through the GitHub repository API. This environment did not provide a checked-out working tree or package-manager execution environment for this repository. Therefore:

- `pnpm --filter @hnk/quest-engine typecheck`: NOT RUN.
- `pnpm --filter @hnk/quest-engine test`: NOT RUN.
- `pnpm --filter @hnk/web typecheck`: NOT RUN.
- `pnpm --filter @hnk/web test`: NOT RUN.
- Relevant Day runtime validation scripts: NOT RUN.
- Browser, accessibility, privacy, and security QA: NOT RUN.

Do not interpret the presence of test cases as passing tests. The implementation remains subject to actual execution and review.

## 4. Not included

- No Portal catalog or practice content package.
- No selected biblical passage or translation.
- No Kardecist content.
- No IndexedDB progress adapter.
- No private reflection or journal persistence.
- No sync, telemetry, analytics, PWA/offline guarantee, or agent execution.
- No Day registry, Day progression, XP, canonical seal, or server completion changes.

## 5. Next gated work

1. Execute package typecheck and new runtime tests in a real checkout.
2. Run web typecheck/tests and existing Day runtime validation scripts.
3. Fix any compiler/test regressions and repeat the full required suite.
4. Review the diff and confirm that Day contracts and runtime behavior remain unchanged.
5. Only after validation, merge this PR.
6. Then inventory approved HNK-MAV content and define the versioned Portal catalog separately.
