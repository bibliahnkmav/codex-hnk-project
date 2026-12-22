import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import { DatabaseSync } from 'node:sqlite';
import { createLucidityV2Validators } from './v2.mjs';
import { LuciditySqliteStore, generateLucidityId, lucidityStateDigest } from './v2-store.mjs';
import { exportLucidityPublicProjection } from './v2-publication.mjs';
import { createLucidityReadApi, verifyLucidityPublicProjection } from './v2-publication-read.mjs';

const readJson = name => JSON.parse(readFileSync(new URL('../' + name, import.meta.url), 'utf8'));
const recordSchema = readJson('lucidity-record-v2.schema.v0.3-draft.json');
const eventSchema = readJson('lucidity-event-v2.schema.v0.3-draft.json');
const manifestSchema = readJson('lucidity-publication-manifest-v0.1.schema.json');
const projectionSchema = readJson('lucidity-public-projection-v0.1.schema.json');

function validators() {
  const ajv = new Ajv2020({ allErrors: true, strict: false }); addFormats(ajv);
  const v2 = createLucidityV2Validators({ ajv, recordSchema, eventSchema });
  const schemaAjv = new Ajv2020({ allErrors: true, strict: false }); addFormats(schemaAjv);
  return {
    ...v2,
    manifest: schemaAjv.compile(manifestSchema),
    projection: schemaAjv.compile(projectionSchema)
  };
}
function makeRecord(statement = 'A public documentary statement') {
  return {
    schemaVersion: 'HNK-LUCIDITY-RECORD-V2',
    recordId: generateLucidityId('publication-test', 'record'),
    kind: 'DATA',
    statement,
    epistemic: {
      epistemicStatus: 'OBSERVED',
      belief: 'Recorded as observed',
      doubt: 'Independent verification pending',
      proofScope: 'DOCUMENTARY'
    },
    provenance: {
      origin: 'test source',
      author: 'test author',
      enteredBy: 'test runner',
      recordedAt: '2026-12-22T00:00:00.000Z'
    },
    references: { sources: [], practices: [], evidence: [], interpretations: [], contestations: [], reviews: [], canon: [] },
    reviewStatus: 'NOT_SUBMITTED',
    authorityStatus: 'NONE',
    lifecycleStatus: 'ACTIVE',
    audit: { createdAt: '2026-12-22T00:00:00.000Z', version: 1, createdFrom: 'NATIVE_V2' }
  };
}
function makeEvent(record) {
  return {
    schemaVersion: 'HNK-LUCIDITY-EVENT-V2',
    eventId: generateLucidityId('publication-test', 'event'),
    eventType: 'RECORD_CREATED',
    recordId: record.recordId,
    actor: { actorId: 'test-runner', actorType: 'SYSTEM' },
    occurredAt: '2026-12-22T00:00:00.000Z',
    reason: 'Create publication fixture',
    beforeVersion: null,
    afterVersion: 1,
    changeSet: Object.entries(record).map(([key, value]) => ({ path: '/' + key, operation: 'ADD', after: value })),
    eventSequence: 1,
    beforeDigest: null,
    afterDigest: lucidityStateDigest(record)
  };
}
function manifestFor(record, allowedFields = ['kind', 'statement', 'epistemic.epistemicStatus', 'reviewStatus']) {
  return {
    manifestId: 'HNK-PUBLICATION-TEST-001',
    version: '0.1',
    issuedAt: '2026-12-22T00:00:00.000Z',
    entries: [{
      recordId: record.recordId,
      recordDigest: lucidityStateDigest(record),
      allowedFields,
      decision: {
        decisionRef: 'HNK-PUB-DEC-TEST-001',
        approvedBy: 'human-test-approver',
        approvedAt: '2026-12-22T00:00:00.000Z',
        scope: 'Public documentary summary',
        rationale: 'Explicit test authorization for the selected fields.'
      }
    }],
    revocations: []
  };
}
async function backupFixture(t, { statement } = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'hnk-publication-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const backupPath = join(dir, 'closed-backup.sqlite');
  const v = validators();
  const record = makeRecord(statement);
  const event = makeEvent(record);
  const store = new LuciditySqliteStore({
    path: join(dir, 'operational.sqlite'),
    validateRecord: v.validateRecord,
    validateEvent: v.validateEvent
  });
  store.createRecord(record, event, { idempotencyKey: 'publication-test-create' });
  await store.backupTo(backupPath);
  store.close();
  return { dir, backupPath, record, event, manifest: manifestFor(record), v };
}
function exportFixture(fixture, manifest = fixture.manifest, sourceCommit = 'a'.repeat(40)) {
  return exportLucidityPublicProjection({
    backupPath: fixture.backupPath,
    manifest,
    sourceCommit,
    validateManifest: fixture.v.manifest,
    validateRecord: fixture.v.validateRecord,
    validateEvent: fixture.v.validateEvent,
    validateProjection: fixture.v.projection
  });
}

