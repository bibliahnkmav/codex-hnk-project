import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import { DatabaseSync } from 'node:sqlite';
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

test('JSON Pointer ADD treats __proto__ as data, not a prototype mutation', () => {
  const result = applyLucidityChangeSet({}, [{ path: '/__proto__', operation: 'ADD', after: { polluted: true } }]);
  assert.equal(Object.hasOwn(result, '__proto__'), true);
  assert.deepEqual(Object.getPrototypeOf(result), Object.prototype);
  assert.deepEqual(result.__proto__, { polluted: true });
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
  assert.equal(first.replayed, false);
  assert.equal(retry.replayed, true);
  assert.equal(retry.eventId, first.eventId);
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
  assert.equal(result.replayed, false);
  const retry = store.appendEvent(next, e2, { idempotencyKey: 'update', expectedVersion: 1, expectedDigest: e1.afterDigest });
  assert.equal(retry.replayed, true);
  assert.equal(retry.eventId, result.eventId);
  assert.throws(() => store.appendEvent(next, e2, { idempotencyKey: 'update', expectedVersion: 0, expectedDigest: 'other' }), { code: 'IDEMPOTENCY_KEY_REUSED' });
  assert.deepEqual(store.replay(r.recordId).record, next);
  assert.equal(store.listEvents(r.recordId).length, 2);
});

test('stale writes and duplicate identifiers are rejected without changing state', (t) => {
  const { store, path } = setup(t);
  const admin = new DatabaseSync(path);
  t.after(() => admin.close());
  const r = record(), e = createEvent(r);
  store.createRecord(r, e, { idempotencyKey: 'create' });
  const next = structuredClone(r); next.statement = 'stale'; next.audit.version = 2;
  const update = updateEvent(r, next);
  assert.throws(() => store.appendEvent(next, update, { idempotencyKey: 'stale', expectedVersion: 0, expectedDigest: 'wrong' }), { code: 'STALE_WRITE' });
  assert.equal(store.getRecord(r.recordId).version, 1);
  const newRecord = record();
  const duplicate = { ...createEvent(newRecord), eventId: e.eventId };
  assert.throws(() => store.createRecord(newRecord, duplicate, { idempotencyKey: 'duplicate' }), { code: 'ID_COLLISION' });
  assert.equal(admin.prepare('SELECT id FROM id_registry WHERE id=?').get(newRecord.recordId), undefined, 'failed create rolls back the earlier Record ID reservation');
  assert.equal(store.getRecord(r.recordId).version, 1);
});

test('event rows are protected against update and delete', (t) => {
  const { store, path } = setup(t);
  const admin = new DatabaseSync(path);
  t.after(() => admin.close());
  const r = record(), e = createEvent(r);
  store.createRecord(r, e, { idempotencyKey: 'create' });
  assert.throws(() => admin.prepare('UPDATE events SET body_json=? WHERE event_id=?').run('{}', e.eventId), /EVENTS_APPEND_ONLY/);
  assert.throws(() => admin.prepare('DELETE FROM events WHERE event_id=?').run(e.eventId), /EVENTS_APPEND_ONLY/);
  assert.throws(() => admin.prepare('INSERT OR REPLACE INTO events(event_id,record_id,event_sequence,body_json,after_digest) VALUES(?,?,?,?,?)')
    .run(e.eventId, r.recordId, 1, canonicalizeJcs(e), e.afterDigest), /EVENTS_APPEND_ONLY/);
});


test('JCS orders non-ASCII property names by UTF-16 code units', () => {
  const input = { '\u20ac': 'Euro', '\r': 'CR', '\ufb33': 'Hebrew', '1': 'One', '\ud83d\ude00': 'Emoji', '\u0080': 'Control', '\u00f6': 'Latin' };
  const canonical = canonicalizeJcs(input);
  const keys = ['\r', '1', '\u0080', '\u00f6', '\u20ac', '\ud83d\ude00', '\ufb33'];
  const positions = keys.map((key) => canonical.indexOf(JSON.stringify(key) + ':'));
  assert.deepEqual([...positions].sort((a, b) => a - b), positions);
});

test('a failure after Event insertion rolls back both Event and Record update', (t) => {
  const { store, path } = setup(t);
  const admin = new DatabaseSync(path);
  t.after(() => admin.close());
  const current = record(), created = createEvent(current);
  store.createRecord(current, created, { idempotencyKey: 'create-atomic' });
  admin.exec("CREATE TRIGGER force_record_update_failure BEFORE UPDATE ON records BEGIN SELECT RAISE(ABORT,'FORCED_UPDATE_FAILURE'); END;");
  const next = structuredClone(current);
  next.statement = 'must not persist';
  next.audit.version = 2;
  const event = updateEvent(current, next);
  assert.throws(() => store.appendEvent(next, event, {
    idempotencyKey: 'atomic-failure',
    expectedVersion: 1,
    expectedDigest: created.afterDigest
  }), /FORCED_UPDATE_FAILURE/);
  assert.equal(store.getRecord(current.recordId).version, 1);
  assert.equal(store.listEvents(current.recordId).length, 1);
  assert.equal(admin.prepare('SELECT id FROM id_registry WHERE id=?').get(event.eventId), undefined);
  assert.equal(admin.prepare('SELECT idempotency_key FROM idempotency WHERE idempotency_key=?').get('atomic-failure'), undefined);
});

