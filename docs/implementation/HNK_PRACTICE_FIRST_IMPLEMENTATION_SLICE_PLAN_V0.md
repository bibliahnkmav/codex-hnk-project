# HNK Practice — First Implementation Slice Plan V0

**Status:** PROPOSED IMPLEMENTATION PLAN — not an implementation or release authorization  
**Date:** 2026-12-18  
**Target app:** apps/web  
**Proposed route:** /practice  
**Product entry:** Portal HNK  
**Duration model:** Flexible; no mandatory timer

## 1. Purpose

Define the smallest end-to-end implementation that validates the Portal HNK product direction while reusing existing CODEX runtime contracts and preserving privacy, source provenance, and the declared HNK domain ontology.

This plan follows the merged Product Brief, First Journey, technical feasibility audit, and proposed ADRs. The merge of those documents does not itself change ADR status: ADR-001 through ADR-004 remain **PROPOSED** until explicitly accepted by the project owner.

## 2. First-slice outcome

A user can:

1. Open /practice in the existing CODEX web application.
2. Understand that the Portal is flexible and has no required duration.
3. Explore a small, versioned catalog of approved practices.
4. Open one approved practice with its domain, source, purpose, and instructions.
5. Start the practice through the existing @hnk/quest-engine lifecycle.
6. Pause, resume, or end early without penalty.
7. Return to the Portal.
8. Resume a supported session on the same browser/device after reload, once the local persistence gate is implemented and tested.

The first slice does not require an account, remote synchronization, agent execution, private journaling, XP, canonical Day completion, or a new practice engine.

## 3. Scope

### Included

- Dedicated /practice route under the existing Next.js app shell.
- Portal landing view with welcome, flexible-time statement, catalog, and resumable-session area.
- Thin, versioned practice catalog with stable IDs and source/provenance references.
- One initial practice definition mapped to existing Quest Definition / QuestRuntime concepts.
- Renderer coverage check for every required phase used by that practice.
- Pause, resume, early exit, and return-to-portal behavior.
- IndexedDB progress/snapshot adapter only after ADR-001 is explicitly accepted.
- Accessible responsive layout and automated tests.
- Local-only operation for the supported first flow; offline claims only after explicit cache/offline verification.

### Explicitly excluded

- Replacing the CODEX root homepage.
- Replacing or modifying numbered CODEX Day journeys.
- Modifying Day-specific @hnk/practice-contract evidence builders or @hnk/journey-contract semantics.
- New quest/practice state machine.
- Generic XP, spiritual rank, canonical seals, or Day progression rewards.
- Private reflection persistence before ADR-002 and its security gates are accepted and satisfied.
- Remote account requirement, sync, analytics, telemetry, or AI/Agent processing of intimate content in the MVP.
- New native mobile application.
- 3D world or SIGILKODE runtime dependency.
- Claims that an unimplemented HNK Agent capability is available.

## 4. Preconditions and decision gates

No implementation work that depends on an unaccepted ADR should be treated as approved architecture.

| Gate | Required decision/evidence | Blocks |
|---|---|---|
| G0 — ADR review | Explicit owner disposition of ADR-001 to ADR-004; accepted, revised, or rejected states recorded | Architecture baseline |
| G1 — route and catalog | Confirm /practice, app-shell integration, catalog ownership and schema | Portal UI and content loader |
| G2 — runtime mapping | Confirm first QuestDefinition, required phases, renderer availability, pause/resume semantics | Practice execution |
| G3 — local progress | Accept ADR-001 and define IndexedDB schema/migrations/error handling | Durable local resume |
| G4 — private content | Accept ADR-002 and pass identity/key/recovery/security gates | Persisted private reflections |
| G5 — evidence boundary | Accept ADR-004 and approve any corresponding wording correction separately | Evidence documentation edits |
| G6 — release readiness | Build, typecheck, automated tests, accessibility, browser QA, privacy review | Release candidate |

ADR-003 is the primary architectural decision for route/runtime integration. ADR-001 and ADR-002 govern persistence boundaries. ADR-004 governs documentation scope and must not be interpreted as proof of unimplemented HNK capabilities.

## 5. Recommended first practice

**Candidate:** “Leitura bíblica guiada — primeiro contato com uma passagem aprovada”.

