# CODEX Core Security and Completeness Audit V1

- **Audit baseline:** `2e7791af999f1e25d3b4670fab8b595a3485518e`
- **Canonical repository:** `bibliahnkmav/codex-hnk-project`
- **Scope:** CODEX core, Day 001 Golden V2, completion contracts, client adapters, Vault boundary, migration provenance, and CI activation.
- **Method:** read-only inspection of repository files and Git tree, followed by documentation and CI path-filter changes in this PR.
- **Out of scope:** remote Supabase access, database changes, historical-repository access, application integrations, and claims about live deployment.

## 1. Executive result

The repository contains a substantial and coherent Day 001 V2 completion path, including canonical-source identity checks, authenticated session ownership in the completion function, replay receipts, user/day serialization, server-owned XP accounting, and an explicit public/private function privilege boundary.

The audit does **not** certify the full CODEX core as production-secure or deployment-complete. Four material gaps remain:

1. Historical migrations that originally define core tables and security policies are not mirrored as a complete chain in this repository. The original RLS and trigger guarantees for `practice_sessions` and Vault tables therefore cannot be reconstructed or certified from the current snapshot.
2. Day 001 evidence validation checks client-declared flags and nonnegative integer durations; it does not independently prove that a practice, timer, or 528 Hz playback occurred.
3. Web and Mobile have different persistence and completion gates for the Soul Mirror and Boaz distraction records.
4. The generic Supabase practice-record adapter still calls the legacy `complete_codex_day` RPC, while the current Day 001 V2 service path uses `complete_codex_day_v2`.

This PR makes the migration baseline accurately describe its evidentiary status, adds this consolidated audit and acceptance plan, and closes a CI trigger gap for two packages consumed by the Golden validation suite. It does not change database behavior or silently weaken any contract.

## 2. Evidence classes

Use these labels when interpreting the findings:

- **Repository fact:** directly visible in a file or Git tree at the audit baseline.
- **Documented assertion:** stated in repository documentation, but not independently confirmed against a live system.
- **Not verified:** requires missing source artifacts, a remote read-only inspection, or tests not executed in this audit.
- **Implemented by this PR:** a change visible in this PR's diff; it is not yet a merged or CI-passed result.

A migration filename is not proof of remote application. A README statement that a function is live is not a live-schema inspection. A local SQL smoke test is not proof of the production database state.

## 3. Migration provenance and inventory

### 3.1 Repository inventory

At baseline commit `2e7791af999f1e25d3b4670fab8b595a3485518e`, the recursive Git tree contained **137 SQL files** under `supabase/migrations/`.

The 137 count is a Git inventory only. It does not establish that all files have been applied remotely or that the live migration history contains no additional entries.

The earlier `supabase/MIGRATION_BASELINE.md` recorded 20 historical migration identifiers through the Day 001 V2 migration, while stating that pre-consolidation SQL artifacts were not mirrored as a complete chain. That historical sequence is retained in the updated baseline as **not independently re-verified**. It must not be conflated with the 137 current repository files.

The earlier baseline also directed new migrations to a non-canonical repository. This PR corrects the direction: new CODEX migration work belongs in `bibliahnkmav/codex-hnk-project`. No legacy repository was accessed in this audit.

### 3.2 Missing historical artifacts

The historical baseline identifies these early migrations as part of the previously recorded sequence, but their complete SQL definitions are not present as a mirrored historical chain in this repository:

- `20260902005100_initial_hnk_schema`
- `20260902005127_harden_rls_and_indexes`
- `20260902010505_enable_http_for_codex_sync`
- `20260902010654_add_private_codex_sync`
- `20260902011314_refine_asset_registry_v1`
- `20260902011756_index_asset_approval_fk`
- `20260902175556_kether_practice_progression_core`
- `20260902175751_harden_day_completion_atomicity`
- `20260902180059_use_invoker_for_crown_state`
- `20260902231052_enforce_kether_portal_evidence`
- `20260905011011_add_vault_key_envelopes`
- `20260906181341_create_hnk_linguas_l02_pilot_sessions`
- `20260906181558_create_hnk_linguas_l02_pilot_access`
- `20260906181928_add_hnk_linguas_l02_pilot_scoring_views`
- `20260906214833_hnk_linguas_l03_automated_evidence_inbox_v1`
- `20260906215201_hnk_linguas_l03_atomic_pilot_submit_v1`
- `20260906233900_add_campaign_runtime_state_v1`
- `20260907002042_hnk_l04_automated_evidence_inbox_v1`
- `20260907125020_add_portal_encrypted_reports_v1`
- `20260907130433_harden_portal_encrypted_reports_grants_v1`

