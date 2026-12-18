# HNK Practice — Runtime Technical Audit V0

**Status:** STATIC REVIEW COMPLETED — EXECUTION VALIDATION PENDING  
**Date:** 2026-12-18  
**Audited baseline:** main after CODEX PR #12; PR #9 merge commit a1b2c6068d01e160439caedeee5b21625cb69dd6  
**Scope:** Day-independent runtime boundary introduced by PR #9. No biblical content or HNK-MAV editorial material reviewed or changed.

## 1. Executive result

The implementation establishes the intended type and completion boundary for generic HNK Practice sessions while preserving the Day-specific registry and server-completion path at the source level.

This is **not yet release-validated**. The repository's own implementation note says package typechecks, tests, web checks, Day regression scripts, browser QA, accessibility QA, and security QA were not run. The GitHub commit-status endpoint returned no status records for the merge commit, and no Actions workflow runs were returned for the inspected PR-head or merge commit. Absence of records is not evidence that tests pass or fail.

The current /practice page is still a presentation/catalog shell. It explicitly states that no practice is executable in that version. The runtime is therefore a foundation, not a user-ready Day 1 practice.

## 2. What was inspected

- PR #9 metadata, full patch, changed-file list, and merged state.
- Current main versions of:
  - packages/quest-engine/package.json
  - packages/quest-engine/src/types.ts
  - packages/quest-engine/src/runtime.ts
  - packages/quest-engine/src/experience-director.ts
  - packages/quest-engine/src/renderer-registry.ts
  - packages/quest-engine/src/registry.ts
  - packages/quest-engine/src/index.ts
  - apps/web/package.json
  - apps/web/app/practice/page.tsx
- Root workspace scripts and package manager declarations.
- GitHub commit status and workflow-run records for PR #9 head and merge commit.

No checked-out repository or package-manager execution environment was available in this audit, so no source was compiled and no tests were executed.

## 3. Positive findings

1. **Day and generic practice types are separated.** QuestDefinition extends QuestRuntimeDefinition but still requires Day-specific fields such as day and canonical. Generic practice definitions do not need fabricated Day metadata.
2. **The existing runtime is reused.** QuestRuntime and ExperienceDirector accept the shared runtime definition; a second practice state machine was not introduced.
3. **Local completion is explicitly restricted.** confirmLocalCompletion() rejects Day definitions, requires EVIDENCE_PENDING, rejects an active phase and a COMPLETION phase, and checks missing required phases.
4. **Day completion remains server-oriented.** confirmServerCompletion() still requires an active COMPLETION phase. The Day registry remains typed to QuestDefinition.
5. **Definition validation is stronger.** The director checks supported runtime kinds, nonblank IDs, nonempty phases, unique/nonblank phase IDs, supported phase/source kinds, and boolean completion requirements.
6. **The implementation is scoped.** The PR did not add XP, seals, Day progression, catalog content, persistence, sync, telemetry, or agent execution.

These are source-inspection findings, not runtime test results.

## 4. Findings requiring follow-up

### R-01 — Required renderer coverage is not yet demonstrated as an enforced publication gate

The PR exports assertQuestRendererCoverage(), but the inspected portal page is static and does not execute a catalog/publishing flow. A helper existing in the package does not by itself prove every practice definition is checked before it can be published or started.

**Required follow-up:** identify the future catalog admission/publication boundary and call the coverage assertion there. Add an integration test proving a practice with a required phase lacking a renderer cannot become executable.

### R-02 — Optional phases without renderers need explicit runtime behavior

assertQuestRendererCoverage() allows an optional phase to lack a renderer. However, renderQuestPhase() throws whenever the requested phase has no renderer, and the inspected sequential runtime does not itself demonstrate that such a phase is automatically skipped.

**Required follow-up:** choose and test one explicit contract before publishing definitions: (a) optional phase without renderer is skipped by a defined runtime rule; or (b) every phase that can be reached must have a renderer, regardless of completion requirement. Do not describe an optional phase as safely skippable solely because the coverage helper ignores it.

### R-03 — One test does not isolate the completion-phase guard

The test named local completion cannot bypass a generic completion phase reaches the currentPhaseId rejection first. Its regular expression accepts that earlier error, so it does not independently prove the later explicit COMPLETION-phase guard is exercised.

**Required follow-up:** add a restored EVIDENCE_PENDING snapshot with no active phase and a definition containing a COMPLETION phase; assert that the specific quest_local_completion_cannot_bypass_completion_phase guard rejects it.

### R-04 — No executed validation evidence

The implementation note records all commands and QA as NOT RUN. This audit independently found no commit status records and no Actions runs for the inspected PR-head or merge commit.

**Required follow-up:** in a real checkout, run:
- pnpm --filter @hnk/quest-engine typecheck
- pnpm --filter @hnk/quest-engine test
- pnpm --filter @hnk/web typecheck
- pnpm --filter @hnk/web test
- relevant existing Day runtime validation scripts, beginning with pnpm validate:day001 and the runtime scripts selected by the repository's CI policy
- the web build and browser/accessibility/privacy/security checks before release.

Record exact command, environment, commit SHA, exit status, and any failures. Do not mark a check passed unless it was actually executed successfully.

### R-05 — HNK Practice is not yet executable from the web portal

The current apps/web/app/practice/page.tsx displays the three planned domains and states that no practice is available for execution in this version. It does not instantiate QuestRuntime, load a versioned practice definition, render phases, or save progress.

**Required follow-up:** build the versioned catalog/admission layer and connect one authorized practice to the existing runtime and renderer registry. Keep the Day experience intact.

## 5. Release and privacy boundaries preserved

This audit does not authorize:
- copying or bundling HNK-MAV biblical/study content into CODEX;
- publishing a biblical passage before rights and editorial approval are confirmed;
- persistent private journaling before identity, encryption/key lifecycle, recovery, deletion, and loss handling are designed and reviewed;
- remote sync, telemetry, analytics, or agent processing;
- changes to canonical Day progression, XP, seals, or server completion.

## 6. Recommended order of work

1. Address R-02 and R-03 with focused tests and a clear runtime contract.
2. Identify the catalog admission boundary and enforce renderer coverage there (R-01).
3. Execute the package and web validation suite plus Day regressions (R-04).
4. Only after successful validation, proceed to the versioned practice catalog and connect the first content package after its independent editorial and rights gates.
5. Complete the user-facing /practice experience and verify the full Day 1 journey in a browser (R-05).

## 7. Plain-language conclusion

The engine has been prepared to support a practice that is separate from the numbered Days. The safeguards are visible in the code, but the tests have not yet been run, a couple of edge cases need stronger tests, and the website does not yet let a person start a practice. The next step is to tighten those safeguards and obtain real test results before building the first executable practice.