This is a candidate for product validation, not an editorial approval of any passage or translation.

Requirements:
- Select a passage and content package already approved by the HNK-MAV editorial authority.
- Preserve the full Teológico-Espiritual study as the foundation.
- Link the Terapêutico-Devocional and Focado para Espiritualidade models as distinct derived study materials, where those materials are already approved and available.
- Do not compress or rewrite the foundational theological study into the shorter experience.
- Clearly distinguish biblical text, translation notes, interpretation, study, and application.
- Identify the source edition and version.
- If an approved passage/package is not available in the repository, use a neutral Portal orientation/demo fixture for engineering tests and do not fabricate biblical content.

Suggested runtime phases, subject to renderer audit:
1. Orientation and source identification.
2. Reading of the approved passage.
3. Guided observation using approved content.
4. Optional close/next-step instruction.
5. Completion or early exit.

No required journal/reflection phase is included in this first slice.

## 6. Technical work breakdown

### Workstream A — repository preflight

- Inspect current main and the exact app-shell/navigation patterns.
- Confirm current route conventions and server/client component boundaries.
- Locate canonical Quest Definition types, QuestRuntime initialization, ExperienceDirector, renderer registry, and current snapshot-store adapter.
- Locate existing IndexedDB wrappers and schema migration utilities before introducing new infrastructure.
- Locate content loader and validation conventions in @hnk/quest-library.
- Record exact source paths and API contracts in the implementation PR.
- Do not infer current behavior solely from earlier static inspection; re-check current main.

**Deliverable:** source map and implementation note, with no duplicated abstraction.

### Workstream B — catalog contract and content

- Define a small, versioned catalog record referencing approved content and an existing Quest Definition.
- Include stable practice ID, content version, domain ID, title, purpose, source references, optional duration estimate, and availability state.
- Validate uniqueness, source presence, supported version, and Quest Definition reference.
- Keep the catalog as discovery metadata; it must not own runtime state transitions.
- Keep Christian/Biblical and Kardecist categories separately typed and sourced.
- Do not create synthetic numbered Days.

**Deliverable:** validated catalog fixture and loader, with schema tests.

### Workstream C — Portal route and UX

- Add /practice without changing the root home.
- Reuse existing shell, theme, typography, and navigation primitives.
- Implement Portal welcome, start/explore actions, catalog list, practice detail, and return route.
- Display “sem duração obrigatória” and avoid countdowns, streaks, penalties, or progress ranking.
- Show source/provenance before the user starts.
- Include loading, empty, unavailable-content, and error states.
- Support keyboard navigation, visible focus, semantic headings, and narrow screens.

**Deliverable:** responsive Portal and practice detail views.

### Workstream D — Quest Runtime adapter

- Map the selected approved practice to the existing Quest Definition model.
- Use QuestRuntime, ExperienceDirector, and QuestRendererRegistry.
- Audit required phase types against registered renderers before exposing the practice.
- Ensure unsupported required phases produce an explicit error/unavailable state.
- Implement start, pause, resume, phase transition, and early exit through existing lifecycle methods.
- Do not grant XP, canonical completion, rank, or Day seals.
- Preserve the distinction between user action, software observation, resulting runtime state, interpretation, and source reference.

**Deliverable:** one executable practice flow and runtime adapter tests.

### Workstream E — local progress

This workstream is blocked until ADR-001 is explicitly accepted.

- Implement IndexedDB-backed QuestSnapshotStore adapter using existing utilities if available.
- Define schema version, stores, indexes, transaction behavior, migrations, and corruption handling.
- Persist only non-intimate progress and runtime snapshot metadata.
- Handle quota errors, unavailable storage, blocked upgrades, and user deletion.
- Add versioned export/import for the approved non-intimate dataset if included in the first release.
- Explain that browser-local data can be cleared or evicted and is not a durable backup.
- Do not claim offline availability until service/content caching and offline browser tests pass.

**Deliverable:** tested local resume path with documented limitations.

### Workstream F — private reflection boundary

This workstream is blocked until ADR-002 is explicitly accepted and all Vault security gates pass.

- Do not add persisted reflection to the first slice.
- Do not place private prose in generic progress records.
- Do not send reflection to telemetry, analytics, GitHub, agents, or remote services.
- If a later UX experiment includes a text field before Vault readiness, it must be clearly ephemeral and must not imply persistence; preferably omit it.

