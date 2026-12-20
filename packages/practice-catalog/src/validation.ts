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
const PRIVATE_KEYS = /reflection|prayer|dream|health|medical|voice.?transcript|intimate|journal|personal.?narrative/i;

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

function allowedKeys(value: Record<string, unknown>, allowed: string[], label: string, errors: string[]): void {
  for (const key of Object.keys(value)) {
    if (!allowed.includes(key)) errors.push(`${label} contains unsupported field: ${key}`);
  }
}

function validateIdentity(source: unknown, label: string, errors: string[]): void {
  if (!isRecord(source)) {
    errors.push(`${label} must be an object`);
    return;
  }
  for (const field of ["repository", "path", "content_id", "content_version"]) {
    if (!nonEmpty(source[field])) errors.push(`${label}.${field} is required`);
  }
  if (!nonEmpty(source.commit) || !SHA40.test(source.commit)) errors.push(`${label}.commit must be a 40-character Git SHA`);
  if (!nonEmpty(source.blob_sha) || !SHA40.test(source.blob_sha)) errors.push(`${label}.blob_sha must be a 40-character Git SHA`);
}

function validateSource(source: unknown, label: string, errors: string[]): void {
  if (!isRecord(source)) {
    errors.push(`${label} must be an object`);
    return;
  }
  allowedKeys(source, ["repository", "path", "commit", "blob_sha", "content_id", "content_version", "content_type", "editorial_status", "approval_ref", "derived_from"], label, errors);
  validateIdentity(source, label, errors);
  for (const field of ["content_type", "editorial_status", "approval_ref"]) {
    if (!nonEmpty(source[field])) errors.push(`${label}.${field} is required`);
  }
  const isHnkKodeTranslation = /HNK.?KODE.*TRANSLATION|TRANSLATION.*HNK.?KODE/i.test(String(source.content_type));
  if (isHnkKodeTranslation && !source.derived_from) {
    errors.push(`${label}.derived_from must pin the exact HNK-MAV source for an HNK-KODE translation`);
  }
  if (isHnkKodeTranslation && isRecord(source.derived_from) &&
    String(source.derived_from.repository).toLowerCase() !== "bibliahnkmav/biblia-hnk-mav") {
    errors.push(`${label}.derived_from.repository must identify the official HNK-MAV source repository`);
  }
  if (source.derived_from !== undefined) {
    if (isRecord(source.derived_from)) {
      allowedKeys(source.derived_from, ["repository", "path", "commit", "blob_sha", "content_id", "content_version"], `${label}.derived_from`, errors);
    }
    validateIdentity(source.derived_from, `${label}.derived_from`, errors);
  }
}

