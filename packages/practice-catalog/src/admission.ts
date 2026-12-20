import { assertQuestRendererCoverage } from "@hnk/quest-engine";
import type {
  AdmissionEvidenceContext,
  AdmissionResult,
  PracticeCatalogEntry,
  RightsDecisionRef,
  StudyModel,
} from "./types.js";
import { validatePracticeCatalogEntry } from "./validation.js";

const REQUIRED_BIBLICAL_MODELS: StudyModel[] = [
  "TEOLOGICO_ESPIRITUAL",
  "TERAPEUTICO_DEVOCIONAL",
  "FOCADO_ESPIRITUALIDADE",
];

function rightsForUse(decisions: RightsDecisionRef[], use: "preview" | "execute"): RightsDecisionRef[] {
  return decisions.filter((decision) =>
    (decision.status === "GRANTED" || decision.status === "NOT_REQUIRED") &&
    decision.permitted_uses.includes(use),
  );
}

export function evaluatePracticeAdmission(
  entry: PracticeCatalogEntry,
  context: AdmissionEvidenceContext,
): AdmissionResult {
  const schemaErrors = validatePracticeCatalogEntry(entry);
  if (schemaErrors.length) {
    return { level: "LISTED", blockers: schemaErrors, evidence_refs: [] };
  }

  const blockers: string[] = [];
  const evidence = new Set<string>();
  if (entry.lifecycle !== "READY") blockers.push("catalog lifecycle is not READY");

  for (const source of entry.source_refs) {
    if (!context.verifySource(source)) blockers.push(`source not immutably verified: ${source.content_id}`);
  }

  const previewRights = rightsForUse(entry.rights_decisions, "preview");
  if (!previewRights.some((decision) => context.verifyRights(decision, "preview"))) {
    blockers.push("explicit preview permission is missing or unverified");
  } else previewRights.forEach((decision) => evidence.add(decision.evidence_ref));

  if (blockers.length) return { level: "LISTED", blockers, evidence_refs: [...evidence] };

  const executionBlockers: string[] = [];
  for (const source of entry.source_refs) {
    if (!context.verifyApproval(source, source.approval_ref)) {
      executionBlockers.push(`editorial approval not verified: ${source.content_id}`);
    } else evidence.add(source.approval_ref);
  }

  const runtimeDefinition = context.verifyRuntimeDefinition(entry.runtime_definition_ref);
  if (!runtimeDefinition) {
    executionBlockers.push("immutable runtime definition could not be verified");
  } else {
    try {
      assertQuestRendererCoverage(runtimeDefinition, context.rendererRegistry);
      if (!entry.renderer_coverage_ref || !context.verifyRendererCoverage(entry.renderer_coverage_ref, runtimeDefinition)) {
        executionBlockers.push("renderer coverage evidence reference is missing or unverified");
      } else evidence.add(entry.renderer_coverage_ref);
    } catch (error) {
      executionBlockers.push(error instanceof Error ? error.message : "renderer coverage failed");
    }
  }

  const executeRights = rightsForUse(entry.rights_decisions, "execute");
  if (!executeRights.some((decision) => context.verifyRights(decision, "execute"))) {
    executionBlockers.push("explicit execution permission is missing or unverified");
  } else executeRights.forEach((decision) => evidence.add(decision.evidence_ref));

  if (!entry.safety_review_ref || !context.verifySafety(entry.safety_review_ref)) {
    executionBlockers.push("safety/privacy review is missing or unverified");
  } else evidence.add(entry.safety_review_ref);

  if (entry.domain === "BIBLICAL_CHRISTIAN") {
    const models = entry.study_models ?? [];
    for (const required of REQUIRED_BIBLICAL_MODELS) {
      const model = models.find((item) => item.model === required);
      if (!model) {
        executionBlockers.push(`required HNK-MAV study model is missing: ${required}`);
        continue;
      }
      if (!context.verifySource(model.source) || !context.verifyApproval(model.source, model.approval_ref)) {
        executionBlockers.push(`HNK-MAV study model approval/source not verified: ${required}`);
      } else evidence.add(model.approval_ref);
    }
    const foundational = models.find((item) => item.model === "TEOLOGICO_ESPIRITUAL");
    if (foundational && foundational.role !== "FOUNDATIONAL") executionBlockers.push("TEOLOGICO_ESPIRITUAL must be FOUNDATIONAL");
    for (const derivedName of ["TERAPEUTICO_DEVOCIONAL", "FOCADO_ESPIRITUALIDADE"] as const) {
      const derived = models.find((item) => item.model === derivedName);
      if (derived && (derived.role !== "DERIVED" || derived.derived_from !== "TEOLOGICO_ESPIRITUAL")) {
        executionBlockers.push(`${derivedName} must identify TEOLOGICO_ESPIRITUAL as its foundation`);
      }
    }
  }

  return executionBlockers.length
    ? { level: "PREVIEWABLE", blockers: executionBlockers, evidence_refs: [...evidence] }
    : { level: "EXECUTABLE", blockers: [], evidence_refs: [...evidence] };
}
