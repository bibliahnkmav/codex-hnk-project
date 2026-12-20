import test from "node:test";
import assert from "node:assert/strict";
import { evaluatePracticeAdmission, loadPracticeCatalog, validatePracticeCatalogEntry } from "../.test-build/src/index.js";
import { assertQuestRendererCoverage } from "../../quest-engine/.test-build/renderer-registry.js";

const sha = "a".repeat(40);
const source = (content_id) => ({
  repository: "bibliahnkmav/biblia-hnk-mav",
  path: "content/example.md",
  commit: sha,
  blob_sha: sha,
  content_id,
  content_version: "1.0.0",
  content_type: "BIBLICAL_TEXT",
  editorial_status: "APROVADO",
  approval_ref: `approval:${content_id}`,
});
const entry = () => ({
  schema_version: "2.0.0",
  practice_id: "hnk.practice.example",
  catalog_version: "1.0.0",
  lifecycle: "READY",
  domain: "BIBLICAL_CHRISTIAN",
  title: "Estudo bíblico de exemplo",
  summary: "Entrada de teste sem texto-fonte copiado.",
  duration: { mode: "FLEXIBLE", suggested_minutes: [5, 10] },
  source_refs: [source("psalm-23")],
  rights_decisions: [{
    status: "GRANTED",
    evidence_ref: "rights:example",
    permitted_uses: ["preview", "execute"],
    scope: "Uso neste fluxo de teste",
  }],
  study_models: [
    { model: "TEOLOGICO_ESPIRITUAL", source: source("psalm-23-te"), approval_ref: "approval:te", role: "FOUNDATIONAL" },
    { model: "TERAPEUTICO_DEVOCIONAL", source: source("psalm-23-td"), approval_ref: "approval:td", role: "DERIVED", derived_from: "TEOLOGICO_ESPIRITUAL" },
    { model: "FOCADO_ESPIRITUALIDADE", source: source("psalm-23-fe"), approval_ref: "approval:fe", role: "DERIVED", derived_from: "TERAPEUTICO_DEVOCIONAL", foundation_ref: "TEOLOGICO_ESPIRITUAL" },
  ],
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

test("admits a fully verified biblical entry as EXECUTABLE", () => {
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

test("requires all three distinct HNK-MAV study models", () => {
  const item = entry();
  item.study_models = item.study_models.filter((model) => model.model !== "FOCADO_ESPIRITUALIDADE");
  const errors = validatePracticeCatalogEntry(item);
  assert.ok(errors.some((error) => error.includes("FOCADO_ESPIRITUALIDADE")));
  const result = evaluatePracticeAdmission(item, context());
  assert.equal(result.level, "LISTED");
});

test("rejects HNK-KODE translation without exact HNK-MAV source linkage", () => {
  const item = entry();
  item.source_refs[0].content_type = "HNK_KODE_TRANSLATION";
  const errors = validatePracticeCatalogEntry(item);
  assert.ok(errors.some((error) => error.includes("derived_from")));
});

test("rejects unknown fields that could carry ungoverned user data", () => {
  const item = { ...entry(), userNotes: "conteúdo não previsto no contrato" };
  assert.ok(validatePracticeCatalogEntry(item).some((error) => error.includes("unsupported field")));
});

test("allows translation provenance only when immutable HNK-MAV identity is pinned", () => {
  const item = entry();
  item.source_refs[0].content_type = "HNK_KODE_TRANSLATION";
  item.source_refs[0].derived_from = {
    repository: "bibliahnkmav/biblia-hnk-mav",
    path: "salmos/salmo-023.md",
    commit: sha,
    blob_sha: sha,
    content_id: "psalm-23",
    content_version: "1.0.0",
  };
  assert.deepEqual(validatePracticeCatalogEntry(item), []);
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

test("rejects HNK-KODE linkage to a non-canonical repository", () => {
  const item = entry();
  item.source_refs[0].content_type = "HNK_KODE_TRANSLATION";
  item.source_refs[0].derived_from = {
    repository: "someone/other-bible",
    path: "source.md",
    commit: sha,
    blob_sha: sha,
    content_id: "psalm-23",
    content_version: "1.0.0",
  };
  assert.ok(validatePracticeCatalogEntry(item).some((error) => error.includes("official HNK-MAV")));
});

test("requires a verified safety review before execution", () => {
  const ctx = context();
  ctx.verifySafety = () => false;
  const result = evaluatePracticeAdmission(entry(), ctx);
  assert.equal(result.level, "PREVIEWABLE");
  assert.ok(result.blockers.some((item) => item.includes("safety/privacy review")));
});

test("rejects a biblical entry when any HNK-MAV study model lacks approval evidence", () => {
  const ctx = context();
  ctx.verifyApproval = (_source, approvalRef) => approvalRef !== "approval:td";
  const result = evaluatePracticeAdmission(entry(), ctx);
  assert.equal(result.level, "LISTED");
  assert.ok(result.blockers.some((item) => item.includes("TERAPEUTICO_DEVOCIONAL")));
});

test("rejects TD when it does not derive from the theological-spiritual foundation", () => {
  const item = entry();
  item.study_models[1].derived_from = "FOCADO_ESPIRITUALIDADE";
  const errors = validatePracticeCatalogEntry(item);
  assert.ok(errors.some((error) => error.includes("TERAPEUTICO_DEVOCIONAL must be DERIVED from TEOLOGICO_ESPIRITUAL")));
});

test("requires official FE to derive from TD, retaining TE lineage", () => {
  const item = entry();
  item.study_models[2].derived_from = "TEOLOGICO_ESPIRITUAL";
  const errors = validatePracticeCatalogEntry(item);
  assert.ok(errors.some((error) => error.includes("FOCADO_ESPIRITUALIDADE (official FE) must be DERIVED from TERAPEUTICO_DEVOCIONAL")));
});

test("requires official FE to retain explicit TE foundation lineage", () => {
  const item = entry();
  delete item.study_models[2].foundation_ref;
  const errors = validatePracticeCatalogEntry(item);
  assert.ok(errors.some((error) => error.includes("foundation_ref to TEOLOGICO_ESPIRITUAL")));
});
