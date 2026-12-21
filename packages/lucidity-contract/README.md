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

The optional `review` object preserves the exact human review reference, reviewer,
recorded review time, bounded outcome, explicit human signal and rationale.
A review does not itself change epistemic status or grant canon authority.

The optional `canonDecision` object is separate. A record with
`status=HNK_APPROVED` must include an explicit decision reference, canon reference,
TW authority, decision time and `APPROVED` outcome. The runtime never creates
these values automatically. Existing records must not be backfilled with invented
reviewers, timestamps or references.

The JSON Schema remains the normative contract; runtime validation mirrors its
review and canon-decision constraints. These additions are optional for records
that are not marked `HNK_APPROVED`.
