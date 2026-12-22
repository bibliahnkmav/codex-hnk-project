export const LUCIDITY_SCHEMA_VERSION = 'HNK-LUCIDITY-V1';

export const LUCIDITY_KINDS = Object.freeze(['DATA','SOURCE','TESTIMONY','HYPOTHESIS','EXPERIMENT','EVIDENCE','CONTRADICTION','CANON_CANDIDATE','CANON','REJECTED','UNRESOLVED']);
export const LUCIDITY_STATUSES = Object.freeze(['OBSERVED','REPORTED','CANDIDATE','UNDER_TEST','SUPPORTED','CONTESTED','HNK_APPROVED','SUPERSEDED','REJECTED','UNRESOLVED']);
export const PROOF_SCOPES = Object.freeze(['NONE','PERSONAL','OPERATIONAL','DOCUMENTARY','EXPERIMENTAL','REPLICATED','HISTORICAL','SCIENTIFIC','SPIRITUAL_TESTIMONY']);

const object = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const nonempty = (v) => typeof v === 'string' && v.trim().length > 0;
const uniqueStrings = (v) => Array.isArray(v) && v.every(x => typeof x === 'string') && new Set(v).size === v.length;
const dateTime = (v) => typeof v === 'string' && /^\d{4}-\d\d-\d\dT/.test(v) && !Number.isNaN(Date.parse(v));
function onlyKeys(value, allowed, label) {
  if (!object(value)) throw new Error(`${label} must be an object`);
  for (const key of Object.keys(value)) if (!allowed.includes(key)) throw new Error(`unknown ${label} property: ${key}`);
}
function required(value, keys, label) {
  for (const key of keys) if (!(key in value)) throw new Error(`missing ${label}.${key}`);
}

