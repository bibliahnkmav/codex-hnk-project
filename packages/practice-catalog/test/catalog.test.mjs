import test from "node:test";
import assert from "node:assert/strict";
import { evaluatePracticeAdmission, loadPracticeCatalog, validatePracticeCatalogEntry } from "../.test-build/src/index.js";
import { assertQuestRendererCoverage } from "../../quest-engine/.test-build/renderer-registry.js";

const sha = "a".repeat(40);
const source = (content_id) => ({
  repository: "bibliahnkmav/codex-hnk-project",
  path: "docs/domains/espiritismo/example-source.md",
  commit: sha,
  blob_sha: sha,
  content_id,
  content_version: "1.0.0",
  content_type: "KARDECIST_REFERENCE",
  editorial_status: "APROVADO",
  approval_ref: `approval:${content_id}`,
});
const entry = () => ({
  schema_version: "3.0.0",
  practice_id: "hnk.practice.example",
  catalog_version: "1.0.0",
  lifecycle: "READY",
  domain: "KARDECIST_STUDY",
  title: "Prática de estudo de exemplo",
  summary: "Entrada de teste sem texto-fonte copiado.",
  duration: { mode: "FLEXIBLE", suggested_minutes: [5, 10] },
  source_refs: [source("example-source")],
  rights_decisions: [{
    status: "GRANTED",
    evidence_ref: "rights:example",
    permitted_uses: ["preview", "execute"],
    scope: "Uso neste fluxo de teste",
  }],
  runtime_definition_ref: {
    repository: "bibliahnkmav/codex-hnk-project",
    path: "packages/example/runtime.json",
    commit: sha,
    blob_sha: sha,
    definition_id: "example.runtime",
    definition_version: "1.0.0",
  },
  renderer_coverage_ref: "renderer-coverage:example",
  safety_review_ref: "safety:example",
  admission: { level: "LISTED", blockers: [], evidence_refs: [] },
});

const context = () => ({
  verifySource: () => true,
  verifyApproval: () => true,
  verifyRights: () => true,
  assertRendererCoverage: assertQuestRendererCoverage,
  verifyRendererCoverage: () => true,
  verifySafety: () => true,
  verifyRuntimeDefinition: () => ({
    id: "example.runtime",
    kind: "hnk.practice_definition",
    phases: [{
      id: "intro",
      type: "NARRATIVE",
      source: { kind: "PLATFORM_EXPERIENCE" },
      required_for_completion: true,
    }],
  }),
  rendererRegistry: { NARRATIVE: () => null },
});

test("accepts a structurally valid catalog entry", () => {
  assert.deepEqual(validatePracticeCatalogEntry(entry()), []);
});

test("rejects unknown domain and mutable source identity", () => {
  const invalid = entry();
  invalid.domain = "MIXED_SPIRITUALITY";
  invalid.source_refs[0].commit = "main";
  const errors = validatePracticeCatalogEntry(invalid);
  assert.ok(errors.includes("unknown domain"));
  assert.ok(errors.some((error) => error.includes("source_refs[0].commit")));
});

test("rejects private reflection payloads", () => {
  const invalid = { ...entry(), privateReflection: "texto privado" };
  assert.ok(validatePracticeCatalogEntry(invalid).some((error) => error.includes("private")));
});

test("admits a fully verified practice entry as EXECUTABLE", () => {
  assert.equal(evaluatePracticeAdmission(entry(), context()).level, "EXECUTABLE");
});

test("blocks execution when any renderer is missing", () => {
  const ctx = context();
  ctx.rendererRegistry = {};
  const result = evaluatePracticeAdmission(entry(), ctx);
  assert.equal(result.level, "PREVIEWABLE");
  assert.ok(result.blockers.some((item) => item.includes("No QuestRenderer")));
});

test("does not preview without explicit preview rights", () => {
  const item = entry();
  item.admission.level = "EXECUTABLE";
  item.rights_decisions[0].permitted_uses = ["execute"];
  const result = evaluatePracticeAdmission(item, context());
  assert.equal(result.level, "LISTED");
  assert.ok(result.blockers.some((item) => item.includes("preview permission")));
});

test("rejects unknown fields that could carry ungoverned user data", () => {
  const item = { ...entry(), userNotes: "conteúdo não previsto no contrato" };
  assert.ok(validatePracticeCatalogEntry(item).some((error) => error.includes("unsupported field")));
});

test("loads only structurally valid entries", () => {
  const result = loadPracticeCatalog([entry(), { invalid: true }]);
  assert.equal(result.entries.length, 1);
  assert.equal(result.errors.length, 1);
});

test("rejects duplicate stable practice identities", () => {
  const result = loadPracticeCatalog([entry(), entry()]);
  assert.equal(result.entries.length, 0);
  assert.ok(result.errors.some((error) => error.errors[0].includes("duplicate practice_id")));
});

test("does not accept a non-array catalog payload", () => {
  const result = loadPracticeCatalog({ entries: [entry()] });
  assert.equal(result.entries.length, 0);
  assert.ok(result.errors[0].errors[0].includes("must be an array"));
});

test("requires renderer coverage evidence to be verified, not merely named", () => {
  const ctx = context();
  ctx.verifyRendererCoverage = () => false;
  const result = evaluatePracticeAdmission(entry(), ctx);
  assert.equal(result.level, "PREVIEWABLE");
  assert.ok(result.blockers.some((item) => item.includes("renderer coverage evidence")));
});

test("requires a verified safety review before execution", () => {
  const ctx = context();
  ctx.verifySafety = () => false;
  const result = evaluatePracticeAdmission(entry(), ctx);
  assert.equal(result.level, "PREVIEWABLE");
  assert.ok(result.blockers.some((item) => item.includes("safety/privacy review")));
});


test("rejects the removed legacy study_models field", () => {
  const item = { ...entry(), study_models: ["TEOLOGICO_ESPIRITUAL", "TERAPEUTICO_DEVOCIONAL"] };
  assert.ok(validatePracticeCatalogEntry(item).some((error) => error.includes("unsupported field: study_models")));
});
