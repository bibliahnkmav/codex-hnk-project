import type { QuestRendererRegistry, QuestRuntimeDefinition } from "@hnk/quest-engine";

export const PRACTICE_CATALOG_SCHEMA_VERSION = "2.0.0" as const;

export type CatalogLifecycle = "DRAFT" | "IN_REVIEW" | "BLOCKED" | "READY" | "RETIRED";
export type AdmissionLevel = "LISTED" | "PREVIEWABLE" | "EXECUTABLE";

export type PracticeDomain =
  | "BIBLICAL_CHRISTIAN"
  | "KARDECIST_STUDY"
  | "REFLECTION"
  | "INTELLECTUAL_DEVELOPMENT"
  | "PROFESSIONAL_DEVELOPMENT"
  | "HNK_CREATION";

export type StudyModel =
  | "TEOLOGICO_ESPIRITUAL"
  | "TERAPEUTICO_DEVOCIONAL"
  | "FOCADO_ESPIRITUALIDADE";

export interface ImmutableSourceIdentityRef {
  repository: string;
  path: string;
  commit: string;
  blob_sha: string;
  content_id: string;
  content_version: string;
}

export interface ImmutableSourceRef {
  repository: string;
  path: string;
  commit: string;
  blob_sha: string;
  content_id: string;
  content_version: string;
  content_type: string;
  editorial_status: string;
  approval_ref: string;
  derived_from?: ImmutableSourceIdentityRef;
}

export interface RightsDecisionRef {
  status: "GRANTED" | "DENIED" | "PENDING" | "NOT_REQUIRED";
  evidence_ref: string;
  permitted_uses: string[];
  scope: string;
}

export interface BiblicalStudyModelRef {
  model: StudyModel;
  source: ImmutableSourceRef;
  approval_ref: string;
  role: "FOUNDATIONAL" | "DERIVED";
  derived_from?: string;
  foundation_ref?: string;
}

export interface ImmutableRuntimeDefinitionRef {
  repository: string;
  path: string;
  commit: string;
  blob_sha: string;
  definition_id: string;
  definition_version: string;
}

export interface PracticeCatalogEntry {
  schema_version: typeof PRACTICE_CATALOG_SCHEMA_VERSION;
  practice_id: string;
  catalog_version: string;
  lifecycle: CatalogLifecycle;
  domain: PracticeDomain;
  title: string;
  summary: string;
  duration: {
    mode: "FLEXIBLE";
    suggested_minutes?: number[];
  };
  source_refs: ImmutableSourceRef[];
  rights_decisions: RightsDecisionRef[];
  study_models?: BiblicalStudyModelRef[];
  runtime_definition_ref: ImmutableRuntimeDefinitionRef;
  renderer_coverage_ref?: string;
  safety_review_ref?: string;
  admission: {
    level: AdmissionLevel;
    blockers: string[];
    evidence_refs: string[];
  };
}

export interface AdmissionEvidenceContext {
  verifySource: (source: ImmutableSourceRef) => boolean;
  verifyApproval: (source: ImmutableSourceRef, approvalRef: string) => boolean;
  verifyRights: (decision: RightsDecisionRef, use: "preview" | "execute") => boolean;
  assertRendererCoverage: (definition: QuestRuntimeDefinition, registry: QuestRendererRegistry) => void;
  verifyRendererCoverage: (evidenceRef: string, definition: QuestRuntimeDefinition) => boolean;
  verifySafety: (reviewRef: string) => boolean;
  verifyRuntimeDefinition: (ref: ImmutableRuntimeDefinitionRef) => QuestRuntimeDefinition | undefined;
  rendererRegistry: QuestRendererRegistry;
}

export interface AdmissionResult {
  level: AdmissionLevel;
  blockers: string[];
  evidence_refs: string[];
}