/** Validate the normative JSON Schema V1 contract without inferring epistemic status. */
export function assertLucidityRecord(record) {
  onlyKeys(record, ['id','kind','statement','status','provenance','epistemic','authority','challenge','audit','review','canonDecision'], 'record');
  required(record, ['id','kind','statement','status','provenance','epistemic','audit'], 'record');
  if (!nonempty(record.id) || !nonempty(record.statement)) throw new Error('id and statement must be non-empty strings');
  if (!LUCIDITY_KINDS.includes(record.kind)) throw new Error('invalid kind');
  if (!LUCIDITY_STATUSES.includes(record.status)) throw new Error('invalid status');

  const p = record.provenance;
  onlyKeys(p, ['origin','author','enteredBy','recordedAt','sourceRefs'], 'provenance');
  required(p, ['origin','author','enteredBy','recordedAt'], 'provenance');
  for (const k of ['origin','author','enteredBy']) if (!nonempty(p[k])) throw new Error(`invalid provenance.${k}`);
  if (!dateTime(p.recordedAt)) throw new Error('invalid provenance.recordedAt');
  if (p.sourceRefs !== undefined && !uniqueStrings(p.sourceRefs)) throw new Error('invalid provenance.sourceRefs');

  const e = record.epistemic;
  onlyKeys(e, ['belief','doubt','proofScope','evidenceRefs','alternativeHypotheses','wouldChangeConclusion'], 'epistemic');
  required(e, ['belief','doubt','proofScope'], 'epistemic');
  if (!nonempty(e.belief) || !nonempty(e.doubt)) throw new Error('epistemic.belief and epistemic.doubt must be non-empty');
  if (!PROOF_SCOPES.includes(e.proofScope)) throw new Error('invalid proofScope');
  for (const k of ['evidenceRefs','alternativeHypotheses']) if (e[k] !== undefined && !uniqueStrings(e[k])) throw new Error(`invalid epistemic.${k}`);
  if (e.wouldChangeConclusion !== undefined && typeof e.wouldChangeConclusion !== 'string') throw new Error('invalid epistemic.wouldChangeConclusion');

  if (record.authority !== undefined) {
    onlyKeys(record.authority, ['scope','approvedBy','canonVersion'], 'authority');
    if (record.authority.scope !== undefined && typeof record.authority.scope !== 'string') throw new Error('invalid authority.scope');
    for (const k of ['approvedBy','canonVersion']) if (record.authority[k] !== undefined && record.authority[k] !== null && typeof record.authority[k] !== 'string') throw new Error(`invalid authority.${k}`);
  }
  if (record.challenge !== undefined) {
    onlyKeys(record.challenge, ['isContested','challengeRefs'], 'challenge');
    if (record.challenge.isContested !== undefined && typeof record.challenge.isContested !== 'boolean') throw new Error('invalid challenge.isContested');
    if (record.challenge.challengeRefs !== undefined && !uniqueStrings(record.challenge.challengeRefs)) throw new Error('invalid challenge.challengeRefs');
  }

  const a = record.audit;
  onlyKeys(a, ['createdAt','updatedAt','version','supersedes'], 'audit');
  required(a, ['createdAt','version'], 'audit');
  if (!dateTime(a.createdAt)) throw new Error('invalid audit.createdAt');
  if (a.updatedAt !== undefined && a.updatedAt !== null && !dateTime(a.updatedAt)) throw new Error('invalid audit.updatedAt');
  if (!Number.isInteger(a.version) || a.version < 1) throw new Error('invalid audit.version');
  if (a.supersedes !== undefined && a.supersedes !== null && typeof a.supersedes !== 'string') throw new Error('invalid audit.supersedes');

  if (record.status === 'HNK_APPROVED' && !record.canonDecision) throw new Error('HNK_APPROVED requires explicit canonDecision');

  if (record.review !== undefined) {
    const r = record.review;
    onlyKeys(r, ['gateRef','reviewer','reviewedAt','outcome','explicitHumanSignal','rationale','unresolvedQuestions'], 'review');
    required(r, ['gateRef','reviewer','reviewedAt','outcome','explicitHumanSignal','rationale'], 'review');
    for (const k of ['gateRef','reviewer','explicitHumanSignal','rationale']) if (!nonempty(r[k])) throw new Error(`invalid review.${k}`);
    if (!dateTime(r.reviewedAt)) throw new Error('invalid review.reviewedAt');
    if (!['ACCEPT_AS_DESCRIPTIVE_SUMMARY','KEEP_AS_HYPOTHESIS','REQUEST_MORE_EVIDENCE','REJECT_AS_UNSUPPORTED_AT_SCOPE'].includes(r.outcome)) throw new Error('invalid review.outcome');
    if (r.unresolvedQuestions !== undefined && (!Array.isArray(r.unresolvedQuestions) || !r.unresolvedQuestions.every(nonempty))) throw new Error('invalid review.unresolvedQuestions');
  }
  if (record.canonDecision !== undefined) {
    const d = record.canonDecision;
    onlyKeys(d, ['decisionRef','canonRef','decidedBy','decidedAt','outcome'], 'canonDecision');
    required(d, ['decisionRef','canonRef','decidedBy','decidedAt','outcome'], 'canonDecision');
    for (const k of ['decisionRef','canonRef']) if (!nonempty(d[k])) throw new Error(`invalid canonDecision.${k}`);
    if (d.decidedBy !== 'TW') throw new Error('canonDecision.decidedBy must be TW');
    if (!dateTime(d.decidedAt)) throw new Error('invalid canonDecision.decidedAt');
    if (d.outcome !== 'APPROVED') throw new Error('invalid canonDecision.outcome');
  }

  if (record.status === 'HNK_APPROVED' && record.authority?.approvedBy !== 'TW') throw new Error('HNK_APPROVED requires authority.approvedBy=TW');
  if (record.status === 'SUPERSEDED' && !nonempty(a.supersedes)) throw new Error('SUPERSEDED requires audit.supersedes');
  if (record.kind === 'CANON' && !['HNK_APPROVED','SUPERSEDED'].includes(record.status)) throw new Error('CANON requires HNK_APPROVED or SUPERSEDED');
  return true;
}

export function createLucidityRecord(input) {
  const record = structuredClone(input);
  assertLucidityRecord(record);
  return Object.freeze(record);
}


// Lucidity V2 is additive; the V1 API above remains unchanged.
export * from './v2.mjs';
