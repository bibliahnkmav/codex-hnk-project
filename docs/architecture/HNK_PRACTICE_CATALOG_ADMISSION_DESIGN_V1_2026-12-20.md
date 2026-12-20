# HNK Practice — Catalog and Admission Design V1

**Date:** 2026-12-20  
**Status:** ACCEPTED — approved by the project owner via AS on 2026-12-20; implementation authorized within this scope  
**Scope:** Versioned, cross-domain discovery and execution admission for HNK Practice  
**Related accepted decision:** ADR-003 — Portal HNK and Existing Quest Runtime Integration  
**Related proposals:** `HNK_PRACTICE_CONTENT_CATALOG_CONTRACT_V0.md`  
**Source authority:** HNK-MAV and other source owners retain their independent editorial/domain authority.

## 1. Purpose

Define the smallest governed boundary that allows HNK Practice to discover and present practices across distinct domains while executing eligible phase-based practices through the existing `@hnk/quest-engine`.

The catalog is a **discovery and admission layer**. It is not:
- a second Quest Engine or runtime state machine;
- an editorial authority;
- a content repository that silently duplicates source material;
- a Day registry or progression contract;
- a mechanism for awarding XP, rank, seals or spiritual status;
- an automatic rights or approval grant.

The owner accepted this design via AS on 2026-12-20. This authorizes implementation of the catalog contract and admission validator only. It does not approve any content for preview/execution, clear rights, publish a practice, or waive source/safety/privacy gates.

## 2. Current repository baseline

Static inspection of `main` found:

- `apps/web/app/practice/page.tsx` is a presentation/catalog shell and currently states that no practice is executable.
- `@hnk/quest-engine` already supports Day-independent `QuestRuntimeDefinition` execution and renderer coverage checks.
- `@hnk/quest-library` currently exposes Day-oriented bundle structures and imports numbered Day quest/canon/pack files.
- `@hnk/quest-pack` is Day-shaped: its manifest requires `day`, `completion_contract_id` and `canonical_source_sha`.
- `@hnk/practice-contract` and `@hnk/journey-contract` retain Day-specific semantics.
- `HNK_PRACTICE_CONTENT_CATALOG_CONTRACT_V0.md` already describes a thin versioned catalog, provenance and fail-closed admission, but remains proposed and has not become a production schema.

**Design implication:** do not force generic Portal entries into `RuntimeQuestBundle`, Day quest packs, or Day-specific session/evidence types. A separate small catalog contract is preferable to widening those existing Day contracts.

## 3. Controlled domain vocabulary

Initial controlled domains:

- `BIBLICAL_CHRISTIAN`
- `KARDECIST_STUDY`
- `REFLECTION`
- `INTELLECTUAL_DEVELOPMENT`
- `PROFESSIONAL_DEVELOPMENT`
- `HNK_CREATION`

Domain classification describes the practice's source/tradition. It does not assert theological equivalence. Christian/Biblical and Kardecist content remain separately sourced and labeled. Comparative study must be an explicit, separately described activity with both source frameworks visible.

## 4. Record model

The approved TypeScript contract is implemented in `packages/practice-catalog/src/types.ts`; the following shape remains the conceptual model for the fields and relationships:

