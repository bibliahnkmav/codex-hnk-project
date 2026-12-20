# ADR-003 — Portal HNK and Existing Quest Runtime Integration

**Status:** ACCEPTED — explicitly approved by the project owner on 2026-12-18  
**Date:** 2026-12-18  
**Scope:** Portal route, practice catalog, quest execution, CODEX Day boundaries, and domain provenance

## Context

The approved product direction establishes Portal HNK as the primary entry and flexible duration as the initial model. The current CODEX web root is an existing CODEX 365/editorial experience, while the current PortalHome is a Kether/Chokhmah/Binah tree. Neither is the HNK Practice portal described in the Product Brief.

The source audit found a reusable quest engine:

- `QuestRuntime` supports active, paused, interrupted, safety-stop, evidence-pending, and complete states, with snapshot/restore and checkpoints.
- `ExperienceDirector` resolves phases, optional/required availability, and resume behavior.
- `QuestRendererRegistry` provides the renderer adapter boundary.
- `@hnk/quest-library` currently loads Day-oriented definitions and packs; it is not yet a general cross-domain Portal catalog.
- `@hnk/practice-contract` and `@hnk/journey-contract` have Day-specific responsibilities and should retain them.
- Generic practices are not automatically authorized to grant CODEX XP, canonical progression, or completion seals.

## Decision

1. Add HNK Practice as a distinct web experience at **`/practice`** in `apps/web`.
2. Do not replace the existing root home or the current numbered Day experience in the first implementation. Integrate the new route into navigation after its first journey is validated.
3. Build a thin, versioned, source-linked practice catalog. Each entry references approved content and, where applicable, an existing `QuestDefinition`; the catalog is not a second execution engine.
4. For phase-based practices that fit the existing model, adapt the approved practice definition to `QuestRuntime`, `ExperienceDirector`, and `QuestRendererRegistry`. Reuse the existing lifecycle and snapshot semantics.
5. Verify renderer coverage for every required phase type used by the first practice. Missing required renderers must fail visibly; they must not silently complete or skip a phase.
6. Preserve the existing Day contracts:
   - `@hnk/practice-contract` remains responsible for its current Day-oriented session/evidence semantics.
   - `@hnk/journey-contract` remains responsible for numbered Day navigation/progression.
   - Existing canonical completion and server-authoritative seals remain on their governed path.
7. Do not create a second practice/quest state machine and do not model cross-domain personal practices as fake numbered CODEX Days.
8. Do not award XP, rank, canonical completion, or spiritual status for generic personal practices unless a separately approved existing governance contract explicitly authorizes that outcome.
9. Preserve domain and source provenance in the catalog:
   - Christian spiritual and biblical practices identify their Christian/Biblical sources.
   - Kardecist study identifies its own sources and framework and remains distinct from Christian biblical canon.
   - Comparative study, if introduced, must be explicit and critically framed rather than silently syncretic.
   - HNK ontology is preserved as the project's declared domain foundation; software capability/implementation status is described separately and accurately.
10. Keep agent participation out of the first execution slice unless a specific agent capability is already implemented, tested, and explicitly authorized for that flow. Do not present conceptual HNK Agent capabilities as available runtime behavior.

## Consequences

**Positive**
- Adds a dedicated Portal without destabilizing the existing CODEX home or Day journey.
- Reuses the established quest lifecycle and renderer boundaries.
- Keeps generic practice separate from canonical progression.
- Preserves source provenance and distinctions among study traditions.

**Costs and risks**
- The catalog package and read-only `/practice` loader integration are implemented; live approved content feed and evidence-backed admission remain pending.
- The first practice must be chosen to fit currently supported phase/renderers.
- Navigation and visual integration require product review.
- Some practice types may need renderer work, but not a new engine.

## Required implementation gates

- Confirm route and layout integration with the existing Next.js app shell.
- Define the catalog schema, validation, versioning, source references, and loader behavior.
- Map the first practice to existing QuestDefinition/phase types.
- Verify all required renderers and accessible controls.
- Verify pause/resume, snapshot/restore, early exit, and same-device persistence.
- Verify that no generic practice invokes Day completion, XP, rank, or canonical seals.
- Verify Christian and Kardecist content labels/source references remain distinct.
- Verify that no unsupported HNK Agent capability is presented as implemented.
- Complete responsive and accessibility checks.

## Acceptance criteria

- `/practice` opens without replacing the existing root CODEX home.
- A user can discover and begin an approved practice without a mandatory duration.
- A supported practice runs through the existing Quest Runtime.
- Pause, resume, and early exit work without penalty.
- Required phase renderers are present and tested.
- Generic practices do not alter CODEX Day progression or award unauthorized XP/seals.
- Content provenance and domain distinctions are visible.
- No duplicate practice engine is introduced.