test('export publishes only exact manifest IDs and fields, validates replay and stays deterministic', async t => {
  const fixture = await backupFixture(t);
  const before = readFileSync(fixture.backupPath);
  const first = exportFixture(fixture);
  const second = exportFixture(fixture);
  assert.deepEqual(first, second);
  assert.equal(first.records.length, 1);
  assert.deepEqual(Object.keys(first.records[0].fields).sort(), ['epistemic.epistemicStatus', 'kind', 'reviewStatus', 'statement']);
  assert.equal(first.records[0].fields.statement, 'A public documentary statement');
  assert.equal(Object.hasOwn(first.records[0].fields, 'provenance'), false);
  assert.equal(Object.hasOwn(first.records[0].fields, 'references'), false);
  assert.equal((await verifyLucidityPublicProjection(first, fixture.v.projection)).valid, true);
  assert.deepEqual(readFileSync(fixture.backupPath), before);
});

test('empty manifest exports no records and does not infer publication from authority', async t => {
  const fixture = await backupFixture(t);
  const empty = { ...fixture.manifest, entries: [] };
  const output = exportFixture(fixture, empty);
  assert.deepEqual(output.records, []);
  const api = await createLucidityReadApi({ projection: output, validateProjection: fixture.v.projection });
  assert.equal(api.getPublishedRecord(fixture.record.recordId), null);
  assert.equal(api.listPublishedRecords().total, 0);
});

test('manifest schema rejects missing human publication decision', async t => {
  const fixture = await backupFixture(t);
  const bad = structuredClone(fixture.manifest);
  delete bad.entries[0].decision.rationale;
  assert.equal(fixture.v.manifest(bad), false);
  assert.throws(() => exportFixture(fixture, bad), { code: 'SCHEMA_VALIDATION_FAILED' });
});

test('export fails closed for duplicate IDs, duplicate fields and unknown fields', async t => {
  const fixture = await backupFixture(t);
  const duplicate = structuredClone(fixture.manifest);
  duplicate.entries.push(structuredClone(duplicate.entries[0]));
  assert.throws(() => exportFixture(fixture, duplicate), { code: 'MANIFEST_DUPLICATE_RECORD' });
  const duplicateField = structuredClone(fixture.manifest);
  duplicateField.entries[0].allowedFields.push('kind');
  assert.throws(() => exportFixture(fixture, duplicateField), { code: 'SCHEMA_VALIDATION_FAILED' });
  const unknown = structuredClone(fixture.manifest);
  unknown.entries[0].allowedFields = ['provenance.author'];
  assert.throws(() => exportFixture(fixture, unknown), { code: 'SCHEMA_VALIDATION_FAILED' });
});

test('revocation conflicts with active publication and preserves a recorded reason', async t => {
  const fixture = await backupFixture(t);
  const revoked = structuredClone(fixture.manifest);
  revoked.revocations.push({
    recordId: fixture.record.recordId,
    revokedAt: '2026-12-22T01:00:00.000Z',
    revokedBy: 'human-revoker',
    decisionRef: 'HNK-PUB-REVOCATION-001',
    reason: 'Publication permission withdrawn.'
  });
  assert.throws(() => exportFixture(fixture, revoked), { code: 'PUBLICATION_REVOKED' });
  const withdrawn = { ...revoked, entries: [] };
  const output = exportFixture(fixture, withdrawn);
  assert.deepEqual(output.records, []);
  assert.equal(output.manifest.digest.startsWith('sha256:'), true);
});