```ts
type CatalogLifecycle = "DRAFT" | "IN_REVIEW" | "BLOCKED" | "READY" | "RETIRED";
type AdmissionLevel = "LISTED" | "PREVIEWABLE" | "EXECUTABLE";

type PracticeDomain =
  | "BIBLICAL_CHRISTIAN"
  | "KARDECIST_STUDY"
  | "REFLECTION"
  | "INTELLECTUAL_DEVELOPMENT"
  | "PROFESSIONAL_DEVELOPMENT"
  | "HNK_CREATION";

type StudyModel =
  | "TEOLOGICO_ESPIRITUAL"
  | "TERAPEUTICO_DEVOCIONAL"
  | "FOCADO_ESPIRITUALIDADE";

interface ImmutableSourceRef {
  repository: string;
  path: string;
  commit: string;
  blob_sha: string;
  content_id: string;
  content_version: string;
  content_type: string;
  editorial_status: string;
  approval_ref: string;
  derived_from?: { repository: string; path: string; commit: string; blob_sha: string; content_id: string; content_version: string };
}

interface RightsDecisionRef {
  status: "GRANTED" | "DENIED" | "PENDING" | "NOT_REQUIRED";
  evidence_ref: string;
  permitted_uses: string[];
  scope: string;
}

interface BiblicalStudyModelRef {
  model: StudyModel;
  source: ImmutableSourceRef;
  approval_ref: string;
  role: "FOUNDATIONAL" | "DERIVED";
  derived_from?: string;
}

interface PracticeCatalogEntry {
  schema_version: "1.0.0";
  practice_id: string;       // stable identity; no version embedded
  catalog_version: string;   // catalog record version
  lifecycle: CatalogLifecycle;
  domain: PracticeDomain;
  title: string;
  summary: string;
  duration: { mode: "FLEXIBLE"; suggested_minutes?: number[] };
  source_refs: ImmutableSourceRef[];
  rights_decisions: RightsDecisionRef[];
  study_models?: BiblicalStudyModelRef[];
  runtime_definition_ref: { repository: string; path: string; commit: string; blob_sha: string; definition_id: string; definition_version: string };
  renderer_coverage_ref?: string;
  safety_review_ref?: string;
  admission: {
    level: AdmissionLevel;
    blockers: string[];
    evidence_refs: string[];
  };
}
```

The owner-approved implementation uses the package contract in `packages/practice-catalog`. Field names and runtime validation are defined in code; unknown fields are rejected, including unrecognized extension fields that could carry user data. Any incompatible schema change requires a new catalog schema version.

## 5. Biblical source and study-model requirements

For a biblical practice:

1. HNK-MAV's approved biblical text is the official HNK biblical source (BIBLICAL SOURCE CANON).
2. Each source reference must pin repository, path, commit, blob SHA, content identity and source version. If the source repository does not expose a blob SHA or equivalent immutable identity, the entry remains blocked until a verifiable immutable reference is supplied.
3. The three HNK-MAV study models remain distinct:
   - **TEOLOGICO_ESPIRITUAL** — foundational;
   - **TERAPEUTICO_DEVOCIONAL** — derived model;
   - **FOCADO_ESPIRITUALIDADE** — derived concise preacher-support model.
4. A catalog record must reference the exact approved versions and approval evidence of each model used by that practice. It must not synthesize missing models or treat one model as a substitute for another.
5. HNK-KODE translation, when used, is a derived translation and must reference the exact HNK-MAV source version/content identity from which it was translated through `derived_from`; the validator requires the official `bibliahnkmav/biblia-hnk-mav` repository and rejects missing or non-canonical linkage.
6. Source text, translation, textual/translation notes, interpretation, study and application must remain distinguishable.
7. CODEX-HNK stores references and admission metadata by default, not copied source text. Reproduction or distribution requires a separate explicit rights decision.

The catalog cannot approve HNK-MAV text or alter HNK-MAV's editorial decisions.

## 6. Three admission levels

Admission must be fail-closed and distinguish discovery from execution.

### 6.1 LISTED

An entry may be listed when:
- its catalog schema/version is valid;
- stable identity, domain, title and summary are present;
- source/tradition classification is explicit;
- it has no malformed or contradictory metadata.

Listing does not authorize display of source text or execution. The stored `admission.level` is descriptive metadata only; consumers must use the result of `evaluatePracticeAdmission` and must never trust a declared level without reevaluating its evidence.

### 6.2 PREVIEWABLE

An entry may be previewed only when:
- all source references are immutable and verified;
- the exact content version is identified;
- the preview payload is permitted for CODEX display/distribution;
- the relevant rights/permission evidence explicitly covers preview;
- the source authority and status are visible.

A public repository or readable URL is not permission.

