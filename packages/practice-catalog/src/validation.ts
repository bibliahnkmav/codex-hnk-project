import {
  PRACTICE_CATALOG_SCHEMA_VERSION,
  type PracticeCatalogEntry,
  type StudyModel,
} from "./types.js";

const DOMAINS = new Set([
  "BIBLICAL_CHRISTIAN",
  "KARDECIST_STUDY",
  "REFLECTION",
  "INTELLECTUAL_DEVELOPMENT",
  "PROFESSIONAL_DEVELOPMENT",
  "HNK_CREATION",
]);
const LIFECYCLES = new Set(["DRAFT", "IN_REVIEW", "BLOCKED", "READY", "RETIRED"]);
const ADMISSIONS = new Set(["LISTED", "PREVIEWABLE", "EXECUTABLE"]);
const STUDY_MODELS = new Set([
  "TEOLOGICO_ESPIRITUAL",
  "TERAPEUTICO_DEVOCIONAL",
  "FOCADO_ESPIRITUALIDADE",
]);
const SHA40 = /^[a-f0-9]{40}$/i;
const PRIVATE_KEYS = /^(reflection|privateReflection|prayer|dreams?|health|medical|voiceTranscript|intimateNarrative|personalJournal)$/i;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function nonEmpty(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function hasPrivatePayload(value: unknown): boolean {
  if (Array.isArray(value)) return value.some(hasPrivatePayload);
  if (!isRecord(value)) return false;
  return Object.entries(value).some(([key, nested]) => PRIVATE_KEYS.test(key) || hasPrivatePayload(nested));
}

function validateSource(source: unknown, label: string, errors: string[]): void {
  if (!isRecord(source)) {
    errors.push(`${label} must be an object`);
    return;
  }
  for (const field of ["repository", "path", "content_id", "content_version", "content_type", "editorial_status", "approval_ref"]) {
    if (!nonEmpty(source[field])) errors.push(`${label}.${field} is required`);
  }
  if (!nonEmpty(source.commit) || !SHA40.test(source.commit)) errors.push(`${label}.commit must be a 40-character Git SHA`);
  if (!nonEmpty(source.blob_sha) || !SHA40.test(source.blob_sha)) errors.push(`${label}.blob_sha must be a 40-character Git SHA`);
}

export function validatePracticeCatalogEntry(input: unknown): string[] {
  const errors: string[] = [];
  if (!isRecord(input)) return ["entry must be an object"];

  if (input.schema_version !== PRACTICE_CATALOG_SCHEMA_VERSION) errors.push("unsupported schema_version");
  if (!nonEmpty(input.practice_id)) errors.push("practice_id is required");
  if (!nonEmpty(input.catalog_version)) errors.push("catalog_version is required");
  if (!LIFECYCLES.has(String(input.lifecycle))) errors.push("unknown lifecycle");
  if (!DOMAINS.has(String(input.domain))) errors.push("unknown domain");
  if (!nonEmpty(input.title)) errors.push("title is required");
  if (!nonEmpty(input.summary)) errors.push("summary is required");

  if (!isRecord(input.duration) || input.duration.mode !== "FLEXIBLE") {
    errors.push("duration.mode must be FLEXIBLE");
  } else if (input.duration.suggested_minutes !== undefined) {
    if (!Array.isArray(input.duration.suggested_minutes) ||
      input.duration.suggested_minutes.some((n) => !Number.isInteger(n) || Number(n) <= 0)) {
      errors.push("duration.suggested_minutes must contain positive integers");
    }
  }

  if (!Array.isArray(input.source_refs) || input.source_refs.length === 0) {
    errors.push("source_refs must contain at least one immutable source");
  } else {
    input.source_refs.forEach((source, index) => validateSource(source, `source_refs[${index}]`, errors));
  }

  if (!Array.isArray(input.rights_decisions)) errors.push("rights_decisions must be an array");
  else input.rights_decisions.forEach((decision, index) => {
    if (!isRecord(decision)) {
      errors.push(`rights_decisions[${index}] must be an object`);
      return;
    }
    if (!["GRANTED", "DENIED", "PENDING", "NOT_REQUIRED"].includes(String(decision.status))) errors.push(`rights_decisions[${index}].status is invalid`);
    for (const field of ["evidence_ref", "scope"]) if (!nonEmpty(decision[field])) errors.push(`rights_decisions[${index}].${field} is required`);
    if (!Array.isArray(decision.permitted_uses) || decision.permitted_uses.some((use) => !["preview", "execute"].includes(String(use)))) {
      errors.push(`rights_decisions[${index}].permitted_uses is invalid`);
    }
  });

  if (!isRecord(input.runtime_definition_ref)) errors.push("runtime_definition_ref is required");
  else {
    for (const field of ["repository", "path", "definition_id", "definition_version"]) {
      if (!nonEmpty(input.runtime_definition_ref[field])) errors.push(`runtime_definition_ref.${field} is required`);
    }
    if (!nonEmpty(input.runtime_definition_ref.commit) || !SHA40.test(input.runtime_definition_ref.commit)) errors.push("runtime_definition_ref.commit must be a 40-character Git SHA");
    if (!nonEmpty(input.runtime_definition_ref.blob_sha) || !SHA40.test(input.runtime_definition_ref.blob_sha)) errors.push("runtime_definition_ref.blob_sha must be a 40-character Git SHA");
  }

  if (!isRecord(input.admission)) errors.push("admission is required");
  else {
    if (!ADMISSIONS.has(String(input.admission.level))) errors.push("unknown admission level");
    if (!Array.isArray(input.admission.blockers) || input.admission.blockers.some((x) => !nonEmpty(x))) errors.push("admission.blockers must be a string array");
    if (!Array.isArray(input.admission.evidence_refs) || input.admission.evidence_refs.some((x) => !nonEmpty(x))) errors.push("admission.evidence_refs must be a string array");
  }

  if (input.study_models !== undefined) {
    if (!Array.isArray(input.study_models)) errors.push("study_models must be an array");
    else {
      const seen = new Set<StudyModel>();
      input.study_models.forEach((model, index) => {
        if (!isRecord(model)) {
          errors.push(`study_models[${index}] must be an object`);
          return;
        }
        if (!STUDY_MODELS.has(String(model.model))) errors.push(`study_models[${index}].model is unknown`);
        else if (seen.has(model.model as StudyModel)) errors.push(`study_models[${index}].model is duplicated`);
        else seen.add(model.model as StudyModel);
        validateSource(model.source, `study_models[${index}].source`, errors);
        if (!nonEmpty(model.approval_ref)) errors.push(`study_models[${index}].approval_ref is required`);
        if (!["FOUNDATIONAL", "DERIVED"].includes(String(model.role))) errors.push(`study_models[${index}].role is invalid`);
      });
    }
  }

  if (hasPrivatePayload(input)) errors.push("catalog entries must not contain private reflection, prayer, dream, health, transcript or intimate narrative payloads");
  return errors;
}
