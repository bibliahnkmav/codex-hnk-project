# CODEX-HNK — Day 1 Improvement Register V0

**Purpose:** consolidate improvement opportunities identified by comparing the Day 1 pedagogical specification with the current product definition, canonical block manifest, safety policy, editorial reconciliation and web implementations.

**Status:** proposed audit backlog. None of the items below is automatically approved for implementation. Canonical text changes require the editorial process and source SHA update. Product-layer changes must preserve existing Day progression and contracts unless an explicit decision authorizes otherwise.

## Executive assessment

The Day 1 design is pedagogically coherent at a high level, but its release readiness is constrained by inconsistencies between documents and implementations, legacy content in a fallback component, incomplete proof of privacy/runtime behavior, and gaps in how learning outcomes are made visible to the participant.

The work should be sequenced: resolve release blockers and safety/content integrity first; then improve pedagogical mediation and usability; finally refine assessment and the reusable Days model.

## Priority legend

- **P0 — release blocker:** resolve before treating Day 1 as a canonical production experience.
- **P1 — high value:** required to make the experience clear, safe, coherent and genuinely usable.
- **P2 — enhancement:** improve learning quality, accessibility or future reuse after core correctness is established.

## P0 — Resolve before canonical production

### D1-P0-01 — Reconcile canonical voice ordalia with the completion contract
**Finding:** the canonical block manifest still contains wording that requires validating a voice recording and promises an additional 150 XP. The editorial reconciliation says vocal practice is required, recording is optional, and the first completion awards 150 XP with no additional XP for recording.

**Decision and implementation:** the project owner approved the exact prepared 26-word amendment on 2026-12-18. It has now been applied to `canon/capitulo-01-kether/dia-001.md` in `bibliahnkmav/codex-hnk-project`, designated by the owner as the sole operational source. The canonical blob SHA, block manifest, runtime projection, quest definition and editorial reconciliation have been synchronized. Automated and end-to-end validation remain pending.

**Acceptance criteria:**
- Canonical source and synchronized bundle carry the approved amendment and new SHA. (Implemented; validation pending.)
- Vocal practice remains required; recording remains opt-in.
- No extra XP is awarded for recording.
- UI, backend and documentation state the same rule.

### D1-P0-02 — Reconcile audio specification and status
**Finding:** the Day 001 quest definition previously described Theta/432 as pending while its quest JSON and audio manifest marked a 432/438 Hz binaural profile as published and production-enabled. The Golden V2 Day 001 experience implements the separate 528 Hz ritual tone; it does not expose the Theta profile in that flow.

**Owner decision and implementation:** the 432/438 Hz mapping is preserved as an HNK product decision (432 Hz left carrier, 438 Hz right carrier, 6 Hz difference), not attributed to the Canon. For Day 001, the profile is now classified as experimental, excluded from the release payload, and production-disabled. The 528 Hz Jachin operator remains the active audio practice. The shared runtime/profile remains available for separately governed Days; this Day 001 decision does not silently change those configurations.

**Validation still required:** verify the rendered asset/hash, actual per-channel frequencies, stereo routing, headphone disclosure, bounded/user-controlled volume, pause, immediate stop, and browser/device compatibility. No neurological or therapeutic outcome is claimed.

**Acceptance criteria:**
- Day 001 quest JSON, audio manifest, quest pack and editorial documentation agree that Theta/432 is experimental and disabled for production. (Source changes prepared; validation pending.)
- The 528 Hz ritual operator remains independent and active.
- The optional Theta phase cannot start through the generic Web/Expo phase renderer while marked unavailable.
- The profile is not included in the Day 001 release payload.
- Audio behavior is validated before any later enablement.

### D1-P0-03 — Remove unsafe or obsolete fallback canonical copy from active rendering paths
**Finding:** `Day001ImmersiveExperience.tsx` contains a local FALLBACK with older instructions including forced eyelid fatigue/paralysis, deep trance, guaranteed dream recall, claims about disabling a brain hemisphere and recording requirements. The current safety policy contradicts these instructions. A fallback that can render without an explicit source/version validation can expose stale content.

**Improvement:** fail closed for canonical practice execution when source validation fails. If a reading-only educational fallback is retained, it must be visibly labeled, use approved safe guide copy, and never present obsolete canonical instructions as current executable guidance. Preserve the historical source for audit; do not silently rewrite canonical content in the renderer.