### 6.3 EXECUTABLE

An entry may be executable only when all applicable gates pass:
- source and exact version are verified;
- editorial approval for that exact source version is recorded;
- rights/permission explicitly covers the intended use and delivery;
- source/tradition labels and provenance are visible;
- all required Quest phases have registered renderers;
- safety/privacy review is complete;
- required content packages and runtime references validate;
- biblical practices reference the approved HNK-MAV source and the required distinct study models;
- no private reflection persistence, generic rewards, Day progression or agent behavior is introduced without separate authorization.

Missing, expired, contradictory or unverified evidence means **BLOCKED**. No best-effort execution. The evaluator returns the highest verified level and explicit blockers; a declared `EXECUTABLE` value cannot override failed gates.

## 7. Runtime boundary

- Catalog entries reference a Day-independent `QuestRuntimeDefinition` or a separately validated runtime definition artifact.
- Runtime execution uses existing `QuestRuntime`, `ExperienceDirector` and `QuestRendererRegistry`.
- `assertQuestRendererCoverage` must run at the admission boundary before an entry is marked EXECUTABLE, and the linked renderer-coverage evidence reference must also pass its verifier.
- Every reachable phase, including optional phases, must have a renderer; optionality does not imply a silent skip.
- The catalog does not own phase transitions, snapshots or session state.
- Generic practices do not enter `QuestRegistry`, `QuestCatalog`, `@hnk/practice-contract` Day session semantics, or `@hnk/journey-contract` Day progression.
- No fake `day` or `canonical` fields.
- No XP, canonical seal, rank, spiritual status or Day completion.

## 8. Privacy and data boundaries

- Catalog metadata contains no private user reflection, prayer, dreams, health information, voice transcripts or intimate personal narrative.
- User progress and runtime snapshots are stored outside the content catalog.
- Generic progress persistence remains governed by ADR-001.
- Private reflection persistence remains blocked by ADR-002 until anonymous identity, key lifecycle, recovery/loss, deletion and security gates pass.
- No telemetry or analytics is added by the catalog.

## 9. Approved package placement

**Approved:** a small, independent catalog contract and admission package, `@hnk/practice-catalog`, which depends on `@hnk/quest-engine` types and references approved source/runtime artifacts.

Rationale:
- avoids changing the Day-specific `@hnk/quest-library` bundle interfaces;
- avoids changing `@hnk/quest-pack` Day requirements;
- keeps catalog discovery/admission separate from runtime execution;
- gives the schema its own versioning and tests.

Alternative: extend `@hnk/quest-library` with a clearly separate non-Day API. This is possible but requires a stronger package boundary so generic entries cannot accidentally pass through Day loaders.

**Implementation:** `packages/practice-catalog` has been created with the versioned type contract, strict structural validator, in-memory catalog loader, evidence-driven admission evaluator and focused tests.

## 10. Validation plan before content release

- Schema validation for all required and optional fields.
- Reject unknown domain, lifecycle, study-model and admission values.
- Reject mutable or unverifiable source references.
- Reject source version mismatch, missing approval evidence and missing rights scope.
- Reject biblical entries without the required distinct HNK-MAV study-model references.
- Reject HNK-KODE translation entries without exact HNK-MAV source linkage.
- Reject executable entries with any missing renderer.
- Verify optional phases also have renderers; no implicit skip.
- Verify catalog cannot call Day completion, award XP/seals or mutate Day progression.
- Verify no private user data can enter catalog records.
- Verify source text is not copied unless rights explicitly permit it.
- Run package typecheck and unit tests, then web, regression and browser tests before enabling any executable practice; record exact commit, command, environment and exit status.

## 11. Owner decisions recorded on approval

