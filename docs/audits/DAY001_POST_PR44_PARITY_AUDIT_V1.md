# Day 001 Post-PR #44 Web/Mobile Parity Audit V1

**Status:** Documentation-only audit; findings require review.  
**Audit base:** `main` at `6a43e9ea7bf2d7240b500c24ae3cfaa0b05c0af5` (2026-12-20).  
**Scope:** Day 001 V2 client parity and the privacy boundary established by PR #44.  
**Out of scope:** Database changes, migrations, live Supabase inspection, ADR changes, canon edits, Vault implementation, and runtime modifications.

## 1. Executive result

PR #44's principal privacy and completion-parity changes remain present in the current `main` tree:

- Mobile Day 001 does not call `saveEncryptedVaultEntry()` or `encryptVaultText()`.
- Mobile sends `soulMirror: {}` and does not include a Vault reference or private reflection text in completion Evidence.
- Mobile describes intention and reflection as optional, ephemeral, unsaved, and not sent to the server.
- Web likewise keeps the reflection in page memory and omits it from completion Evidence.
- Both clients currently express the same listed `canSeal` requirements: authenticated/live session, verified canon, session, 528 tone started, three return confirmations, positive durations for all three practices, three distractions counted, and voluntary confirmation.

**Result:** The privacy-boundary correction is present. One client-side canonical-verification inconsistency remains and should be corrected before treating the source-verification gates as equivalent.

## 2. Finding F-01 — Mobile does not validate canonical row status

**Severity:** Medium — client validation inconsistency; no server-side bypass demonstrated by this audit.

### Evidence

Web file:

- `apps/web/app/day-001/Day001GoldenV2Web.tsx`
- The Web query selects `source_sha,status`.
- The verification condition rejects a row when `data.status !== 'canon'` or when `data.source_sha !== DAY001_CANON_SOURCE_SHA`.

Mobile files:

- `apps/mobile/src/features/kether/Day001GoldenV2Mobile.tsx`
- `apps/mobile/src/features/kether/day001-data.ts`
- Mobile's `loadDay001Snapshot()` selects `day,chapter,sephira,world,angel,level,xp,tracks,source_sha,content`; it does not select `status`.
- `fromSupabaseRow()` checks the approved `source_sha`, day metadata, and required content blocks, then marks the result as `source: 'supabase'`.
- `canonicalVerified` in the Mobile screen checks that the source is Supabase and the SHA matches, but has no status predicate.

### Impact and limits

A row with the approved SHA and expected content but a non-`canon` status could be accepted by the Mobile client while rejected by Web. This is a real difference in client-side validation logic.

This finding does **not** establish that such a row exists, that a user can modify the authoritative database, or that the server-side completion RPC would accept an invalid source. No live Supabase data, policies, or RPC behavior were inspected.

### Recommended correction

Align Mobile with Web by selecting and validating `status` as `canon` in the Mobile snapshot loader (or by introducing one shared, tested canonical-row validation contract used by both clients). Add a regression test proving that matching SHA plus a non-`canon` status is rejected by Mobile.

Do not weaken the Web check to match Mobile.

## 3. Finding F-02 — Mobile safety-stop wording may imply durable progress

**Severity:** Low — user-facing disclosure precision.

In `Day001GoldenV2Mobile.tsx`, `safetyStop()` displays: “Seu progresso local foi preservado; retome quando desejar.” The reviewed component holds practice progress in React component state; this audit found no persistence mechanism for those in-progress values in this screen. The private reflection warning correctly says the text may be lost when the app closes or reloads.

The phrase “progresso local foi preservado” can therefore be read as durable recovery, although the evidence reviewed supports only in-memory retention while the screen remains mounted. No persistence guarantee should be inferred.

**Recommended correction:** Change the message to state that the current screen retains the in-memory progress while it remains open, and that closing/reloading may discard it. Keep this separate from the private-reflection disclosure.

## 4. PR #44 regression coverage — what it proves and does not prove

The current tree contains `apps/mobile/src/features/kether/Day001GoldenV2Mobile.test.mjs` with three Node tests:

1. Mobile does not persist private reflection to the remote Vault.
2. Reflection is optional and explicitly ephemeral on Mobile.
3. The listed Mobile and Web completion-gate requirements are present in both source expressions.

These are source-level/static assertions. They do not execute the UI, audio playback, Supabase queries, RLS, completion RPC, or real device lifecycle. The parity test checks the presence of listed requirements; it does not compare every branch, data query, or semantic behavior. In particular, it did not detect F-01 because canonical-row status is outside the compared `canSeal` expression.

The previously recorded PR #44 CI run `50646823667` passed before merge, including 11 Golden validators and 3 Mobile regression tests. This audit did not find a push or pull-request workflow run, nor a combined status entry, for the current audit-base commit `6a43e9e`. Therefore no post-merge CI success is claimed here.

## 5. Verification boundaries

This was a static source review of the current GitHub `main` files listed above. It did not include:

- Live Supabase schema, row data, RLS policies, triggers, or migration history.
- Device/browser execution or end-to-end tests.
- Audio-output verification; a client-side “started” flag is not proof that a human heard the tone.
- Backend verification of session ownership, source status, Vault reference association, or completion evidence.
- Any changes to SQL, database state, canonical content, ADR-002, or Vault infrastructure.

## 6. Proposed next implementation slice

1. Add canonical `status === 'canon'` validation to Mobile's loader.
2. Add focused loader tests for valid canonical row, wrong SHA, non-canon status, and malformed/missing canonical content.
3. Clarify Mobile safety-stop wording about in-memory progress.
4. Run the targeted Mobile tests and the Day 001 Golden workflow.
5. Review the diff and evidence before any merge.

No implementation is included in this audit PR. No merge authorization is implied.
