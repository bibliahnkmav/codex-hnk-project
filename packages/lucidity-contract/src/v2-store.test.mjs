import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import { LuciditySqliteStore, applyLucidityChangeSet, canonicalizeJcs, generateLucidityId, lucidityStateDigest } from './v2-store.mjs';

const readSchema = (name) => JSON.parse(readFileSync(new URL('../' + name, import.meta.url), 'utf8'));
const recordSchema = readSchema('lucidity-record-v2.schema.v0.3-draft.json');
const eventSchema = readSchema('lucidity-event-v2.schema.v0.3-draft.json');
function validators() {
  const ajv = new Ajv2020({ allErrors: true, strict: false });
  addFormats(ajv);
  ajv.addSchema(recordSchema);
  return { record: ajv.getSchema(recordSchema.$id), event: ajv.compile(eventSchema) };
}
function record() {
  return {
    schemaVersion: 'HNK-LUCIDITY-RECORD-V2',
    recordId: generateLucidityId('test', 'record'),
    kind: 'DATA',
    statement: 'Initial statement',
    epistemic: { epistemicStatus: 'OBSERVED', belief: 'Reported as observed', doubt: 'Independent verification pending', proofScope: 'DOCUMENTARY' },
    provenance: { origin: 'test fixture', author: 'test', enteredBy: 'test', recordedAt: '2026-12-22T00:00:00.000Z' },
    references: { sources: [], practices: [], evidence: [], interpretations: [], contestations: [], reviews: [], canon: [] },
    reviewStatus: 'NOT_SUBMITTED',
    authorityStatus: 'NONE',
    lifecycleStatus: 'ACTIVE',
    audit: { createdAt: '2026-12-22T00:00:00.000Z', version: 1, createdFrom: 'NATIVE_V2' }
  };
}
function createEvent(r) {
  const changeSet = Object.entries(r).map(([key, value]) => ({ path: '/' + key, operation: 'ADD', after: value }));
  return {
    schemaVersion: 'HNK-LUCIDITY-EVENT-V2',
    eventId: generateLucidityId('test', 'event'),
    eventType: 'RECORD_CREATED',
    recordId: r.recordId,
    actor: { actorId: 'test-runner', actorType: 'SYSTEM' },
    occurredAt: '2026-12-22T00:00:00.000Z',
    reason: 'Create fixture Record',
    beforeVersion: null,
    afterVersion: 1,
    changeSet,
    eventSequence: 1,
    beforeDigest: null,
    afterDigest: lucidityStateDigest(r)
  };
}
function updateEvent(current, next, sequence = 2) {
  const changes = [
    { path: '/statement', operation: 'REPLACE', before: current.statement, after: next.statement },
    { path: '/audit/version', operation: 'REPLACE', before: current.audit.version, after: next.audit.version }
  ];
  return {
    schemaVersion: 'HNK-LUCIDITY-EVENT-V2',
    eventId: generateLucidityId('test', 'event'),
    eventType: 'RECORD_UPDATED',
    recordId: current.recordId,
    actor: { actorId: 'test-runner', actorType: 'SYSTEM' },
    occurredAt: '2026-12-22T00:01:00.000Z',
    reason: 'Update statement',
    beforeVersion: current.audit.version,
    afterVersion: next.audit.version,
    changeSet: changes,
    eventSequence: sequence,
    beforeDigest: lucidityStateDigest(current),
    afterDigest: lucidityStateDigest(next)
  };
}
function setup(t, timeout = 100) {
  const dir = mkdtempSync(join(tmpdir(), 'hnk-lucidity-'));
  const path = join(dir, 'store.sqlite');
  const v = validators();
  const store = new LuciditySqliteStore({ path, validateRecord: v.record, validateEvent: v.event, busyTimeoutMs: timeout });
  t.after(() => { store.close(); rmSync(dir, { recursive: true, force: true }); });
  return { store, path, v };
}

test('JCS follows deterministic UTF-16 key order and ECMAScript number serialization', () => {
  assert.equal(canonicalizeJcs({ z: 1e-27, a: 333333333.33333329, euro: '€' }), '{"a":333333333.3333333,"euro":"€","z":1e-27}');
  assert.throws(() => canonicalizeJcs({ bad: '\ud800' }), { code: 'JCS_INVALID_UNICODE' });
  assert.throws(() => canonicalizeJcs({ bad: Number.POSITIVE_INFINITY }), { code: 'JCS_INVALID_NUMBER' });
});