The missing definitions are especially material because the initial schema and hardening migrations are where core table definitions, RLS enablement/policies, indexes, and triggers may have been established. Their effects cannot be inferred from names.

### 3.3 Sampled SQL review

The following present files were read directly:

- `supabase/migrations/20260908011647_day001_completion_contract_v2.sql`
- `supabase/migrations/20260917213000_serialize_v2_completion_by_user_day.sql`
- `supabase/migrations/20260927180000_restore_completion_v2_impl_execute.sql`
- `supabase/migrations/20260928020000_day074_authoritative_completion.sql`
- `supabase/migrations/20260928023000_day074_security_definer_boundary.sql`
- `supabase/migrations/20261219000000_day001_canonical_source_sha_reconciliation.sql`

This is a targeted sample, **not a line-by-line audit of all 137 migration files**.

The Day 001 V2 migration defines private completion contract and receipt tables, revokes broad table/function access, validates evidence, locks the authenticated user's session, checks the canonical source SHA, and writes completion/XP records transactionally. The 17 September migration adds an advisory transaction lock keyed by authenticated user and day, in addition to the client completion ID lock. The 27 September migration restores the explicit authenticated execution chain for the public invoker wrapper and private implementation.

The public V2 RPC is declared `SECURITY INVOKER`; the internal implementation is `SECURITY DEFINER` with an empty `search_path`. Day 074 follows a different boundary: its public RPC is changed to `SECURITY DEFINER`. This is not by itself proof of a vulnerability, but the two privilege models must be separately tested and documented.

The 19 December SHA reconciliation migration is additive and guarded by preconditions/postconditions. It preserves the historical migration rather than rewriting it.

## 4. Completion contract and evidence integrity

### 4.1 What the backend verifies

The Day 001 V2 validator verifies:
- protocol version and canonical source SHA;
- session ID presence and correspondence to the locked session;
- required JSON object shapes and allowlisted fields;
- required client-declared completion booleans;
- nonnegative integer duration values;
- at least three Boaz environment-distraction entries by count;
- allowed phenomenology values and uniqueness;
- voluntary completion confirmation;
- optional opaque-reference shape for Vault/voice references.

The completion implementation checks authenticated identity, session ID + user ID + day, session state, active contract identity, and canonical source SHA. The September serialization migration adds a per-user/per-day lock, and completion receipts support replay stability for the same client completion ID.

These are meaningful structural and transactional controls. They are not proof of the user's physical or subjective execution of a practice.

### 4.2 Confirmed limitations

The SQL validator accepts zero as a valid duration for Jachin, Boaz, and Middle because it uses a nonnegative-integer predicate. It checks `ritual_tone_528.started = true`, not whether audio was actually played. The `started`, `completed`, `return_confirmed`, and voluntary-confirmation fields are supplied as evidence; the SQL does not independently observe those events.

Boaz's `vault_entry_ref` and Soul Mirror's `vault_entry_ref` are nullable opaque references. The validator checks reference syntax, not that the referenced Vault row exists, belongs to the authenticated user, is associated with Day 001, or has the expected entry type.

The Soul Mirror validator accepts `completed: true` without requiring text or a Vault reference. This preserves the private-prose boundary, but does not establish that the reflection was actually persisted.

### 4.3 Required design decision

Do not solve this by sending private reflection text to the completion RPC. The next contract revision should preserve end-to-end encryption and private prose while defining a server-verifiable opaque reference contract. Before tightening required fields, reconcile the approved pedagogy and the Web/Mobile user experience, then add negative tests for absent, foreign-owner, wrong-day, wrong-type, and nonexistent references.

For duration, decide whether the contract requires a positive minimum per practice. If so, make the minimum explicit and test it; do not silently change the meaning of the approved practice.

## 5. Web/Mobile parity

Files inspected:

- `apps/web/app/day-001/Day001GoldenV2Web.tsx`
- `apps/mobile/src/features/kether/Day001GoldenV2Mobile.tsx`
- `apps/web/app/_runtime/WebVaultTextPort.ts`
- `apps/mobile/src/runtime/MobileVaultTextPort.ts`

The inspected implementations differ:

- Web keeps the Boaz distraction count and Soul Mirror completion state locally and can submit a Soul Mirror object without a Vault reference or reflection text.
- Mobile stores private records through its encrypted Vault port and submits opaque references for Boaz and Soul Mirror.
- Mobile applies a non-empty Soul Mirror text gate before sealing; the inspected Web flow does not enforce the same gate.

This is a user-visible contract divergence. It does not mean Web should transmit private text. The desired parity target is: equivalent user-facing completion criteria, private content encrypted and kept out of the completion RPC, and an opaque Vault receipt/reference whose ownership and purpose are validated server-side.

**Acceptance criteria:**
1. Both clients implement the same required/optional status for each practice and reflection step.
2. Both clients persist private records through the approved encrypted Vault boundary, or the product contract explicitly documents a supported local-only mode.
3. Completion RPC payloads contain no private prose.
4. The backend validates Vault reference ownership, day, type, and existence without decrypting content.
5. Web and Mobile integration tests cover the same success and failure scenarios.

## 6. Shared client adapter and V1/V2 rollout

`packages/supabase-client/src/practice-record.ts` contains a generic `completeCodexDay()` adapter that calls the legacy `complete_codex_day` RPC.

The inspected Day 001 Web and Mobile feature flows call the V2 Day 001 service functions, which route to `complete_codex_day_v2`. Therefore, the legacy adapter is a real generic compatibility path, but this finding does **not** establish that the current Day 001 screens are using V1.

Do not revoke the legacy RPC yet. First:
1. enumerate every caller of `completeCodexDay()` and the legacy RPC;
2. migrate each supported caller to the appropriate V2 contract;
3. add integration tests for replay, conflicting IDs, same-user/same-day concurrent requests, and authorization;
4. verify Web and Expo release versions no longer depend on V1;
5. only then propose a separately reviewed deprecation/removal migration.

## 7. Session update boundary and Vault

`savePracticeRecord()` in `packages/supabase-client/src/practice-record.ts` updates `practice_sessions` using the session ID filter. The client query itself does not include `user_id` or a state predicate. This is not sufficient evidence of an exploitable issue: RLS, triggers, and database constraints may enforce ownership and immutability. Those controls depend on the missing historical schema/security chain and have not been certified here.

The Vault adapter requires encrypted payload fields (ciphertext, nonce, AAD, algorithm/version, and checksum) and associates inserts with the authenticated user. List/delete behavior also relies on database authorization. Opaque references still require server-side relational validation; a syntactically valid ID is not proof of ownership or association.

**P0 verification requirement:** obtain the authoritative historical migration artifacts through an approved provenance process, then inspect the effective live definitions for RLS enablement, policies, grants, triggers, foreign keys, and immutability rules. Do not write replacement policies before this is complete.

## 8. Test coverage assessment

The inspected `packages/supabase-client/src/practice-record.test.ts` tests response parsing, including server-owned XP/grade fields and malformed responses. It does not exercise the RPC, RLS, Vault association, or session immutability.

The inspected `supabase/tests/day001_completion_v2_smoke.sql` is a positive flow/replay smoke test. It verifies completion response, XP accounting, idempotent replay with the same client completion ID, and that private prose is not persisted in the completion evidence. It uses a Soul Mirror evidence object with `completed: true` and no text or Vault reference; this demonstrates that this test path accepts that shape.

The inspected Day 073 SQL tests cover Day 073 boundary/validator concerns, not Day 001 negative cases. The RC3 SQL test runs against the separate `hnk_rc3_ci` sandbox schema and is not proof of production RLS.

The following Day 001 scenarios were not found in the inspected test files; this is a coverage finding, not proof that no other test exists anywhere in the repository:

- zero-duration practice rejection, if positive duration is required;
- missing, nonexistent, foreign-owner, wrong-day, or wrong-type Vault references;
- session ID belonging to another user;
- mutation of evidence after completion;
- client-forged completion flags and invalid transition sequences;
- reuse of one `client_completion_id` with divergent payload/identity;
- concurrent completion requests with different client IDs;
- replay after partial failure/transaction retry;
- Web/Mobile parity for required Soul Mirror and encrypted record persistence.

## 9. CI trigger correction

The Day 001 Golden workflow runs validators that consume the canon resolver and quest pack, but its `pull_request.paths` and `push.paths` filters did not include:

- `packages/canon-resolver/**`
- `packages/quest-pack/**`