**Acceptance criteria:**
- Source mismatch/offline states cannot launch a canonical completion session.
- No obsolete fallback instructions are displayed as active practice instructions.
- Fallback state is clearly labeled and cannot award canonical XP or seals.
- Safety stop and return guidance remain available.

### D1-P0-04 — Verify the privacy boundary against actual persistence
**Finding:** design documents describe Vault-only private text and encrypted local recording, while web components include user-entered fields and session/evidence flows. The available source inspection does not establish that every private field is encrypted, isolated, recoverable or excluded from telemetry/backend payloads.

**Improvement:** trace every user field from UI to state, browser storage, network request, database, logs and analytics. Until key lifecycle, recovery, deletion and security controls are verified, keep free-text reflection and personal meaning ephemeral or local-only with clear warnings; do not claim encrypted Vault persistence unless demonstrated.

**Acceptance criteria:**
- Data-flow inventory exists for anchor, distractions, reflection, voice and phenomenology.
- No private free text, prayer, dreams or voice reaches analytics/logs/backend in plaintext.
- User-facing privacy copy matches actual behavior.
- Deletion, loss and recovery behavior is documented and tested.

### D1-P0-05 — Validate completion contract end-to-end
**Finding:** the product definition requires three practices, return gates, three distractions, Soul Mirror and voluntary completion. The inspected Golden V2 component includes its own `canSeal` logic and calls backend functions; the broader repository also contains a legacy immersive implementation. The audit has not established that every path enforces the same versioned contract.

**Improvement:** define the one production entry point and ensure UI and backend enforce the same contract ID and evidence schema. Prevent alternate or legacy routes from bypassing required phases.

**Acceptance criteria:**
- One authoritative Day 1 route and runtime are documented.
- Backend validates `HNK-KETHER-D001-COMP-V2` and required evidence.
- Duplicate completion is idempotent.
- Pausing, resuming, interruption and safety stop have explicit, tested behavior.
- Legacy path cannot award XP or seal the Day through a weaker contract.

### D1-P0-06 — Confirm source rights and content distribution authorization
**Finding:** CODEX content policy requires rights confirmation before bundling canonical source content. The Day 1 definition points to an external canonical source; the presence of content in the repository does not itself establish a distribution license.

**Improvement:** record source owner, permission/license, scope of use, version and provenance before bundling or publishing canonical text.

**Acceptance criteria:**
- Rights evidence and permitted distribution scope are recorded.
- Release catalog fails closed if rights metadata is absent or insufficient.

## P1 — Pedagogy and usability

### D1-P1-01 — Add a clear learning objective before each practice
**Finding:** the experience explains doctrine, kavanah and ordalia, but the participant needs a plain-language explanation of what each practice is intended to develop.

**Improvement:** add a short GUIDE block before Jachin, Boaz and the Middle practice: objective, steps, what to observe, what is not expected, and how to stop.

**Acceptance criteria:** a first-time user can state what to do and why before starting each practice.

### D1-P1-02 — Distinguish CANON, GUIDE, GUIDE_SAFETY and SYSTEM visually and semantically
**Finding:** the quest definition requires voice separation. The UI should make source text, pedagogical explanation, safety guidance and system status unmistakable.

**Improvement:** apply consistent labels and accessible visual treatment, including screen-reader semantics; never silently paraphrase canon as if it were the source.

**Acceptance criteria:** a user can identify which text is canonical and which is guidance or system instruction.

### D1-P1-03 — Improve the Boaz practice framing
**Finding:** the canonical text contains language about forcing eyelid relaxation, paralysis and trance, while the safety policy prohibits force and distress. The product layer needs a safe, comprehensible operational instruction.

**Improvement:** retain the historical canonical text for editorial review, but place an explicit safety guide before execution. Reframe the product activity as comfortable relaxation and observation, not hypnosis, paralysis or dream control. Do not imply clinical benefit.

**Acceptance criteria:** no user is instructed to force eyelids, induce paralysis or continue through discomfort.

### D1-P1-04 — Clarify the purpose of the three distractions
**Finding:** asking users to identify three distractions can be interpreted as a demand to eliminate or ban them.

**Improvement:** ask the user to identify, classify and choose one realistic response to each distraction (reduce, schedule, accept, or seek support). Avoid punitive framing and unrealistic promises of total elimination.

**Acceptance criteria:** the user finishes with three observations and at least one feasible next action, without treating unavoidable distractions as failure.

### D1-P1-05 — Make the learning outcomes visible at the end
**Finding:** the user needs a meaningful synthesis, not only an XP award and seal.