1. **Accepted:** create the separate package `@hnk/practice-catalog`; keep Day-oriented `@hnk/quest-library` contracts unchanged.
2. **Accepted:** use the three-level admission model LISTED / PREVIEWABLE / EXECUTABLE, with fail-closed transitions.
3. **Accepted:** each biblical catalog entry must reference all three distinct approved HNK-MAV study models. TEOLOGICO_ESPIRITUAL is FOUNDATIONAL; TERAPEUTICO_DEVOCIONAL and FOCADO_ESPIRITUALIDADE are DERIVED from it.
4. **Accepted:** immutable source identity requires repository, path, commit SHA, blob SHA, content ID, content version, content type, editorial status and approval reference. If a source cannot provide a verifiable immutable identity, the item remains blocked.
5. **Accepted:** the catalog references a separately versioned runtime definition by repository, path, commit SHA, blob SHA, definition ID and definition version; it does not inline or duplicate runtime definitions.

These owner decisions are accepted. The catalog package implementation is authorized. Content admission remains independently gated by exact source approval, rights, renderer coverage and safety/privacy evidence.


## 12. Implementation and validation evidence — 2026-12-20

The approved package implementation is in `packages/practice-catalog`. The focused CI run [50695077032](https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/50695077032) completed successfully on commit `9763ebaea6d99436daac4dd50152fd4869d3ec23`: Node 22.24.0, pnpm 12.1.0, selected workspace dependency installation, renderer contract compilation, catalog typecheck and all 15 unit tests passed (15 passed, 0 failed).

The Portal read-only integration is in `apps/web/app/practice`; its current CI run is [50695126609](https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/50695126609). Catalog typecheck and tests passed in that run; the web Portal typecheck is still running. No production build, browser E2E, content admission or executable practice is claimed.


## 13. Verified implementation and Portal integration status — 2026-12-20

**Catalog package validation:** GitHub Actions run [50695077032](https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/50695077032) passed on commit `9763ebaea6d99436daac4dd50152fd4869d3ec23`. Node 22.24.0 and pnpm 12.1.0 were used. Renderer contract compilation, catalog TypeScript typecheck and all 15 unit tests passed (15/15, zero failures).

**Portal integration:** `apps/web` now depends on `@hnk/practice-catalog`; Next.js transpiles the package. `/practice` loads its catalog through `loadPracticeCatalog`, exposes the six separate domains and renders only structurally valid metadata. `apps/web/app/practice/catalog-data.ts` intentionally supplies an empty record array. No content text, preview action or execution action is exposed. Christian/Biblical and Kardecist domains remain distinct.

The focused Practice-route TypeScript check passed in GitHub Actions run [50695243013](https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/50695243013), commit `4a2e90e338ea612d35336e56ba4ecb076d94bc03`. The full web-app typecheck still fails on two unrelated pre-existing TS7016 errors for imported `.mjs` modules in `LivingBook.tsx` and `HnkGlyph.tsx`; those files were not modified.

**Not claimed:** full web build, browser E2E, accessibility audit, live HNK-MAV/HNK-KODE source verification, rights clearance, preview admission, executable practice, release or operational readiness. Each remains a separate gate.


## 14. Latest focused regression result — 2026-12-20

The catalog test suite was extended to cover the non-authoritative nature of stored admission metadata and the mandatory safety/privacy review gate. GitHub Actions run [50695422931](https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/50695422931), commit `d272bf3d03c54f75492f12552f0758ea78634690`, passed renderer-contract compilation, catalog typecheck, all 16 unit tests and the focused `/practice` route typecheck. No preview or executable practice was admitted; the web catalog data source remains empty.


## 15. Biblical study-model gate correction — 2026-12-20

The structural validator now enforces the owner-approved rule that every BIBLICAL_CHRISTIAN catalog entry must reference all three distinct HNK-MAV models: TEOLOGICO_ESPIRITUAL (FOUNDATIONAL), TERAPEUTICO_DEVOCIONAL (DERIVED from TE), and FOCADO_ESPIRITUALIDADE (DERIVED from TE). The admission evaluator verifies immutable source and approval evidence for each model before preview admission. The corrected implementation passed CI run [50695649381](https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/50695649381): 18/18 unit tests and focused Portal-route typecheck.
