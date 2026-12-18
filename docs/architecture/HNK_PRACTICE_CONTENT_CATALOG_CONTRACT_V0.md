# HNK Practice content catalog contract — V0

- **Status:** proposed architecture contract; no production catalog implementation.
- **Related decisions:** ADR-001 through ADR-004 (accepted); Day-independent runtime boundary design and implementation.
- **Source authority:** HNK-MAV content remains governed by its own official repository and editorial process.

## 1. Purpose

Define a thin, versioned catalog that connects approved source material to HNK Practice without creating a second practice engine, weakening editorial governance or copying content without permission.

The catalog answers:
- What is this practice and which domain does it belong to?
- Which exact editorial content/version does it use?
- What approvals and rights permit its use?
- Which phases and existing QuestRuntime renderers are required?
- Is it eligible to be listed, previewed or executed?

It does not author Bible content, approve editorial material, grant canonical Day rewards, or replace QuestRuntime.

## 2. Domain separation

Use a controlled `domain` field. Initial domains:
- `BIBLICAL_CHRISTIAN`
- `KARDECIST_STUDY`
- `INTELLECTUAL_DEVELOPMENT`
- `PROFESSIONAL_DEVELOPMENT`
- `HNK_CREATION`
- `REFLECTION`

Domain is not a theological equivalence claim. Biblical-Christian and Kardecist materials must remain separately labeled, sourced and interpreted. Comparative study, when explicitly designed, must cite both sources and disclose the comparison method; it must not silently blend their claims.

## 3. Stable identity and versioning

Each practice definition has:
- `practice_id`: stable identity; never encode its version in this ID.
- `version`: catalog-definition version.
- `status`: catalog lifecycle state, distinct from editorial source status.
- `source_refs[]`: exact source repository, path, immutable commit, source item ID, source version and source status.
- `study_model`: for biblical studies, one of the three official HNK-MAV values; this does not replace `content_type`.
- `runtime_definition`: Day-independent `QuestRuntimeDefinition`, with no fabricated Day or canonical metadata.

Catalog version and editorial content version are independent. A catalog-only change must not rewrite or imply a new editorial approval. Any source content update requires a new source version reference and renewed eligibility checks.

## 4. Proposed record shape

Conceptual TypeScript shape (not yet implemented):

```ts
type PracticeDomain =
  | "BIBLICAL_CHRISTIAN"
  | "KARDECIST_STUDY"
  | "INTELLECTUAL_DEVELOPMENT"
  | "PROFESSIONAL_DEVELOPMENT"
  | "HNK_CREATION"
  | "REFLECTION";

type CatalogStatus =
  | "DRAFT"
  | "IN_REVIEW"
  | "BLOCKED"
  | "READY"
  | "RETIRED";

type StudyModel =
  | "TEOLOGICO_ESPIRITUAL"
  | "TERAPEUTICO_DEVOCIONAL"
  | "FOCADO_ESPIRITUALIDADE";

interface PracticeSourceRef {
  repository: string;
  path: string;
  commit: string;
  content_id?: string;
  legacy_id?: string;
  content_type: string;
  source_version: string;
  source_status: string;
  study_model?: StudyModel;
  approval_ref?: string;
  rights_ref?: string;
}

interface PracticeCatalogEntry {
  practice_id: string;
  version: string;
  status: CatalogStatus;
  domain: PracticeDomain;
  title: string;
  summary: string;
  duration: { mode: "FLEXIBLE"; suggested_minutes?: number[] };
  source_refs: PracticeSourceRef[];
  runtime_definition: QuestRuntimeDefinition;
  release_gates: {
    editorial_approved: boolean;
    source_version_pinned: boolean;
    rights_cleared: boolean;
    renderer_coverage_verified: boolean;
    safety_reviewed: boolean;
  };
}
```

The shape is a proposal for review, not a schema guarantee. Production validation must reject unknown enum values, missing provenance, mutable source references and incomplete release gates.

## 5. Eligibility and fail-closed rules

A catalog entry may be **listed** only when its metadata is valid and its source classification is clear.

A catalog entry may be **previewed** only when its preview content is authorized for CODEX distribution and its source version is pinned.

A catalog entry may be **executed** only when all applicable gates pass:
1. source item and exact version are identified;
2. source editorial status is `APROVADO` for that version;
3. required approval evidence is linked;
4. explicit rights/permission for CODEX use and distribution is recorded;
5. domain and provenance are visible to the user;
6. every required Quest phase has a registered renderer via `assertQuestRendererCoverage`;
7. safety and privacy review is complete;
8. for a biblical passage, the HNK-MAV text and its three study models are separately identified and approved for the intended use.

Never infer eligibility from repository visibility, a successful Git merge, a historical approval label, or the existence of a study file. Missing or contradictory metadata means `BLOCKED`, not a best-effort execution.

## 6. Runtime mapping

Use the already implemented Day-independent `QuestRuntimeDefinition` and existing `QuestRuntime` / `ExperienceDirector`.

Allowed phase vocabulary comes from `QuestPhaseType`. Candidate phase patterns may include:
- `NARRATIVE` for a short orientation;
- `INSTRUCTION` for how to use the practice;
- `READ` for authorized source text;
- `FOCUS` for optional guided attention/observation;
- `RETURN` for a voluntary closing step.

These are mapping candidates, not a required fixed sequence. The actual phase list must be derived from the approved practice and renderer capabilities. No journal phase is required by default.

The runtime must not:
- create a fake `day` or `canonical` object;
- call Day registry/catalog/progression for generic practices;
- award XP, seals or canonical completion;
- convert completion of a personal practice into a theological, therapeutic or recovery outcome;
- execute agents or remote processing without a separate approved design and explicit authorization.

## 7. Source repository boundary

For HNK-MAV:
- the HNK-MAV repository remains the canonical editorial source;
- CODEX stores immutable references and integration metadata;
- content bodies are consumed only after rights clearance;
- do not edit or approve HNK-MAV content from CODEX;
- source updates require explicit re-audit before catalog release.

For other domains, apply equivalent provenance and rights requirements. Kardecist source material must be identified as Kardecist and must not be presented as biblical canon.

## 8. Candidate first entry (not executable)

| Field | Proposed value |
|---|---|
| `practice_id` | `hnk.practice.biblical.psalm-023` |
| `domain` | `BIBLICAL_CHRISTIAN` |
| `candidate` | Psalm 23 |
| `catalog status` | `BLOCKED` |
| Reason | Historical text approval exists, but source comparison and three final study models remain pending; CODEX redistribution permission is not established. |

This row is a planning record only. It does not create a runtime definition or publish Psalm 23.

Psalm 91 is not the first complete-passage candidate: only verses 1–8 have individual approvals, verses 9–16 remain pending, and the complete passage is explicitly not approved.

## 9. Validation requirements before implementation

- Schema validation and enum exhaustiveness.
- Stable identity/version behavior and immutable source pinning.
- Reject missing approval, rights or source provenance.
- Reject biblical entries missing any required approved study model.
- Reject unsupported required phase renderer.
- Ensure generic completion remains local and never calls Day/server completion.
- Ensure domain labels and citations are visible in catalog/detail views.
- Ensure catalog cannot import private reflections or user health data.
- Regression tests proving Day registry and Day progression are unchanged.

## 10. Next work

1. Complete HNK-MAV editorial/source work for the selected candidate in the source repository.
2. Obtain rights/permission decision.
3. Review and accept this catalog contract.
4. Implement a static, versioned catalog loader and validator.
5. Add one executable practice only after all release gates pass.
