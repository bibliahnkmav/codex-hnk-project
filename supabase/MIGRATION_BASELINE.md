# Supabase Migration Baseline

## Purpose and authority

This file is a **documentary migration-provenance register**, not proof of the currently deployed database state.

The canonical source repository for CODEX work and new migration files is:
`bibliahnkmav/codex-hnk-project`.

The historical sequence below was recorded in the earlier consolidation baseline. Its entries are retained as provenance; they have **not** been independently verified against the remote Supabase migration-history table during the current audit. The historical migration artifacts preceding the consolidation cutover are not all present in this repository. Do not reconstruct missing SQL from names, application behavior, or assumptions.

## Historically recorded applied sequence (not independently re-verified)

```text
20260902005100 initial_hnk_schema
20260902005127 harden_rls_and_indexes
20260902010505 enable_http_for_codex_sync
20260902010654 add_private_codex_sync
20260902011314 refine_asset_registry_v1
20260902011756 index_asset_approval_fk
20260902175556 kether_practice_progression_core
20260902175751 harden_day_completion_atomicity
20260902180059 use_invoker_for_crown_state
20260902231052 enforce_kether_portal_evidence
20260905011011 add_vault_key_envelopes
20260906181341 create_hnk_linguas_l02_pilot_sessions
20260906181558 create_hnk_linguas_l02_pilot_access
20260906181928 add_hnk_linguas_l02_pilot_scoring_views
20260906214833 hnk_linguas_l03_automated_evidence_inbox_v1
20260906215201 hnk_linguas_l03_atomic_pilot_submit_v1
20260906233900 add_campaign_runtime_state_v1
20260907002042 hnk_l04_automated_evidence_inbox_v1
20260907125020 add_portal_encrypted_reports_v1
20260907130433 harden_portal_encrypted_reports_grants_v1
20260908011647 day001_completion_contract_v2
```

## Current repository inventory

At the audit baseline commit `2e7791af999f1e25d3b4670fab8b595a3485518e`, the Git tree contained **137 SQL migration files** under `supabase/migrations/`.

This count describes repository contents only. It does not establish:
- that all 137 files have been applied remotely;
- that the remote database has no additional migrations;
- that historical migrations absent from this repository have been mirrored;
- or that the schema, RLS policies, triggers, grants, and functions currently deployed match these files.

The current repository contains later migrations through `20261219000000_day001_canonical_source_sha_reconciliation.sql`. The historical list above therefore must not be read as a complete inventory of the current repository.

## Provenance and rollout rules

1. Never reorder, rename, or rewrite an already-applied migration.
2. Preserve historical migration filenames and bytes when their authoritative artifacts are available and approved for mirroring.
3. Author new migrations and maintain migration provenance in `bibliahnkmav/codex-hnk-project`; do not direct new CODEX work to a retired or non-canonical repository.
4. Do not infer deployment from a migration filename, a README statement, a successful CI run, or a local SQL smoke test.
5. Do not run destructive `db reset` workflows from this repository alone while the historical migration chain is incomplete.
6. Do not revoke the legacy `public.complete_codex_day(...)` RPC until Web and Expo migration is evidenced and replay/concurrency end-to-end tests pass.
7. Treat the remote Supabase migration-history table and live schema as unverified until an authorized, read-only inspection is available.

## Required reconciliation record

For every migration, maintain these distinct states:

| State | Meaning | Evidence required |
|---|---|---|
| Present in repository | SQL file exists in canonical Git tree | Git path and commit |
| Historically recorded | Earlier baseline says it was applied | Baseline entry; not deployment proof |
| Applied remotely | Remote migration history confirms application | Read-only remote migration-history evidence |
| Schema effect verified | Live schema/function/policy matches intended SQL | Read-only catalog inspection and targeted tests |
| Missing historical artifact | Baseline names a migration whose SQL is not mirrored | Provenance entry; no reconstruction by guess |

The 19 historical entries above predate or include the initial Day 001 V2 migration. Their SQL definitions are not present in the consolidated migration directory as a complete historical chain. In particular, the original definitions and security policies for `practice_sessions` and Vault-related tables cannot be certified from the current repository snapshot alone.

## Related audit

See [CODEX Core Security and Completeness Audit V1](../docs/audits/CODEX_CORE_SECURITY_AND_COMPLETENESS_AUDIT_V1.md) for the sampled SQL review, risk register, evidence limits, and acceptance criteria.