A change isolated to either package could therefore fail to trigger this workflow. This PR adds both paths to both event filters. This is a workflow configuration correction; the workflow must still run on the PR and report success before the change is considered CI-verified.

## 10. Risk register and exit criteria

| ID | Priority | Finding | Current status | Exit criteria |
|---|---|---|---|---|
| AUD-01 | P0 | RLS/ownership/immutability of sessions and Vault not certifiable from incomplete historical chain | Open — evidence blocked | Approved historical provenance + live read-only catalog inspection + negative authorization tests |
| AUD-02 | P1 | Vault opaque references are not relationally validated by Day 001 completion validator | Open | Ownership/day/type/existence checks and negative SQL integration tests |
| AUD-03 | P1 | Web/Mobile Soul Mirror and Boaz persistence/completion gates differ | Confirmed | One approved UX contract implemented in both clients; parity tests |
| AUD-04 | P1 | Client-declared flags do not prove practice execution | Architectural limitation | Define trusted evidence boundary and explicit assurance level; never label declarations as independently verified |
| AUD-05 | P1 | Generic shared adapter calls legacy V1 RPC | Confirmed legacy path | Caller inventory, V2 migration, E2E replay/concurrency tests, staged deprecation |
| AUD-06 | P1 | Historical migration provenance is incomplete and prior baseline pointed to non-canonical authoring location | Documentation corrected by this PR; artifacts still missing | Approved artifact recovery/mirroring and remote history reconciliation |
| AUD-07 | P1 | Day 001 negative test coverage incomplete in inspected suite | Open | Add and execute negative test matrix |
| AUD-08 | P2 | Golden workflow path filters omitted two consumed packages | Corrected by this PR; CI pending | PR workflow run confirms trigger and all checks pass |
| AUD-09 | P2 | Day 074 uses a different public RPC security mode from generic V2 | Documented for review | Separate privilege-boundary review and authorization tests |

### Release gates

Do not mark CODEX core security complete until AUD-01 through AUD-07 have objective evidence. AUD-08 is complete only after the PR workflow executes successfully. AUD-09 requires an explicit security review; do not homogenize privilege modes without understanding the function's ownership and grant chain.

## 11. Execution record and limitations

- Read the canonical Git tree and counted 137 SQL migration files at the stated baseline commit.
- Read the baseline, Day 001 and Day 074 migration files listed in this document, the Supabase README, client adapter, generated database types, Vault adapter, Web/Mobile Vault ports, and the Day 001 client implementations in the preceding audit work.
- Inspected the Day 001 Golden workflow and corrected its path filters in this PR.
- Updated the migration baseline to distinguish historical record, repository presence, remote application, and verified schema effect.
- Did not read all 137 SQL files line by line. The SQL review is a targeted sample.
- Did not access the remote Supabase project, inspect its migration-history table, query live catalogs, or run migrations.
- Did not access a legacy repository.
- Did not run application tests or claim they passed. CI status is pending until GitHub Actions runs for this PR.
- Did not change canonical biblical content, pedagogy, XP values, audio policy, or the Day 001 completion SQL behavior.

## 12. References

- [Supabase migration baseline](../../supabase/MIGRATION_BASELINE.md)
- [Supabase README](../../supabase/README.md)
- [Day 001 V2 completion migration](../../supabase/migrations/20260908011647_day001_completion_contract_v2.sql)
- [V2 per-user/day serialization migration](../../supabase/migrations/20260917213000_serialize_v2_completion_by_user_day.sql)
- [V2 privilege restoration migration](../../supabase/migrations/20260927180000_restore_completion_v2_impl_execute.sql)
- [Day 074 authoritative completion migration](../../supabase/migrations/20260928020000_day074_authoritative_completion.sql)
- [Day 074 security boundary migration](../../supabase/migrations/20260928023000_day074_security_definer_boundary.sql)
- [Day 001 SHA reconciliation migration](../../supabase/migrations/20261219000000_day001_canonical_source_sha_reconciliation.sql)
- [Day 001 Web implementation](../../apps/web/app/day-001/Day001GoldenV2Web.tsx)
- [Day 001 Mobile implementation](../../apps/mobile/src/features/kether/Day001GoldenV2Mobile.tsx)
- [Shared practice record adapter](../../packages/supabase-client/src/practice-record.ts)
- [Day 001 Golden workflow](../../.github/workflows/day001-golden-validation.yml)
