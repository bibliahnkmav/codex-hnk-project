export type LucidityV2Kind =
  | 'DATA' | 'SOURCE' | 'TESTIMONY' | 'HYPOTHESIS' | 'EXPERIMENT'
  | 'EVIDENCE' | 'CONTRADICTION' | 'CANON_CANDIDATE' | 'CANON'
  | 'REJECTED' | 'UNRESOLVED';

export type LucidityV2EpistemicStatus =
  | 'NOT_ASSESSED' | 'OBSERVED' | 'REPORTED' | 'CANDIDATE'
  | 'UNDER_TEST' | 'SUPPORTED' | 'CONTESTED' | 'UNRESOLVED';

export type LucidityV2ProofScope =
  | 'NONE' | 'PERSONAL' | 'OPERATIONAL' | 'DOCUMENTARY'
  | 'EXPERIMENTAL' | 'REPLICATED' | 'HISTORICAL' | 'SCIENTIFIC'
  | 'SPIRITUAL_TESTIMONY';

export type LucidityV2AxisValue = 'PRESENT' | 'ABSENT' | 'UNASSESSED';
export type LucidityV2ReferenceType =
  | 'SOURCE' | 'PRACTICE' | 'EVIDENCE' | 'INTERPRETATION'
  | 'CONTESTATION' | 'REVIEW' | 'CANON' | 'CLAIM_DOSSIER' | 'OTHER';

export interface LucidityV2Reference {
  refType: LucidityV2ReferenceType;
  refId: string;
  version?: string;
  digest?: string;
}

export interface LucidityV2Axis {
  value: LucidityV2AxisValue;
  basis: string;
}

export interface LucidityV2Subject {
  subjectId: string;
  subjectType: string;
}

export interface LucidityV2Provenance {
  origin: string;
  author: string;
  enteredBy: string;
  recordedAt: string;
  sourceRefs?: LucidityV2Reference[];
  migration?: {
    sourceFamily: 'DOCUMENTAL_V1' | 'OPERATIONAL_LEGACY_V1';
    sourceSchemaVersion: string;
    sourceDigest: string;
    ruleSetVersion: string;
    digestAlgorithm: 'SHA-256';
    canonicalization: 'RFC8785';
    sourceByteDigest?: string;
    sourceCommit?: string;
    migrationOutcome: 'MIGRATED' | 'MIGRATED_WITH_LOSS' | 'QUARANTINED' | 'NOT_MIGRATABLE';
  };
}

export interface LucidityV2Epistemic {
  epistemicStatus: LucidityV2EpistemicStatus;
  belief: string;
  doubt: string;
  proofScope: LucidityV2ProofScope;
  axes?: Partial<Record<'BELIEVE' | 'DOUBT' | 'PROVE', LucidityV2Axis>>;
  evidenceRefs?: LucidityV2Reference[];
  alternativeHypotheses?: string[];
  wouldChangeConclusion?: string;
}

export interface LucidityV2Review {
  gateRef: string;
  reviewer: string;
  reviewedAt: string;
  outcome:
    | 'ACCEPT_AS_DESCRIPTIVE_SUMMARY'
    | 'KEEP_AS_HYPOTHESIS'
    | 'REQUEST_MORE_EVIDENCE'
    | 'REJECT_AS_UNSUPPORTED_AT_SCOPE'
    | 'REJECTED_AT_SCOPE';
  explicitHumanSignal: string;
  rationale: string;
  unresolvedQuestions?: string[];
}

export type LucidityV2AuthorityDecision =
  | { decisionRef: string; decidedBy: 'TW'; decidedAt: string; outcome: 'APPROVED'; scope: string; canonRef: string; canonVersion?: string; supersedesDecisionRef?: string; supersededBy?: string }
  | { decisionRef: string; decidedBy: 'TW'; decidedAt: string; outcome: 'REJECTED'; scope: string; canonRef?: string; canonVersion?: string; supersedesDecisionRef?: string; supersededBy?: string }
  | { decisionRef: string; decidedBy: 'TW'; decidedAt: string; outcome: 'SUPERSEDED'; scope: string; supersededBy: string; canonRef?: string; canonVersion?: string; supersedesDecisionRef?: string }
  | { decisionRef: string; decidedBy: 'TW'; decidedAt: string; outcome: 'REVOKED'; scope: string; supersedesDecisionRef: string; canonRef?: string; canonVersion?: string; supersededBy?: string };

export interface LucidityV2Audit {
  createdAt: string;
  updatedAt?: string | null;
  version: number;
  supersedes?: string;
  createdFrom?: 'NATIVE_V2' | 'MIGRATION_V1' | 'ADAPTER';
}

export interface LucidityV2RecordBase {
  schemaVersion: 'HNK-LUCIDITY-RECORD-V2';
  recordId: string;
  subject?: LucidityV2Subject;
  kind: LucidityV2Kind;
  statement: string;
  epistemic: LucidityV2Epistemic;
  provenance: LucidityV2Provenance;
  references: {
    sources: LucidityV2Reference[];
    practices: LucidityV2Reference[];
    evidence: LucidityV2Reference[];
    interpretations: LucidityV2Reference[];
    contestations: LucidityV2Reference[];
    reviews: LucidityV2Reference[];
    canon: LucidityV2Reference[];
  };
  lifecycleStatus: 'ACTIVE' | 'ARCHIVED' | 'WITHDRAWN';
  audit: LucidityV2Audit;
}

