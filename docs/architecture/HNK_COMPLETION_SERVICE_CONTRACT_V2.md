# HNK Completion Service Contract V2 — Day 001

**Status:** implemented repository contract; database deployment state not independently verified  
**Scope:** canonical Day 001 completion identity, structured evidence, and server-authoritative progression  
**Canonical repository:** `bibliahnkmav/codex-hnk-project`

## 1. Authority boundary

The CODEX repository owns the versioned completion identity, evidence schema, validation rules, and client/backend contract.

A consuming application may:
- render an approved Quest definition;
- collect structured practice evidence;
- persist opaque references to private Vault material;
- submit a completion request;
- reconcile its local state with the server response.

A consuming application may not authoritatively:
- grant XP;
- create a canonical Day completion;
- change initiatory grade;
- unlock the next Day or Sephirah;
- declare server completion without an authoritative response.

The backend remains the authority for progression and rewards. Application code is a consumer of this contract, not its source of truth.

## 2. Pinned Day 001 identity

| Field | Current value |
|---|---|
| Quest definition | `HNK-KETHER-D001-V2` |
| Completion contract | `HNK-KETHER-D001-COMP-V2` |
| Canonical source | `canon/capitulo-01-kether/dia-001.md` |
| Canonical source Git blob SHA-1 | `6d307a90f1cba1d59d8a3ea092dfe0c8a87ed366` |
| Canonical XP | `150` |
| RPC | `complete_codex_day_v2` |

The former SHA `a01d13b43cbddb92236fc1e3b6c2a7e140d87d29` is historical provenance only. It remains in the original migration and the guarded reconciliation migration so that the transition is auditable. It is not a current request/evidence identity.

## 3. Repository implementation map

- `packages/completion-contract/src/day001.ts`: stable completion identity and request builder.
- `packages/practice-contract/src/day001.ts`: typed Day 001 evidence builder and safe metrics.
- `docs/experience/kether/day-001/day-001.evidence.schema.json`: JSON evidence contract pinned to the current canonical SHA.
- `docs/experience/kether/day-001/day-001.completion.rpc.request.schema.json`: RPC request schema.
- `docs/experience/kether/day-001/day-001.completion.rpc.response.schema.json`: authoritative response schema.
- `docs/experience/kether/day-001/day-001.completion.service.json`: service profile and deployment contract.
- `packages/supabase-client/src/day001-v2.ts`: existing typed adapter used by current consumer code.
- `supabase/migrations/20260908011647_day001_completion_contract_v2.sql`: historical initial V2 migration.
- `supabase/migrations/20261219000000_day001_canonical_source_sha_reconciliation.sql`: additive canonical SHA reconciliation migration.
- `supabase/tests/day001_completion_v2_smoke.sql`: transactional smoke-test fixture using the current canonical identity.

These files define a reusable contract. They do not make any application the owner of the content or progression rules.

## 4. Request and response boundary

The request requires:
- `day`;
- `session_id`;
- `completion_contract_id`;
- `quest_definition_id`;
- `canonical_source_sha`;
- `client_completion_id`.

Optional request metadata:
- `local_record_hash`;
- `client_completed_at`.

The client must not send authority fields such as `xp_awarded`, `xp_total`, `initiatory_grade`, `crown`, or `progression_events`.

The server response carries the authoritative completion identity, first-completion flag, XP result, progress, grade/title, Crown state, progression events, and server completion timestamp.

## 5. Evidence and privacy

The evidence contract binds:
- protocol version and canonical source SHA;
- practice session ID;
- Jachin practice and return confirmation;
- ritual tone 528 state;
- Boaz practice, three environment-distraction observations, and return confirmation;
- middle voice practice and return confirmation;
- Soul Mirror completion;
- voluntary completion confirmation;
- optional phenomenological categories and safety-stop state.

Voice recording is optional. A voice reference is required only when a recording is actually supplied. Private prose, raw journal text, and audio payloads are not completion RPC arguments. Vault material is represented by opaque references.

## 6. Idempotency and offline replay

The client completion ID is the idempotency key.

The offline sequence is:
1. persist the practice session locally;
2. persist structured evidence locally;
3. enqueue the completion request by client completion ID;
4. synchronize the session;
5. synchronize structured evidence;
6. call `complete_codex_day_v2`;
7. accept authoritative server state;
8. remove the queue item only after a terminal result.

A duplicate request is a successful reconciliation with zero new XP; it must not replay the first-completion reward animation.

## 7. Canonical SHA reconciliation

The initial V2 migration `20260908011647_day001_completion_contract_v2.sql` records the historical SHA. It is not edited in place.

The additive migration `20261219000000_day001_canonical_source_sha_reconciliation.sql`:
- requires exactly one active Day 001 V2 completion contract with either the recognized historical or current SHA;
- requires exactly one canonical Day 001 row in `public.codex_days` with either recognized SHA;
- updates only those scoped records from the historical SHA to the current SHA;
- checks postconditions;
- aborts on unexpected state instead of silently repairing unknown drift.

The historical SHA remains preserved in migration history.

## 8. Deployment truth and current limitation

The repository contains the reconciliation migration and the updated contracts. GitHub Actions validates the source identity, evidence schema, service profile, migration guard conditions, and the Golden validators.

**The migration has not been executed as part of this repository-only workflow. No live database was accessed.** Therefore:
- the actual contents of `hnk_private.completion_contract_registry` are unverified;
- the actual `public.codex_days.source_sha` value is unverified;
- database application of the reconciliation migration is unverified;
- end-to-end RPC, replay, and concurrency behavior against a deployed database is unverified.

The service profile's declared `LIVE` / `ACTIVE` values are repository metadata, not independent proof of the current database state. Do not infer deployment or production acceptance from the presence of migration files or passing repository CI.

The Quest Pack remains release-blocked until all declared release blockers and required deployment/QA gates are resolved.

## 9. Consumer implementation rule

New apps and systems are deferred until the CODEX core is complete. When created, each consumer must:
- pin a versioned CODEX contract;
- consume the canonical source and structured schemas;
- respect the server authority boundary;
- never duplicate or redefine canonical progression rules;
- expose its own runtime/UX without changing the underlying CODEX identity.

The CODEX repository remains the shared source of truth for any future consumer.

## 10. Relation to V1

`HNK_COMPLETION_SERVICE_CONTRACT_V1.md` is retained as the historical design record for the initial migration-safe RPC proposal. This V2 document records the current Day 001 repository implementation and its explicit deployment-verification limitation.