**Deliverable for first slice:** no private reflection persistence. A future Vault implementation requires a separate PR and security review.

## 7. Test plan

### Unit tests
- Catalog schema/version validation.
- Stable ID and source reference validation.
- Catalog-to-QuestDefinition resolution.
- Runtime adapter state transitions.
- Required renderer availability and missing-renderer failure.
- Pause/resume/early exit behavior.
- IndexedDB schema/migration and snapshot adapter, if G3 passes.
- Export/import validation and failure rollback, if included.

### Integration tests
- Portal list → practice detail → runtime start.
- Runtime pause → return to Portal → resume.
- Runtime early exit → return without completion/reward.
- Browser reload → resume from local snapshot, if G3 passes.
- Existing CODEX Day routes and completion flows remain unaffected.

### Privacy tests
- No reflection/prose fields in progress records.
- No private text in telemetry or event payloads.
- No unexpected network requests from the first local-only flow.
- No private content in URL, console logs, errors, or analytics.
- No fabricated user ID or implicit Vault enrollment.

### Accessibility and browser QA
- Keyboard-only journey.
- Visible focus and semantic labels/headings.
- Responsive desktop/mobile viewport checks.
- Reduced-motion compatibility.
- Browser storage unavailable/quota failure behavior.
- Offline tests only for explicitly claimed offline capabilities.

### Commands and evidence

Before execution, record the actual package manager and repository scripts from current main. Run only commands that exist in the repo and preserve logs/results. A test is PASS only with an actual successful execution result. Static source inspection is not a substitute for test execution.

## 8. Release gates

The first slice may be proposed for release only when:
- all required ADR decisions have explicit accepted/revised status;
- catalog and content provenance are validated;
- the selected QuestDefinition is supported by registered renderers;
- runtime lifecycle tests pass;
- persistence tests pass if local resume is claimed;
- privacy and telemetry boundary tests pass;
- accessibility and responsive checks pass;
- existing Day journeys remain unaffected;
- user-facing privacy/storage limitations are accurate;
- release and deployment gates required by CODEX governance are satisfied.

Merge, build, or deployment initiation alone does not establish production acceptance.

## 9. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Accidental second quest engine | Keep catalog/discovery thin and delegate execution to QuestRuntime |
| Day-specific contract leakage | Preserve Day contract boundaries; do not use Day IDs for generic practices |
| Unapproved biblical content | Use only HNK-MAV-approved source packages; otherwise use neutral engineering fixtures |
| False privacy promise | No persisted reflection before Vault gates pass |
| Browser data loss | Explain evictability; offer validated export only if implemented |
| False offline claim | Test all assets/routes under offline conditions before claiming support |
| Ontology overreach in technical docs | Describe instrumentation scope without adjudicating HNK ontology |
| Scope expansion | One route, one practice, one runtime path; defer agents, sync, 3D, and rewards |

## 10. Definition of done for the first technical slice

- /practice exists as a separate route.
- The Portal presents the approved practice catalog.
- One approved practice can be executed by the existing QuestRuntime.
- Pause, resume, and early exit work.
- No second engine is introduced.
- Existing Day routes/contracts are unchanged.
- No generic XP, rank, or canonical seal is granted.
- No persisted private reflection exists in this slice.
- Local progress persistence is claimed only if ADR-001 is accepted and tests pass.
- Source provenance and tradition labels are visible.
- Automated, accessibility, privacy, and browser QA evidence is attached to the implementation PR.
- The PR clearly distinguishes specified, implemented, tested, merged, deployed, and production-accepted states.

## 11. References

- docs/product/HNK_PRACTICE_PRODUCT_BRIEF_V0.md
- docs/product/HNK_PRACTICE_FIRST_JOURNEY_V0.md
- docs/architecture/HNK_PRACTICE_TECHNICAL_FEASIBILITY_AUDIT_V0.md
- docs/architecture/decisions/ADR-001-local-first-practice-progress.md
- docs/architecture/decisions/ADR-002-private-reflection-and-vault-boundary.md
- docs/architecture/decisions/ADR-003-portal-and-quest-runtime-integration.md
- docs/architecture/decisions/ADR-004-technical-evidence-and-hnk-ontology.md