test('SQLite write lock serializes separate connections and fails closed on lock timeout', (t) => {
  const { store, path, v } = setup(t, 30);
  const lockDb = new DatabaseSync(path, { timeout: 30 });
  t.after(() => lockDb.close());
  const second = new LuciditySqliteStore({ path, validateRecord: v.record, validateEvent: v.event, busyTimeoutMs: 30 });
  t.after(() => second.close());
  const candidate = record(), event = createEvent(candidate);
  lockDb.exec('BEGIN IMMEDIATE');
  try {
    assert.throws(() => second.createRecord(candidate, event, { idempotencyKey: 'blocked-write' }), /locked|busy/i);
  } finally {
    lockDb.exec('ROLLBACK');
  }
  assert.equal(store.getRecord(candidate.recordId), null);
  assert.equal(second.getRecord(candidate.recordId), null);
});

test('replay detects event tampering and checkpoint verification reports corruption', (t) => {
  const { store, path } = setup(t);
  const admin = new DatabaseSync(path);
  t.after(() => admin.close());
  const current = record(), event = createEvent(current);
  store.createRecord(current, event, { idempotencyKey: 'create-integrity' });
  store.createCheckpoint(current.recordId);
  assert.equal(store.verifyCheckpoints(current.recordId)[0].valid, true);
  admin.exec('DROP TRIGGER events_no_update');
  const corrupted = { ...event, afterDigest: 'sha256:' + '0'.repeat(64) };
  admin.prepare('UPDATE events SET body_json=? WHERE event_id=?').run(canonicalizeJcs(corrupted), event.eventId);
  assert.throws(() => store.replay(current.recordId), { code: 'REPLAY_AFTER_DIGEST_INVALID' });
  assert.equal(store.verifyCheckpoints(current.recordId)[0].valid, false);
});


test('replay can resume from a verified checkpoint and apply only later Events', (t) => {
  const { store } = setup(t);
  const first = record(), e1 = createEvent(first);
  store.createRecord(first, e1, { idempotencyKey: 'checkpoint-create' });
  store.createCheckpoint(first.recordId);
  const second = structuredClone(first);
  second.statement = 'second state';
  second.audit.version = 2;
  const e2 = updateEvent(first, second, 2);
  store.appendEvent(second, e2, { idempotencyKey: 'checkpoint-update', expectedVersion: 1, expectedDigest: e1.afterDigest });
  const result = store.replayFromCheckpoint(first.recordId, 1);
  assert.equal(result.checkpointUsed, true);
  assert.equal(result.checkpointSequence, 1);
  assert.deepEqual(result.record, second);
});

test('invalid checkpoint falls back to full replay without trusting the snapshot', (t) => {
  const { store, path } = setup(t);
  const admin = new DatabaseSync(path);
  t.after(() => admin.close());
  const current = record(), event = createEvent(current);
  store.createRecord(current, event, { idempotencyKey: 'fallback-create' });
  store.createCheckpoint(current.recordId);
  admin.prepare('UPDATE checkpoints SET body_json=? WHERE record_id=?')
    .run('{"tampered":true}', current.recordId);
  const result = store.replayFromCheckpoint(current.recordId, 1);
  assert.equal(result.checkpointUsed, false);
  assert.equal(result.checkpointFallback, 'CHECKPOINT_INVALID');
  assert.deepEqual(result.record, current);
});

test('SQLite backup creates a consistent restorable database copy', async (t) => {
  const { store, path, v } = setup(t);
  const current = record(), event = createEvent(current);
  store.createRecord(current, event, { idempotencyKey: 'backup-create' });
  const backupPath = join(path, '..', 'lucidity-backup.sqlite');
  const pages = await store.backupTo(backupPath);
  assert.ok(pages > 0);
  const restored = new LuciditySqliteStore({ path: backupPath, validateRecord: v.record, validateEvent: v.event });
  t.after(() => restored.close());
  assert.deepEqual(restored.replay(current.recordId).record, current);
  assert.equal(restored.listEvents(current.recordId).length, 1);
  await assert.rejects(() => store.backupTo(path), { code: 'BACKUP_DESTINATION_IS_SOURCE' });
});