test('manifest digest mismatch, absent Record and unverifiable source commit fail closed', async t => {
  const fixture = await backupFixture(t);
  const badDigest = structuredClone(fixture.manifest);
  badDigest.entries[0].recordDigest = 'sha256:' + '0'.repeat(64);
  assert.throws(() => exportFixture(fixture, badDigest), { code: 'RECORD_DIGEST_MISMATCH' });
  const missing = structuredClone(fixture.manifest);
  missing.entries[0].recordId = 'hnk:missing:record:not-present';
  assert.throws(() => exportFixture(fixture, missing), { code: 'PUBLISHED_RECORD_NOT_FOUND' });
  assert.throws(() => exportFixture(fixture, fixture.manifest, 'unknown'), { code: 'SOURCE_COMMIT_REQUIRED' });
});

test('export rejects a Record whose Event history no longer reproduces the stored state', async t => {
  const fixture = await backupFixture(t);
  const db = new DatabaseSync(fixture.backupPath);
  db.exec('DROP TRIGGER events_no_update');
  const corrupt = { ...fixture.event, afterDigest: 'sha256:' + '0'.repeat(64) };
  db.prepare('UPDATE events SET body_json = ? WHERE event_id = ?').run(JSON.stringify(corrupt), fixture.event.eventId);
  db.close();
  assert.throws(() => exportFixture(fixture), { code: 'STORE_HISTORY_DIGEST_INVALID' });
});

test('read API is read-only, sorted, filterable, paginated and returns defensive copies', async t => {
  const fixture = await backupFixture(t);
  const output = exportFixture(fixture);
  const api = await createLucidityReadApi({ projection: output, validateProjection: fixture.v.projection });
  assert.equal(api.getPublishedRecord(fixture.record.recordId).recordId, fixture.record.recordId);
  assert.equal(api.listPublishedRecords({ filters: { kind: 'DATA' } }).total, 1);
  assert.equal(api.listPublishedRecords({ filters: { authorityStatus: 'HNK_APPROVED' } }).total, 0);
  assert.equal(api.listPublishedRecords({ limit: 1, offset: 0 }).items.length, 1);
  assert.throws(() => api.listPublishedRecords({ filters: { provenance: 'private' } }), { code: 'READ_FILTER_NOT_ALLOWED' });
  assert.throws(() => api.listPublishedRecords({ limit: 101 }), { code: 'READ_PAGINATION_INVALID' });
  const returned = api.getPublishedRecord(fixture.record.recordId);
  returned.fields.statement = 'mutated by caller';
  assert.equal(api.getPublishedRecord(fixture.record.recordId).fields.statement, 'A public documentary statement');
  assert.equal(Object.keys(api).includes('writeRecord'), false);
  assert.equal((await api.verify()).valid, true);
  assert.equal(api.getPublicationMetadata().recordCount, 1);
});

test('projection schema and digest reject tampering', async t => {
  const fixture = await backupFixture(t);
  const output = exportFixture(fixture);
  const tampered = structuredClone(output);
  tampered.records[0].fields.statement = 'tampered';
  await assert.rejects(() => verifyLucidityPublicProjection(tampered, fixture.v.projection), { code: 'PROJECTION_DIGEST_MISMATCH' });
  const invalid = structuredClone(output);
  invalid.records[0].fields['provenance.author'] = 'private';
  await assert.rejects(() => verifyLucidityPublicProjection(invalid, fixture.v.projection), { code: 'SCHEMA_VALIDATION_FAILED' });
});

test('publication schema is a separate contract and does not mutate Record/Event schemas', () => {
  assert.equal(manifestSchema.$id, 'https://hnk.local/schemas/lucidity-publication-manifest-v0.1.json');
  assert.equal(projectionSchema.$id, 'https://hnk.local/schemas/lucidity-public-projection-v0.1.json');
  assert.equal(recordSchema.$id, 'https://hnk.local/schemas/lucidity-record-v2.schema.v0.3-draft.json');
  assert.equal(eventSchema.$id, 'https://hnk.local/schemas/lucidity-event-v2.schema.v0.3-draft.json');
  assert.equal(projectionSchema.$id === recordSchema.$id, false);
});
