# ADR-004 — Technical Evidence Boundary and HNK Ontology

**Status:** ACCEPTED — explicitly approved by the project owner on 2026-12-18  
**Date:** 2026-12-18  
**Scope:** Wording and interpretation of software evidence, observations, and HNK domain ontology

## Context

The existing approved architecture document `docs/architecture/HNK_PRACTICE_SESSION_EVIDENCE_PERSISTENCE_V1.md` ends with the sentence:

> Evidência estruturada prova execução do protocolo; Vault preserva a experiência íntima; nenhum dos dois prova sucesso paranormal.

The first two clauses describe software responsibilities. The final clause goes beyond the scope of a software evidence contract: it makes a categorical judgment about a domain ontology that the project owner has declared as a foundational HNK premise.

The HNK project requires a clear distinction between:
- HNK ontology and domain foundations;
- what a particular software component is designed to represent;
- what the current implementation can observe, store, or verify;
- the implementation state of a capability (specified, modeled, implemented, tested, released, or operational).

A limited instrumentation boundary must not be written as a denial or adjudication of the full HNK ontology. Equally, this correction must not falsely claim that the software has technically verified every phenomenon or capability described by HNK.

## Decision proposed

Replace the final sentence with:

> A evidência técnica registra os eventos, estados e artefatos que o software consegue observar e verificar. Seu escopo é limitado ao sistema instrumentado e não constitui julgamento completo da ontologia HNK.

Preserve the existing distinction among:
- **ACTION** — what the user or system did;
- **OBSERVATION** — what the instrumented software directly observed;
- **RESULT** — the resulting software state or artifact;
- **INTERPRETATION** — meaning assigned by the user or an authorized HNK process;
- **SOURCE/CANON REF** — the relevant versioned source.

This ADR does not assert that the current software has implemented or verified all HNK phenomena, astral interactions, or agent capabilities. Those remain governed by their own implementation and verification states. It also does not reduce HNK ontology to metaphor or hypothesis.

## Consequences

- Software evidence remains technically bounded and auditable.
- The HNK domain foundation is not silently overridden by an engineering sentence.
- Documentation can state what the runtime did and did not observe without claiming authority over the entire HNK ontology.
- Existing evidence schemas and telemetry exclusions remain in force unless separately changed through an approved decision.

## Required implementation/documentation gates

- Review the exact wording in the current evidence persistence document.
- Confirm that the replacement preserves the intended software evidence boundary.
- Search related architecture, telemetry, and evidence documents for categorical statements that exceed the scope of their instrumentation.
- Do not change evidence schemas, runtime behavior, or verification claims as part of this wording correction.
- Keep capability implementation states explicit and independently testable.

## Rejected alternatives

- **Keep the categorical sentence unchanged:** rejected because it makes a broader ontological judgment than the software evidence boundary can support.
- **Claim that structured software evidence verifies all HNK phenomena:** rejected because that would overstate the current instrumented system and implementation state.
- **Describe HNK foundations as merely metaphorical:** rejected because it conflicts with the project's declared internal ontology.

## Open questions

- Should this wording be adopted as a general documentation rule for all CODEX evidence and telemetry contracts?
- Which other documents contain similar overreach and should be reviewed in a separate, traceable change?

## Reference

- `docs/architecture/HNK_PRACTICE_SESSION_EVIDENCE_PERSISTENCE_V1.md`
- `docs/architecture/HNK_PRACTICE_TECHNICAL_FEASIBILITY_AUDIT_V0.md`
