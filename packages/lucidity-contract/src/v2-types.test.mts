import type { LuciditySqliteStore } from './v2-store.mjs';
type LucidityStoreConstructor = typeof LuciditySqliteStore;
type LucidityStoreInstance = InstanceType<LucidityStoreConstructor>;
declare const typedStore: LucidityStoreInstance;
typedStore.createCheckpoint('record-id');
typedStore.replayFromCheckpoint('record-id', 1);
const backupPages: Promise<number> = typedStore.backupTo('./backup.sqlite');
void backupPages;

import type { LucidityV2Event, LucidityV2Record, LucidityV2Kind } from './index.mjs';

const kind: LucidityV2Kind = 'CANON_CANDIDATE';
// @ts-expect-error V2 kinds are a closed vocabulary.
const invalidKind: LucidityV2Kind = 'CUSTOM_KIND';

const approvedRecord: LucidityV2Record = {
  schemaVersion: 'HNK-LUCIDITY-RECORD-V2',
  recordId: 'record:example:001',
  kind,
  statement: 'A documented proposition.',
  epistemic: {
    epistemicStatus: 'SUPPORTED',
    belief: 'Supported within the stated scope.',
    doubt: 'Alternative explanations remain possible.',
    proofScope: 'DOCUMENTARY',
    axes: { BELIEVE: { value: 'PRESENT', basis: 'Documented review.' } }
  },
  provenance: { origin: 'source', author: 'author', enteredBy: 'operator', recordedAt: '2026-12-22T10:00:00Z' },
  references: { sources: [], practices: [], evidence: [], interpretations: [], contestations: [], reviews: [], canon: [] },
  reviewStatus: 'NOT_SUBMITTED',
  authorityStatus: 'HNK_APPROVED',
  authorityDecision: {
    decisionRef: 'decision:001',
    decidedBy: 'TW',
    decidedAt: '2026-12-22T10:00:00Z',
    outcome: 'APPROVED',
    scope: 'This record only.',
    canonRef: 'canon:001'
  },
  lifecycleStatus: 'ACTIVE',
  audit: { createdAt: '2026-12-22T10:00:00Z', version: 1 }
};

const createdEvent: LucidityV2Event = {
  schemaVersion: 'HNK-LUCIDITY-EVENT-V2',
  eventId: 'event:001',
  eventType: 'RECORD_CREATED',
  recordId: approvedRecord.recordId,
  actor: { actorId: 'operator', actorType: 'SYSTEM' },
  occurredAt: '2026-12-22T10:00:00Z',
  reason: 'Initial record creation.',
  beforeVersion: null,
  afterVersion: 1,
  changeSet: [{ path: '/statement', operation: 'ADD', after: approvedRecord.statement }],
  eventSequence: 1,
  beforeDigest: null,
  afterDigest: `sha256:${'a'.repeat(64)}`
};

// @ts-expect-error Authority decisions require a human actor.
const invalidAuthorityEvent: LucidityV2Event = {
  schemaVersion: 'HNK-LUCIDITY-EVENT-V2',
  eventId: 'event:002',
  eventType: 'AUTHORITY_DECIDED',
  recordId: approvedRecord.recordId,
  actor: { actorId: 'automation', actorType: 'SYSTEM' },
  occurredAt: '2026-12-22T10:00:00Z',
  reason: 'Invalid automated authority decision.',
  beforeVersion: 1,
  afterVersion: 2,
  changeSet: [{ path: '/authorityStatus', operation: 'REPLACE', before: 'NONE', after: 'HNK_APPROVED' }],
  eventSequence: 2,
  beforeDigest: `sha256:${'a'.repeat(64)}`,
  afterDigest: `sha256:${'b'.repeat(64)}`
};

void [invalidKind, approvedRecord, createdEvent, invalidAuthorityEvent];