type LucidityV2AuthorityState =
  | { authorityStatus: 'NONE' | 'CANDIDATE'; authorityDecision?: LucidityV2AuthorityDecision }
  | { authorityStatus: 'HNK_APPROVED'; authorityDecision: Extract<LucidityV2AuthorityDecision, { outcome: 'APPROVED' }> }
  | { authorityStatus: 'HNK_REJECTED'; authorityDecision: Extract<LucidityV2AuthorityDecision, { outcome: 'REJECTED' }> }
  | { authorityStatus: 'SUPERSEDED'; authorityDecision: Extract<LucidityV2AuthorityDecision, { outcome: 'SUPERSEDED' }>; audit: LucidityV2Audit & { supersedes: string } }
  | { authorityStatus: 'REVOKED'; authorityDecision: Extract<LucidityV2AuthorityDecision, { outcome: 'REVOKED' }> };

type LucidityV2ReviewState =
  | { reviewStatus: 'NOT_SUBMITTED' | 'PENDING' | 'NEEDS_MORE_EVIDENCE'; review?: never }
  | { reviewStatus: 'REVIEWED'; review: LucidityV2Review }
  | { reviewStatus: 'REJECTED_AT_SCOPE'; review: LucidityV2Review & { outcome: 'REJECTED_AT_SCOPE' } };

export type LucidityV2Record = LucidityV2RecordBase & LucidityV2AuthorityState & LucidityV2ReviewState;

export type LucidityV2Change =
  | { path: string; operation: 'ADD'; after: unknown; before?: never }
  | { path: string; operation: 'REPLACE'; before: unknown; after: unknown }
  | { path: string; operation: 'REMOVE'; before: unknown; after?: never };

export type LucidityV2EventType =
  | 'RECORD_CREATED' | 'RECORD_UPDATED' | 'EPISTEMIC_STATUS_CHANGED'
  | 'REVIEW_RECORDED' | 'AUTHORITY_DECIDED' | 'LIFECYCLE_CHANGED'
  | 'RECORD_SUPERSEDED' | 'MIGRATION_RECORDED' | 'AUTHORITY_REVOKED'
  | 'REVIEW_REOPENED';

export interface LucidityV2EventBase {
  schemaVersion: 'HNK-LUCIDITY-EVENT-V2';
  eventId: string;
  eventType: LucidityV2EventType;
  recordId: string;
  subject?: LucidityV2Subject;
  actor: { actorId: string; actorType: 'HUMAN' | 'SYSTEM' | 'SERVICE' };
  occurredAt: string;
  causationId?: string | null;
  correlationId?: string | null;
  reason: string;
  afterVersion: number;
  changeSet: LucidityV2Change[];
  references?: LucidityV2Reference[];
  afterDigest: `sha256:${string}`;
}

type LucidityV2MutationBase = Omit<LucidityV2EventBase, 'eventType' | 'actor' | 'beforeVersion' | 'beforeDigest' | 'afterVersion'> & {
  beforeVersion: number;
  afterVersion: number;
  beforeDigest: `sha256:${string}`;
  eventSequence: number;
};
type LucidityV2HumanMutationType = 'AUTHORITY_DECIDED' | 'AUTHORITY_REVOKED' | 'REVIEW_REOPENED';
type LucidityV2OtherMutationType = Exclude<LucidityV2EventType, 'RECORD_CREATED' | LucidityV2HumanMutationType>;

export type LucidityV2Event =
  | (LucidityV2EventBase & { eventType: 'RECORD_CREATED'; beforeVersion: null; afterVersion: 1; beforeDigest: null; eventSequence: 1 })
  | (LucidityV2MutationBase & { eventType: LucidityV2HumanMutationType; actor: { actorId: string; actorType: 'HUMAN' } })
  | (LucidityV2MutationBase & { eventType: LucidityV2OtherMutationType; actor: { actorId: string; actorType: 'HUMAN' | 'SYSTEM' | 'SERVICE' } });

export interface LucidityV2SchemaError {
  instancePath: string;
  schemaPath: string;
  keyword: string;
  params: Record<string, unknown>;
  message?: string;
}

export type LucidityV2ValidationResult<T> =
  | { valid: true; value: T }
  | { valid: false; errors: LucidityV2SchemaError[] };

export interface LucidityV2Validator {
  (value: unknown): boolean;
  errors?: LucidityV2SchemaError[] | null;
}

export interface LucidityV2AjvLike {
  addSchema(schema: object): unknown;
  getSchema?(schemaId: string): LucidityV2Validator | undefined;
  compile(schema: object): LucidityV2Validator;
}

export interface CreateLucidityV2ValidatorsOptions {
  ajv: LucidityV2AjvLike;
  recordSchema: object & { $id: string };
  eventSchema: object & { $id: string };
}

export interface LucidityV2Validators {
  validateRecord(value: unknown): LucidityV2ValidationResult<LucidityV2Record>;
  validateEvent(value: unknown): LucidityV2ValidationResult<LucidityV2Event>;
  parseRecord(input: unknown): LucidityV2ValidationResult<LucidityV2Record>;
  parseEvent(input: unknown): LucidityV2ValidationResult<LucidityV2Event>;
}

export const LUCIDITY_V2_RECORD_SCHEMA_ID: string;
export const LUCIDITY_V2_EVENT_SCHEMA_ID: string;
export function createLucidityV2Validators(options: CreateLucidityV2ValidatorsOptions): LucidityV2Validators;