export function validatePracticeCatalogEntry(input: unknown): string[] {
  const errors: string[] = [];
  if (!isRecord(input)) return ["entry must be an object"];

  allowedKeys(input, [
    "schema_version", "practice_id", "catalog_version", "lifecycle", "domain", "title", "summary",
    "duration", "source_refs", "rights_decisions", "study_models", "runtime_definition_ref",
    "renderer_coverage_ref", "safety_review_ref", "admission",
  ], "entry", errors);

  if (input.schema_version !== PRACTICE_CATALOG_SCHEMA_VERSION) errors.push("unsupported schema_version (expected 2.0.0)");
  if (!nonEmpty(input.practice_id)) errors.push("practice_id is required");
  if (!nonEmpty(input.catalog_version)) errors.push("catalog_version is required");
  if (!LIFECYCLES.has(String(input.lifecycle))) errors.push("unknown lifecycle");
  if (!DOMAINS.has(String(input.domain))) errors.push("unknown domain");
  if (!nonEmpty(input.title)) errors.push("title is required");
  if (!nonEmpty(input.summary)) errors.push("summary is required");

  if (!isRecord(input.duration)) {
    errors.push("duration must be an object");
  } else {
    allowedKeys(input.duration, ["mode", "suggested_minutes"], "duration", errors);
    if (input.duration.mode !== "FLEXIBLE") errors.push("duration.mode must be FLEXIBLE");
    if (input.duration.suggested_minutes !== undefined &&
      (!Array.isArray(input.duration.suggested_minutes) ||
        input.duration.suggested_minutes.some((n) => !Number.isInteger(n) || Number(n) <= 0))) {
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
    const label = `rights_decisions[${index}]`;
    if (!isRecord(decision)) {
      errors.push(`${label} must be an object`);
      return;
    }
    allowedKeys(decision, ["status", "evidence_ref", "permitted_uses", "scope"], label, errors);
    if (!["GRANTED", "DENIED", "PENDING", "NOT_REQUIRED"].includes(String(decision.status))) errors.push(`${label}.status is invalid`);
    for (const field of ["evidence_ref", "scope"]) if (!nonEmpty(decision[field])) errors.push(`${label}.${field} is required`);
    if (!Array.isArray(decision.permitted_uses) || decision.permitted_uses.some((use) => !["preview", "execute"].includes(String(use)))) {
      errors.push(`${label}.permitted_uses is invalid`);
    }
  });

  if (!isRecord(input.runtime_definition_ref)) errors.push("runtime_definition_ref is required");
  else {
    const ref = input.runtime_definition_ref;
    allowedKeys(ref, ["repository", "path", "commit", "blob_sha", "definition_id", "definition_version"], "runtime_definition_ref", errors);
    for (const field of ["repository", "path", "definition_id", "definition_version"]) {
      if (!nonEmpty(ref[field])) errors.push(`runtime_definition_ref.${field} is required`);
    }
    if (!nonEmpty(ref.commit) || !SHA40.test(ref.commit)) errors.push("runtime_definition_ref.commit must be a 40-character Git SHA");
    if (!nonEmpty(ref.blob_sha) || !SHA40.test(ref.blob_sha)) errors.push("runtime_definition_ref.blob_sha must be a 40-character Git SHA");
  }

  if (!isRecord(input.admission)) errors.push("admission is required");
  else {
    allowedKeys(input.admission, ["level", "blockers", "evidence_refs"], "admission", errors);
    if (!ADMISSIONS.has(String(input.admission.level))) errors.push("unknown admission level");
    if (!Array.isArray(input.admission.blockers) || input.admission.blockers.some((x) => !nonEmpty(x))) errors.push("admission.blockers must be a string array");
    if (!Array.isArray(input.admission.evidence_refs) || input.admission.evidence_refs.some((x) => !nonEmpty(x))) errors.push("admission.evidence_refs must be a string array");
  }

  if (input.study_models !== undefined) {
    if (!Array.isArray(input.study_models)) errors.push("study_models must be an array");
    else {
      const seen = new Set<StudyModel>();
      input.study_models.forEach((model, index) => {
        const label = `study_models[${index}]`;
        if (!isRecord(model)) {
          errors.push(`${label} must be an object`);
          return;
        }
        allowedKeys(model, ["model", "source", "approval_ref", "role", "derived_from", "foundation_ref"], label, errors);
        if (!STUDY_MODELS.has(String(model.model))) errors.push(`${label}.model is unknown`);
        else if (seen.has(model.model as StudyModel)) errors.push(`${label}.model is duplicated`);
        else seen.add(model.model as StudyModel);
        validateSource(model.source, `${label}.source`, errors);
        if (!nonEmpty(model.approval_ref)) errors.push(`${label}.approval_ref is required`);
        if (!["FOUNDATIONAL", "DERIVED"].includes(String(model.role))) errors.push(`${label}.role is invalid`);
        if (model.foundation_ref !== undefined && !nonEmpty(model.foundation_ref)) errors.push(`${label}.foundation_ref must be non-empty when present`);
      });
    }
  }

  if (input.domain === "BIBLICAL_CHRISTIAN") {
    if (!Array.isArray(input.study_models)) {
      errors.push("BIBLICAL_CHRISTIAN entries require all three approved HNK-MAV study model references");
    } else {
      const models = input.study_models.filter(isRecord);
      for (const required of ["TEOLOGICO_ESPIRITUAL", "TERAPEUTICO_DEVOCIONAL", "FOCADO_ESPIRITUALIDADE"]) {
        if (!models.some((model) => model.model === required)) {
          errors.push(`BIBLICAL_CHRISTIAN entries require study model: ${required}`);
        }
      }
      const foundational = models.find((model) => model.model === "TEOLOGICO_ESPIRITUAL");
      if (foundational && foundational.role !== "FOUNDATIONAL") {
        errors.push("TEOLOGICO_ESPIRITUAL must be FOUNDATIONAL");
      }
      for (const derivedName of ["TERAPEUTICO_DEVOCIONAL", "FOCADO_ESPIRITUALIDADE"]) {
        const derived = models.find((model) => model.model === derivedName);
        if (derived && derivedName === "TERAPEUTICO_DEVOCIONAL" &&
          (derived.role !== "DERIVED" || derived.derived_from !== "TEOLOGICO_ESPIRITUAL")) {
          errors.push("TERAPEUTICO_DEVOCIONAL must be DERIVED from TEOLOGICO_ESPIRITUAL");
        }
        if (derived && derivedName === "FOCADO_ESPIRITUALIDADE" &&
          (derived.role !== "DERIVED" || derived.derived_from !== "TERAPEUTICO_DEVOCIONAL")) {
          errors.push("FOCADO_ESPIRITUALIDADE (official FE) must be DERIVED from TERAPEUTICO_DEVOCIONAL");
        }
        if (derived && derivedName === "FOCADO_ESPIRITUALIDADE" && derived.foundation_ref !== "TEOLOGICO_ESPIRITUAL") {
          errors.push("FOCADO_ESPIRITUALIDADE (official FE) must retain foundation_ref to TEOLOGICO_ESPIRITUAL");
        }
      }
    }
  }

  if (input.renderer_coverage_ref !== undefined && !nonEmpty(input.renderer_coverage_ref)) errors.push("renderer_coverage_ref must be non-empty when present");
  if (input.safety_review_ref !== undefined && !nonEmpty(input.safety_review_ref)) errors.push("safety_review_ref must be non-empty when present");
  if (hasPrivatePayload(input)) errors.push("catalog entries must not contain private reflection, prayer, dream, health, transcript or intimate narrative payloads");
  return [...new Set(errors)];
}
