# HNK Practice — Implementation Preflight and Portal Shell V0

**Status:** IMPLEMENTATION IN PROGRESS — Portal shell only; not a complete practice journey  
**Date:** 2026-12-18  
**Route:** `/practice`  
**Branch:** `implementation/hnk-practice-portal-shell-v0`

## 1. Verified repository state

This implementation branch was created from the current `main` after PR #6 was merged. The following source paths were re-inspected before implementation:

- `apps/web/app/layout.tsx` — shared Next.js root layout, hydration gate, HNK runtime provider, and `CodexShell`.
- `apps/web/app/_components/CodexShell.tsx` — shared navigation and viewport shell.
- `apps/web/app/page.tsx` — existing CODEX 365 editorial home; left unchanged.
- `apps/web/app/_components/PortalHome.tsx` and `portal-home.css` — existing Kether/Chokhmah/Binah tree, not the HNK Practice product portal.
- `packages/quest-engine/src/types.ts`, `runtime.ts`, `experience-director.ts`, `renderer-registry.ts`, `registry.ts`, and `persistence.ts`.
- `packages/practice-contract/src/types.ts` — existing Day-bound session identity and evidence contract.
- `packages/quest-library/src/library.ts`, `portal-library.ts`, and `types.ts` — current bundled Quest library and loader contracts.

The repository remains a Next.js 16 / React 19 app in the pnpm workspace. The web package declares `build`, `typecheck`, and `test` scripts.

## 2. First implementation increment

This branch adds:

- A dedicated App Router page at `apps/web/app/practice/page.tsx`.
- A scoped responsive stylesheet at `apps/web/app/practice/page.module.css`.
- Portuguese product copy reflecting flexible duration, user-controlled pauses, and no penalty for stopping.
- Planned areas: CODEX-HNK-owned study/development, reflection, and HNK creation.
- An explicit empty/preparation state: no practice is advertised as executable until its content, sources, permissions, and runtime mapping are validated.
- A direct return link to the existing CODEX home and a link to Day 001 for the existing numbered journey.

The root home, numbered Day routes, Day-specific contracts, and global navigation were not changed. The route uses the existing root layout and CodexShell automatically.

## 3. Runtime integration finding — generic practice boundary

The current runtime is reusable, but the existing Quest Definition and registry have a Day-oriented boundary:

- `QuestDefinition` currently requires `day`, `canonical`, and the Day-oriented runtime metadata shape.
- `QuestRegistry.register()` indexes definitions by Day and rejects values outside 1–365.
- `@hnk/quest-library` currently bundles and loads Day-based quest/canon/pack triples.
- `@hnk/practice-contract` uses `PracticeSessionIdentity.day` and Day-specific evidence semantics.
- `QuestRuntime` and `ExperienceDirector` operate on the phase lifecycle and do not themselves need a fabricated Day identity for the transitions.

Therefore, the generic Portal catalog must not invent a Day number or reuse Day-specific evidence contracts as a shortcut. The next runtime work should introduce a clearly scoped, Day-independent runtime definition/adapter that is structurally compatible with the existing phase lifecycle while leaving Day registry and canonical progression semantics intact. This design must be tested against existing Day flows before it is used by Portal practices.

## 4. Content and source gate

This shell selects no external source content. Any future practice must use a source legitimately governed by its source authority and admitted through CODEX-HNK's catalog gates. External sources, including Bíblia HNK-MAV, may be referenced modularly under DEC-2026-12-21-007. Immutable provenance, exact-version approval, rights for the intended use, safety review, and domain classification must be verified before listing, preview, or execution.

The Bíblia HNK-MAV remains an independent editorial project and its repository is read-only for CODEX-HNK. Its materials may be consulted, referenced, audited for provenance, and incorporated modularly under DEC-2026-12-21-007. This shell still selects no external source content. Any later copy/adaptation requires explicit rights clearance for each component and must preserve source identity, approval status, and attribution. If no eligible source is available, engineering fixtures must remain neutral and must not be presented as authored domain content.

Kardecist materials, when introduced, retain their own source and domain labels and must not be silently blended with other domains.

## 5. Persistence and privacy gates

- This shell stores no user data and has no journal/reflection field.
- No telemetry, analytics, remote sync, or agent processing is introduced.
- Generic non-intimate progress persistence remains governed by accepted ADR-001 and requires an IndexedDB schema/adapter plus migration, corruption, quota, deletion, export/import, and resume tests before it is claimed.
- Private reflection remains excluded from this increment. ADR-002's identity, key lifecycle, encryption, recovery, deletion, and security gates must pass before any persisted private content is enabled.
- No offline guarantee is made by this route; route/content caching must be tested separately before an offline claim.

## 6. Validation status

This increment was authored through GitHub source operations. No local checkout, dependency installation, Next.js build, TypeScript check, automated test, browser walkthrough, accessibility audit, or production deployment was executed in this environment.

Accordingly, this document does not claim that the route has passed build, typecheck, automated, accessibility, browser, security, or release validation. Those checks remain required before merge/release acceptance.

## 7. Next implementation sequence

1. Validate this route shell through repository CI and a browser walkthrough.
2. Define and test a Day-independent runtime definition boundary without changing Day progression.
3. Inventory approved content and identify the smallest first practice with complete renderer coverage.
4. Add a versioned, source-linked Portal catalog and a loader that does not pretend to be the Day library.
5. Implement one approved practice through the existing `QuestRuntime`, with start/pause/resume/early exit and renderer coverage tests.
6. Implement the ADR-001 IndexedDB snapshot adapter and non-sensitive progress schema only after its failure and privacy tests are present.
7. Keep private reflection persistence out of scope until ADR-002 security gates pass.