## Rejected alternatives

- **Replace the root CODEX home immediately:** rejected for the first slice because it risks destabilizing the existing product surface before the Portal journey is validated.
- **Build a new HNK Practice engine:** rejected because `@hnk/quest-engine` already owns the relevant runtime lifecycle.
- **Force all practices into numbered Days:** rejected because the Portal is flexible and cross-domain, while the existing journey contract is intentionally Day-oriented.
- **Grant XP for every personal practice:** rejected because no such generic progression authorization was established by the audit.

## Open questions

- Which first practice has complete renderer coverage, approved sources/rights and the smallest privacy risk?
- Which existing navigation component should expose `/practice` after product review?

## References

- `docs/product/HNK_PRACTICE_PRODUCT_BRIEF_V0.md`
- `docs/product/HNK_PRACTICE_FIRST_JOURNEY_V0.md`
- Technical feasibility audit from branch `product/hnk-practice-brief-v0` (source inspection only).
- Accepted catalog/admission design V1: `docs/architecture/HNK_PRACTICE_CATALOG_ADMISSION_DESIGN_V1_2026-12-20.md` (owner-approved via AS on 2026-12-20; implementation contract for the separate `@hnk/practice-catalog` package).


## Accepted implementation follow-up — HNK Practice catalog

The owner accepted the catalog/admission design V1 via AS on 2026-12-20. The separate package `@hnk/practice-catalog` is the approved boundary; it references immutable source and runtime artifacts, validates metadata, and evaluates LISTED / PREVIEWABLE / EXECUTABLE admission. This implementation does not replace QuestRuntime, alter Day contracts, approve any source content, grant distribution rights, or publish an executable practice.


## Catalog implementation and Portal integration status — 2026-12-20

The owner approved the separate `@hnk/practice-catalog` package via AS. The package now contains a versioned contract, strict structural validator, in-memory loader, evidence-driven admission evaluator and 15 focused tests. The evaluator delegates renderer-coverage assertion to the existing Quest Engine boundary; it does not create a second runtime.

The catalog-specific CI run [50695077032](https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/50695077032) passed: Quest renderer contract compilation, catalog typecheck and all 15 tests passed. The Portal integration is published in `apps/web/app/practice`; its focused route typecheck passed in CI run [50695243013](https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/50695243013).

The Portal catalog record source is deliberately empty. It renders no source text, offers no preview or execution action, and does not admit any practice. The full web-app typecheck remains blocked by two unrelated existing TS7016 errors in `LivingBook.tsx` and `HnkGlyph.tsx`; no changes to those files were made.

Remaining acceptance gates: choose a first practice; verify its immutable source, editorial approval and rights; validate safety/privacy; confirm renderer coverage and runtime definition; then perform full build, browser E2E, accessibility and operational verification. No practice is RELEASED or EXECUTABLE.


**Latest verification update:** the focused CI workflow passed on commit `d272bf3d03c54f75492f12552f0758ea78634690` (run [50695422931](https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/50695422931)): Quest renderer contract compilation, catalog typecheck, 16/16 catalog unit tests and focused `/practice` route typecheck. Tests explicitly verify that a stored EXECUTABLE label cannot bypass rights evidence and that missing safety/privacy review blocks execution.


**Biblical content readiness gate:** a separate CODEX-HNK audit at `docs/audits/HNK_PRACTICE_FIRST_BIBLICAL_CONTENT_READINESS_2026-12-20.md` records that the HNK-MAV text of Psalms 23 and 91 is approved, but the three official studies are NOT_INICIADO and the operational TE/TD/FE package remains EM_REVISAO. No first biblical practice can be admitted yet. The recommended candidate is Salmo 23, subject to owner confirmation and HNK-MAV package approval. No rights or publication permission is inferred.


## Owner-approved HNK-MAV study-model dependency clarification — 2026-12-20

The catalog contract referenced by this ADR now uses the owner-approved HNK-MAV dependency chain TE → TD → official FE. FE-NA remains an optional separate contextual modality. The package schema is 2.0.0 because the dependency validation semantics changed incompatibly. This clarification does not alter ADR-003 runtime boundaries, approve the HNK-MAV operational study package, grant reproduction/distribution rights, or admit content. Implementation and CI evidence are tracked in the catalog design and central decision register.


The schema 2.0.0 representation preserves both official FE relationships explicitly: `derived_from` points to TERAPEUTICO_DEVOCIONAL, while `foundation_ref` points to TEOLOGICO_ESPIRITUAL. This is lineage metadata only; it does not create a new study model or alter HNK-MAV source authority.
