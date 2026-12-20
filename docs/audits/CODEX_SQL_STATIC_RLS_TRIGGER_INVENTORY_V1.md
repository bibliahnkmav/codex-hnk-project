# CODEX SQL Static RLS and Trigger Inventory V1

- **Repository:** `bibliahnkmav/codex-hnk-project`
- **Baseline:** `b8599ca664f4c7a1e8bc39f82a8885f7f7a3ea96`
- **Scope:** static keyword inventory of the 137 SQL files under `supabase/migrations/`, focused on RLS declarations, policies, trigger declarations, trigger functions, and privilege boundaries.
- **Method:** read-only retrieval of the SQL files from the canonical GitHub repository and text-pattern inspection. This is not a SQL parser, database execution, or remote schema inspection.
- **Out of scope:** Supabase remote catalogs, migration-history table, live grants/RLS state, data inspection, migration execution, and historical repository access.

## 1. Executive result

The current Git tree contains 137 SQL migration files. A static search of their text surfaced:

1. An explicit RLS enablement and row policy for `public.attribute_events`.
2. An explicit `AFTER INSERT` trigger on `public.xp_events` for attribute progression.
3. An explicit `BEFORE INSERT OR UPDATE` trigger on `public.day_completions` for the Day 037 initiatory-entry gate.
4. Multiple `RETURNS trigger SECURITY DEFINER` functions in later day-contract migrations, including grouped validators for Days 40–43, 57–61, and 67–72. The static inventory did not establish a corresponding trigger-attachment statement for those validator functions in the current migration tree.

These observations reinforce the migration-provenance gap already recorded in `CODEX_CORE_SECURITY_AND_COMPLETENESS_AUDIT_V1.md`. They do **not** prove that the live database lacks RLS or trigger attachments: the historical schema/security migration chain is incomplete in this repository, and no live database was inspected.

## 2. Confirmed repository facts

### 2.1 RLS and policy declaration found

File: `supabase/migrations/20260908173643_attribute_progression_matrix_v1_kether.sql`

The migration:

- creates `public.attribute_events` with a `user_id` foreign key to `auth.users(id)`;
- enables RLS on `public.attribute_events`;
- revokes table privileges from `anon` and `authenticated`, then grants `SELECT` to `authenticated`;
- creates `attribute_events_select_own`, a SELECT policy restricted by `(select auth.uid()) = user_id`;
- defines `hnk_private.apply_attribute_progression_from_xp_event()` as `SECURITY DEFINER` with an empty `search_path`;
- revokes direct execution of that function from `public`, `anon`, and `authenticated`;
- attaches it through `xp_events_apply_attribute_progression_v1`, an `AFTER INSERT` trigger on `public.xp_events`.

The trigger writes attribute events and updates attribute state as part of the XP-event flow. The client-facing table grants shown in this migration are read-only; the function is the privileged write path.

This is a positive, directly visible control for this table and this migration only. It must not be generalized to other tables.

### 2.2 Day 037 entry gate

File: `supabase/migrations/20260911194941_day037_completion_contract_v1_draft.sql`, lines 88–99.

The migration defines `hnk_private.enforce_day037_initiatory_entry_gate()` as a `SECURITY DEFINER` trigger function with an empty `search_path`, then attaches it as `BEFORE INSERT OR UPDATE` on `public.day_completions`.

The function checks that the same user has completed Day 036 and that the user's progression state matches the expected Chokmah initiatory state. This is an entry/progression gate; it is not, by itself, evidence of a complete table-wide immutability policy.

### 2.3 Later day-validator trigger functions

Examples directly present in the current tree:

- `20260911214724_day040_completion_contract_v2_draft.sql`: `enforce_cahetel_040_041_scalar_evidence()`.
- `20260912001007_day041_completion_contract_v2_draft.sql` through `20260912014534_day043_completion_contract_v2_draft.sql`: related enforcement functions.
- `20260913203850_day060_completion_contract_v2_draft.sql`: `enforce_hahaiah_057_061_scalar_evidence()`.
- `20260914151557_day070_completion_contract_v2_draft_reference_locked.sql` and `20260914183944_day071_completion_contract_v2_draft.sql`: `enforce_mebahel_067_071_scalar_evidence()`.
- `20260914190442_day072_completion_contract_v2_draft.sql`: `enforce_chokmah_day072_scalar_evidence()`.

These functions are declared as trigger-returning functions and use `SECURITY DEFINER` with an empty `search_path`. Some contain a short-circuit that returns without validating when a completion row for the same user/day already exists.

The inventory did not establish the trigger attachment event for these grouped validator functions in the current migration tree. The historical generic completion trigger may be part of the missing migration chain. Therefore:

- do not conclude that the functions are unused;
- do not conclude that they are active;
- do not infer their event scope (INSERT versus UPDATE) from the function body;
- do not classify the existing-row short-circuit as an exploitable bypass without proving the attachment event and effective table privileges/RLS.

If any such function is attached to UPDATE, the existing-row short-circuit deserves focused review because the pre-existing row may satisfy the existence check during an update. This is a conditional code-path concern, not a confirmed vulnerability.

## 3. What this inventory does not establish

The static repository scan cannot certify:

- whether `public.day_completions`, `public.xp_events`, `public.practice_sessions`, `public.user_progress`, or Vault tables have RLS enabled in the deployed database;
- which policies, grants, triggers, constraints, and ownership rules are effective remotely;
- whether the historical generic completion trigger exists or what events it handles;
- whether authenticated users can directly insert/update/delete rows in the affected tables;
- whether trigger functions are attached in the deployed schema but absent from the current mirrored migration chain;
- whether every migration in the 137-file inventory has been applied remotely.

The 20 historical migration identifiers documented in `supabase/MIGRATION_BASELINE.md` remain provenance records, not verified SQL definitions or proof of application.

## 4. Required evidence to close the gap

Before certifying RLS, ownership, or completion immutability:

1. Recover and review the exact historical migration definitions from an authorized source; do not reconstruct them from names or current behavior.
2. Obtain a read-only export of live schema metadata for relevant tables, policies, triggers, functions, grants, owners, and constraints.
3. Compare the live migration-history table with the canonical repository inventory.
4. Enumerate the trigger attachment for each `RETURNS trigger` completion validator and record its exact table, timing, and event set.
5. Add negative tests for cross-user writes, foreign-session references, post-completion mutation, UPDATE paths, replay, and concurrent completion.
6. Verify tests against the same schema/migration state intended for release; sandbox smoke tests alone are insufficient.

No destructive reset, migration replay, privilege change, policy rewrite, or database write is authorized by this inventory.

## 5. Risk-register linkage

This addendum supplies additional repository evidence for:

- **AUD-01:** RLS, ownership, and post-completion immutability remain uncertified.
- **AUD-06:** historical migration provenance remains incomplete.
- **AUD-07:** negative tests must cover the actual trigger attachment and mutation paths.

It does not close any of these risks. It introduces no new database behavior and makes no claim about live deployment.
