# HNK Practice — Architecture Decision Records

This directory records architecture decisions for HNK Practice.

## Status vocabulary

- **PROPOSED** — written for review; not an approved project decision.
- **ACCEPTED** — explicitly approved by the project owner.
- **SUPERSEDED** — replaced by a later accepted ADR.
- **REJECTED** — reviewed and not adopted.

An ADR marked ACCEPTED records an owner-approved decision. Its implementation gates remain mandatory and are not evidence that the capability is implemented, tested, released, or operational. A commit or merge does not by itself change an ADR's approval status.

## Decisions

| ADR | Subject | Current status |
|---|---|---|
| [ADR-001](./ADR-001-local-first-practice-progress.md) | Local-first progress and session persistence | ACCEPTED |
| [ADR-002](./ADR-002-private-reflection-and-vault-boundary.md) | Private reflection, local identity, and Vault boundary | ACCEPTED |
| [ADR-003](./ADR-003-portal-and-quest-runtime-integration.md) | Portal HNK integration with the existing Quest Runtime | ACCEPTED |
| [ADR-004](./ADR-004-technical-evidence-and-hnk-ontology.md) | Technical evidence boundary and HNK ontology | ACCEPTED |

## Governing constraints

- The HNK domain ontology is preserved as declared project foundation. Software implementation state is tracked separately.
- Existing CODEX Day contracts and canonical progression remain authoritative for numbered Days.
- HNK Practice must not create a parallel practice/quest engine.
- Christian biblical study and Kardecist study remain separately sourced and identified.
- Intimate user content must not enter public repository artifacts, telemetry, analytics, or remote services in the MVP.
- No ADR authorizes implementation, release, deployment, or production acceptance by itself.
