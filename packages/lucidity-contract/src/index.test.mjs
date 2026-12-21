import test from 'node:test';
import assert from 'node:assert/strict';
import { assertLucidityRecord, createLucidityRecord } from './index.mjs';

const valid = () => ({
  id: 'record-1', kind: 'HYPOTHESIS', statement: 'A hypothesis awaiting examination.',
  status: 'UNRESOLVED',
  provenance: { origin: 'test-fixture', author: 'HNK', enteredBy: 'TW', recordedAt: '2026-12-21T12:00:00Z', sourceRefs: [] },
  epistemic: { belief: 'May merit consideration.', doubt: 'No conclusion is established.', proofScope: 'NONE', evidenceRefs: [], alternativeHypotheses: [] },
  audit: { createdAt: '2026-12-21T12:00:00Z', version: 1 }
});

test('accepts a valid unresolved documentary V1 record', () => {
  const record = createLucidityRecord(valid());
  assert.equal(assertLucidityRecord(record), true);
});

test('rejects missing provenance and unknown fields', () => {
  const missing = valid(); delete missing.provenance.recordedAt;
  assert.throws(() => assertLucidityRecord(missing), /missing provenance.recordedAt/);
  const extra = valid(); extra.subjectId = 'legacy-field';
  assert.throws(() => assertLucidityRecord(extra), /unknown record property/);
});

test('does not permit approval without explicit TW authority', () => {
  const record = valid(); record.status = 'HNK_APPROVED'; record.authority = { approvedBy: 'SYSTEM' };
  assert.throws(() => assertLucidityRecord(record), /approvedBy=TW/);
});

test('requires predecessor for superseded records and preserves canon constraints', () => {
  const superseded = valid(); superseded.status = 'SUPERSEDED';
  assert.throws(() => assertLucidityRecord(superseded), /audit.supersedes/);
  const canon = valid(); canon.kind = 'CANON';
  assert.throws(() => assertLucidityRecord(canon), /CANON requires/);
});

test('accepts canonical approval only with explicit authority', () => {
  const record = valid(); record.kind = 'CANON'; record.status = 'HNK_APPROVED'; record.authority = { approvedBy: 'TW' };
  assert.equal(assertLucidityRecord(record), true);
});
