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

test('preserves human review separately from epistemic status', () => {
  const record = valid();
  record.review = {
    gateRef: 'gate-digest-001', reviewer: 'TW-DVF', reviewedAt: '2026-12-21T13:00:00Z',
    outcome: 'ACCEPT_AS_DESCRIPTIVE_SUMMARY', explicitHumanSignal: 'APPROVED FOR DESCRIPTIVE USE',
    rationale: 'The statement remains limited to the linked evidence.', unresolvedQuestions: ['More registries may be useful.']
  };
  assert.equal(assertLucidityRecord(record), true);
  assert.equal(record.status, 'UNRESOLVED');
  const invalid = structuredClone(record); invalid.review.outcome = 'HNK_APPROVED';
  assert.throws(() => assertLucidityRecord(invalid), /review.outcome/);
});

test('requires an explicit TW canon decision for HNK_APPROVED', () => {
  const record = valid(); record.status = 'HNK_APPROVED'; record.authority = { approvedBy: 'TW' };
  assert.throws(() => assertLucidityRecord(record), /explicit canonDecision/);
  record.canonDecision = {
    decisionRef: 'decision-001', canonRef: 'canon-v1', decidedBy: 'TW',
    decidedAt: '2026-12-21T14:00:00Z', outcome: 'APPROVED'
  };
  assert.equal(assertLucidityRecord(record), true);
  const forged = structuredClone(record); forged.canonDecision.decidedBy = 'SYSTEM';
  assert.throws(() => assertLucidityRecord(forged), /decidedBy must be TW/);
});