**Improvement:** show a short completion summary: concepts encountered, practices completed, three distraction count, personal reflection prompt, and one learning takeaway. Do not expose private free text in the summary unless it remains local and the user explicitly chooses to view it.

**Acceptance criteria:** the participant can explain what was completed and what was learned without relying on XP alone.

### D1-P1-06 — Clarify the symbolic correspondences
**Finding:** Kether, Atziluth, Vehuiah, Neófito, O Louco, Fehu, Hexagrama 1 and Dai Koo Myo are introduced in a dense opening sequence.

**Improvement:** present a concise “what it is / why it appears here / source tradition” explanation for each correspondence. Clearly label the map as the HNK arrangement and avoid implying that all systems share the same origin or doctrine.

**Acceptance criteria:** the user can recognize the correspondences without confusing their distinct traditions.

### D1-P1-07 — Make interruption and return behavior consistent
**Finding:** safety policy requires pause, stop and return gates, but the full flow needs practical validation across every practice and reload/resume path.

**Improvement:** standardize pause, stop, safety stop, return confirmation, resume and progress preservation. Explain what is saved and what is not.

**Acceptance criteria:** interruption never penalizes the user or falsely records completion; the user can resume from a safe checkpoint.

### D1-P1-08 — Resolve contradictory completion and data copy
**Finding:** different components and definitions may show different session modes, offline/fallback claims, source verification and privacy statements.

**Improvement:** create one shared source of truth for status labels, session mode, source verification, privacy copy and completion state.

**Acceptance criteria:** no component says data is private/local/encrypted or canonical-verified unless the runtime proves that state.

### D1-P1-09 — Add accessibility and reduced-motion review
**Improvement:** test keyboard-only navigation, screen-reader labels, focus order, contrast, zoom/reflow, timer announcements and reduced-motion settings. Avoid making animation or sound essential to completion.

**Acceptance criteria:** all required tasks can be completed without relying on color, sound, animation or precise motor gestures.

## P2 — Learning quality and reusable Days model

### D1-P2-01 — Add a short knowledge check
Use 3–5 non-punitive questions to verify recognition of Kether, the three movements and the difference between experience and interpretation. Allow review and retry; do not gate XP on perfect recall unless separately approved.

### D1-P2-02 — Add a practice reflection rubric
Offer optional prompts: what I intended, what I noticed, what interrupted me, what I did, what I learned. Keep private answers out of analytics and remote processing.

### D1-P2-03 — Provide a flexible duration mode
Keep the canonical reference durations, but consider an explicitly labeled shorter practice mode for accessibility and constrained contexts. Any alternate duration must be approved and must not silently alter canonical evidence or progression.

### D1-P2-04 — Explain progress and rewards
Show what counts toward completion, why 150 XP is awarded, and what Kether First Spark means. Avoid suggesting XP measures spiritual worth, belief or depth of experience.

### D1-P2-05 — Build a reusable Day template from the Day 1 evaluation
After user testing, extract reusable structures: threshold, orientation, concept reveal, reading, practice, safety/return, reflection, assessment and completion. Keep Day-specific content, requirements and evidence explicit.

### D1-P2-06 — Add content provenance and version display
Show source/version and editorial state in an appropriate detail view. Ensure a content update cannot silently change an in-progress session.

## Recommended implementation order

1. P0-01 editorial amendment and source SHA reconciliation.
2. P0-02 audio state reconciliation.
3. P0-03 fallback/source validation and safe execution.
4. P0-04 privacy data-flow verification.
5. P0-05 one completion path and backend enforcement.
6. P0-06 rights confirmation.
7. P1-01 through P1-08 pedagogical and flow improvements.
8. P1-09 accessibility review.
9. P2 improvements after a usable candidate is available.

## Decisions required from the project owner

The following should not be decided by implementation convenience:

- Whether the Theta/432 profile is part of Day 1 production, experimental or removed from this Day.
- **Resolved at source/editorial layer:** the project owner approved and applied the exact 26-word canonical voice amendment in the owner-designated operational repository. Runtime and end-to-end validation remain pending.
- What private journaling persistence is actually supported in the first release.
- Whether a shorter practice mode is allowed and how it affects completion evidence.
- Which single Day 1 route is the production authority.

## Validation status

This register is a static-document and source-code review. It does not claim that tests, typecheck, build, browser QA, accessibility QA, security QA or user acceptance have passed. Each acceptance criterion must be validated before the corresponding item is closed.
