# HNK Lucidity Contract V1

Status: IMPLEMENTED_CANDIDATE  
Authority source: docs/governance/HNK_CONSTITUICAO_LUCIDEZ_V1.md

## Purpose

Turn the Constitution of Lucidity into a machine-readable boundary contract without pretending to automate Love, spiritual discernment, truth, or TW's canonical authority.

The contract makes provenance and epistemic state observable. It does **not** decide metaphysical truth.

## Invariants

1. Every record has identity, statement, provenance and audit version.
2. Kind and status are explicit; DATA is not automatically CANON.
3. Belief, doubt and proof scope coexist in the record.
4. Evidence references do not erase alternative hypotheses.
5. UNRESOLVED is a valid state.
6. HNK_APPROVED is explicit rather than inferred.
7. SUPERSEDED preserves history instead of silently overwriting it.
8. Challenge metadata permits contestation without granting canonical authority.
9. Authority metadata is separate from epistemic evidence.
10. The schema cannot declare that an assertion is loving, divine, spiritually true, scientifically true, or canonically approved without the corresponding human/governance process.

## State discipline

PROPOSED ≠ IMPLEMENTED ≠ TESTED ≠ VERIFIED ≠ RELEASED.

This package is a contract layer. Runtime enforcement and UI are separate milestones.

## Human review and canon decision

The optional `review` object preserves the human review reference, reviewer,
recorded review time, bounded outcome, explicit human signal and rationale.
A review does not itself change epistemic status or grant canon authority.

The separate `canonDecision` object records an explicit decision reference,
canon reference, TW authority, decision time and `APPROVED` outcome. A record
with `status=HNK_APPROVED` must include this decision. The runtime never creates
these values automatically. Existing records must not be backfilled with
invented reviewers, timestamps or references.

The JSON Schema remains normative; runtime validation mirrors its review and
canon-decision constraints. These additions are optional for records not marked
`HNK_APPROVED`.


## Lucidity V2 V0.3 — formal contract validation

The Record/Event V0.3 schemas are normatively approved under DEC-2026-12-22-011.
They are validated independently from the legacy V1 runtime and schemas.

Install the pinned validator versions from the repository root:

```sh
npm install --no-save --no-package-lock ajv@8.17.1 ajv-formats@3.0.1
node --test packages/lucidity-contract/src/index.test.mjs packages/lucidity-contract/src/v2-schema.test.mjs
```

The V2 test suite validates both schema documents against the Draft 2020-12 meta-schema,
registers the Record schema by its declared `$id` for Event reference resolution,
and checks positive and negative JSON fixtures under `fixtures/v0.3/`.
The existing V1 runtime tests remain in the same test command as regression coverage;
this does not implement or claim V2 runtime support.

GitHub Actions runs the same command with pinned validator versions. A passing test
run is evidence for schema structure and the covered fixtures only; it does not prove
runtime, consumer, migration, replay, global uniqueness, or rollout conformance.