test('JSON Pointer changeSet applies deterministically and rejects duplicate paths', () => {
  assert.deepEqual(applyLucidityChangeSet({ a: 1 }, [{ path: '/a', operation: 'REPLACE', before: 1, after: 2 }]), { a: 2 });
  assert.throws(() => applyLucidityChangeSet({ a: 1 }, [
    { path: '/a', operation: 'REPLACE', before: 1, after: 2 },
    { path: '/a', operation: 'REPLACE', before: 2, after: 3 }
  ]), { code: 'CHANGE_PATH_DUPLICATE' });
});

test('createRecord atomically registers identity, state and first append-only event; replay and checkpoint verify', (t) => {
  const { store } = setup(t);
  const r = record(), e = createEvent(r);
  const result = store.createRecord(r, e, { idempotencyKey: 'create-001' });
  assert.equal(result.version, 1);
  assert.equal(store.getRecord(r.recordId).stateDigest, e.afterDigest);
  assert.deepEqual(store.replay(r.recordId).record, r);
  const checkpoint = store.createCheckpoint(r.recordId);
  assert.equal(checkpoint.eventSequence, 1);
  assert.deepEqual(store.verifyCheckpoints(r.recordId), [{ eventSequence: 1, valid: true, stateDigest: e.afterDigest }]);
});

test('idempotent retries return original result and reject key reuse with changed payload', (t) => {
  const { store } = setup(t);
  const r = record(), e = createEvent(r);
  const first = store.createRecord(r, e, { idempotencyKey: 'same-key' });
  const retry = store.createRecord(r, e, { idempotencyKey: 'same-key' });
  assert.deepEqual(retry, first);
  const changed = { ...r, statement: 'different' };
  assert.throws(() => store.createRecord(changed, e, { idempotencyKey: 'same-key' }), { code: 'IDEMPOTENCY_KEY_REUSED' });
});

test('appendEvent checks versions, digest chain and changeSet; replay reproduces current state', (t) => {
  const { store } = setup(t);
  const r = record(), e1 = createEvent(r);
  store.createRecord(r, e1, { idempotencyKey: 'create' });
  const next = structuredClone(r);
  next.statement = 'Updated statement';
  next.audit.version = 2;
  const e2 = updateEvent(r, next);
  const result = store.appendEvent(next, e2, { idempotencyKey: 'update', expectedVersion: 1, expectedDigest: e1.afterDigest });
  assert.equal(result.eventSequence, 2);
  assert.deepEqual(store.replay(r.recordId).record, next);
  assert.equal(store.listEvents(r.recordId).length, 2);
});

test('stale writes and duplicate identifiers are rejected without changing state', (t) => {
  const { store } = setup(t);
  const r = record(), e = createEvent(r);
  store.createRecord(r, e, { idempotencyKey: 'create' });
  const next = structuredClone(r); next.statement = 'stale'; next.audit.version = 2;
  const update = updateEvent(r, next);
  assert.throws(() => store.appendEvent(next, update, { idempotencyKey: 'stale', expectedVersion: 0, expectedDigest: 'wrong' }), { code: 'STALE_WRITE' });
  assert.equal(store.getRecord(r.recordId).version, 1);
  const newRecord = record();
  const duplicate = { ...createEvent(newRecord), eventId: e.eventId };
  assert.throws(() => store.createRecord(newRecord, duplicate, { idempotencyKey: 'duplicate' }), { code: 'ID_COLLISION' });
  assert.equal(store.db.prepare('SELECT id FROM id_registry WHERE id=?').get(newRecord.recordId), undefined, 'failed create rolls back the earlier Record ID reservation');
  assert.equal(store.getRecord(r.recordId).version, 1);
});

test('event rows are protected against update and delete', (t) => {
  const { store } = setup(t);
  const r = record(), e = createEvent(r);
  store.createRecord(r, e, { idempotencyKey: 'create' });
  assert.throws(() => store.db.prepare('UPDATE events SET body_json=? WHERE event_id=?').run('{}', e.eventId), /EVENTS_APPEND_ONLY/);
  assert.throws(() => store.db.prepare('DELETE FROM events WHERE event_id=?').run(e.eventId), /EVENTS_APPEND_ONLY/);
});
