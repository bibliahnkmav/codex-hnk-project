# HNK Practice — Catalog and Admission Design

**Status:** Active generic design; modular Bible HNK-MAV source integration permitted under DEC-2026-12-21-007.
**Implementation:** `packages/practice-catalog`
**Runtime:** Existing `@hnk/quest-engine`

## 1. Purpose

Define the smallest governed boundary that allows HNK Practice to discover and present practices across CODEX-HNK domains while executing eligible phase-based practices through the existing Quest Engine.

The catalog is a discovery and admission layer. It is not a second runtime, editorial authority, duplicated content repository, Day registry, or mechanism for awarding XP, rank, seals, or spiritual status.

## 2. Runtime and package baseline

The design preserves the existing Day-independent `QuestRuntimeDefinition` and renderer coverage checks. Generic Portal entries must not be forced into Day-shaped quest bundles, packs, session contracts, or progression types.

The package `@hnk/practice-catalog` owns the versioned catalog schema, structural validation, in-memory loading, and evidence-driven admission evaluation. It depends on Quest Engine types but does not own runtime transitions or session state.

## 3. Current domain vocabulary

The catalog schema represents CODEX-HNK-owned domains only:

- `KARDECIST_STUDY`
- `REFLECTION`
- `INTELLECTUAL_DEVELOPMENT`
- `PROFESSIONAL_DEVELOPMENT`
- `HNK_CREATION`

A domain identifies the source/context of a practice; it does not claim equivalence between traditions. Comparative work must be explicit, separately described, and sourced from the domains actually involved.

The independent Bíblia HNK-MAV remains a separate editorial authority and source repository. CODEX-HNK may reference relevant materials through immutable source references and may admit them only when exact-version approval and rights evidence support the intended use. Catalog validators must preserve source identity and must not claim ownership of the editorial workflow.

## 4. Record and evidence model

The TypeScript contract is schema version 3.0.0 and is authoritative for field shape. Catalog entries include stable identity, schema/catalog versions, lifecycle, domain, title, summary, flexible duration, immutable source references, rights decisions, runtime definition reference, optional renderer/safety evidence, and admission metadata.

Source identity must be immutable and verifiable: repository, path, commit SHA, blob SHA, content ID, and content version. Content type, editorial status, and approval reference must also be explicit. Derived-source lineage may represent external sources, including Bíblia HNK-MAV, when a CODEX-HNK artifact genuinely derives from them. It must preserve the upstream identity and distinguish source text from adaptation.

Unknown fields are rejected. Private user content is never accepted as catalog metadata.

## 5. Admission levels

### LISTED
Structural validity and stable identity permit metadata listing only. Listing does not authorize source-text display or execution.

### PREVIEWABLE
Requires verified immutable source identity and explicit rights evidence for preview.

### EXECUTABLE
Requires verified source and exact-version approval, rights for execution, visible provenance, complete renderer coverage, a verified runtime definition, and safety/privacy review.

The evaluator is fail-closed. Stored admission metadata is descriptive only; the effective level is recomputed from evidence. Missing or contradictory evidence blocks advancement.

## 6. Runtime boundary

- Reuse existing `QuestRuntime`, `ExperienceDirector`, and `QuestRendererRegistry`.
- Check every reachable phase, including optional phases, for renderer coverage.
- Keep catalog discovery separate from runtime state, snapshots, and session persistence.
- Keep generic practices outside Day-specific Quest/Practice/Journey contracts.
- Do not introduce fake Day progression, XP, seals, rank, or spiritual status.

## 7. Privacy and safety

Catalog records contain no private reflection, prayer, dream, health, voice transcript, or intimate narrative payloads. Progress and session snapshots remain outside the catalog. Generic local progress follows ADR-001. Private reflection persistence remains blocked by ADR-002 until all security and recovery gates pass.

## 8. Validation and implementation evidence

The package must validate schema, domain, lifecycle, admission values, immutable source references, rights scope, runtime references, renderer coverage, safety/privacy evidence, and private-payload rejection. Focused typecheck and unit tests do not imply full web build, browser E2E, content approval, rights clearance, or release readiness.

## 9. Superseded history

The prior 2026-12-21 exclusion of all Bible HNK-MAV references and integration was superseded by DEC-2026-12-21-007. The current schema remains 3.0.0 and does not yet implement a dedicated biblical-study domain or TE/TD/FE-specific dependency validation. Evaluate those changes separately with a versioned schema, migration and tests. The source repository remains independent and read-only for CODEX-HNK; integration does not authorize edits to it or transfer editorial authority.
