# HNK Practice — Content Catalog Contract V0

**Status:** Active generic contract; external Bible domain excluded from CODEX-HNK.
**Scope:** CODEX-HNK practice catalog, source provenance, rights, and admission.
**Implementation:** `packages/practice-catalog`.

## 1. Purpose

Define the governed boundary for discovering and presenting practices across CODEX-HNK domains while using the existing `@hnk/quest-engine` for eligible phase-based execution.

The catalog is a discovery and admission layer. It is not a second runtime, editorial authority, source repository, Day registry, or mechanism for awarding XP, rank, seals, or spiritual status.

## 2. Domain boundary

The catalog supports only domains explicitly owned by CODEX-HNK and represented in its current schema. Each domain must retain its own identity, sources, terminology, and provenance. A domain label does not imply doctrinal equivalence. Cross-domain comparison must be explicitly designed and labeled.

The independent Bíblia HNK-MAV project and all of its editorial, textual, study, translation, source, and operational work are outside CODEX-HNK. No Bible HNK-MAV content or dependency may be admitted to this catalog. The CODEX-HNK catalog must not reference, synchronize, copy, audit, translate, or operationalize that project.

## 3. Record model

The implemented TypeScript contract is schema version 3.0.0 and is defined in `packages/practice-catalog/src/types.ts`. A catalog entry contains:

- schema version, stable practice ID, catalog version, lifecycle, domain, title, and summary;
- flexible duration guidance;
- immutable source references, with repository, path, commit, blob SHA, content ID, content version, content type, editorial status, and approval reference;
- rights decisions and permitted uses;
- immutable runtime definition reference;
- optional renderer-coverage and safety-review evidence;
- admission metadata and blockers.

Unknown fields are rejected. Any incompatible schema change requires a new schema version. Source references may describe any properly governed CODEX-HNK source; they must not identify the independent Bible project.

## 4. Admission levels

Admission is fail-closed and distinguishes discovery from execution.

### LISTED

An entry may be listed when its schema, stable identity, domain, title, summary, and source metadata are structurally valid. Listing does not authorize display of source text or execution.

### PREVIEWABLE

An entry may be previewed only when immutable source references are verified, the exact content version is identified, and explicit permission evidence covers preview.

### EXECUTABLE

An entry may be executable only when source identity and approval are verified; rights cover the intended use; source labels and provenance are visible; all reachable Quest phases have registered renderers; runtime references validate; and safety/privacy review passes.

Missing, expired, contradictory, or unverified evidence blocks advancement. The evaluator, not the stored admission label, determines the effective level.

## 5. Runtime boundary

- Catalog entries reference a Day-independent `QuestRuntimeDefinition`.
- Execution reuses the existing `QuestRuntime`, `ExperienceDirector`, and `QuestRendererRegistry`.
- Renderer coverage is checked at admission.
- The catalog does not own phase transitions, snapshots, or session state.
- Generic practices do not enter Day-specific quest, practice, or journey contracts.
- No fake Day fields, XP, canonical seals, rank, spiritual status, or Day completion are introduced.

## 6. Privacy and data boundaries

- Catalog metadata contains no private reflection, prayer, dreams, health information, voice transcripts, or intimate personal narrative.
- Progress and runtime snapshots remain outside the content catalog.
- Generic progress persistence follows ADR-001.
- Private reflection persistence remains blocked by ADR-002 until its identity, key lifecycle, recovery/loss, deletion, and security gates pass.
- The catalog adds no telemetry or analytics.

## 7. Package placement and validation

The separate `@hnk/practice-catalog` package depends on `@hnk/quest-engine` types. It keeps generic catalog discovery/admission separate from Day-oriented bundles and runtime execution.

Validation must cover schema shape, domain/lifecycle/admission values, immutable source identity, rights scope, renderer coverage, safety/privacy evidence, rejection of private payloads, and isolation from Day progression. Typecheck, unit tests, web checks, and browser checks are separate evidence gates.

## 8. Scope history

Earlier versions of this contract included a Christian/Biblical catalog domain, study-model rules, and dependencies on the independent Bíblia HNK-MAV project. Those provisions are superseded and removed from the active contract by the owner's scope determination of 2026-12-21. They must not be revived from historical commits or records.

The independent Bible project is not a CODEX-HNK domain, dependency, source provider, or integration target.
