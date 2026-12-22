import type { LucidityV2Record, LucidityV2Event, LucidityV2Change, LucidityV2SchemaError } from './v2.mjs';

export class LucidityStoreError extends Error {
  code: string;
  details: Record<string, unknown>;
}
export function canonicalizeJcs(value: unknown): string;
export function lucidityStateDigest(record: unknown): string;
export function generateLucidityId(domain: string, kind: 'record' | 'event'): string;
export function applyLucidityChangeSet(source: unknown, changes: LucidityV2Change[]): unknown;

export interface LucidityStoreValidator {
  (value: unknown): boolean;
  errors?: LucidityV2SchemaError[] | null;
}
export interface LucidityStoreOptions {
  path: string;
  validateRecord: LucidityStoreValidator;
  validateEvent: LucidityStoreValidator;
  busyTimeoutMs?: number;
}
export interface LucidityStoreWriteOptions { idempotencyKey: string; }
export interface LucidityStoreAppendOptions extends LucidityStoreWriteOptions {
  expectedVersion: number;
  expectedDigest: string;
}
export interface LucidityStoreWriteResult {
  recordId: string;
  eventId: string;
  version: number;
  eventSequence: number;
  stateDigest: string;
  replayed: boolean;
}
export interface LucidityStoredRecord {
  record: LucidityV2Record;
  version: number;
  stateDigest: string;
}
export interface LucidityReplayResult extends LucidityStoredRecord { eventSequence: number; }
export interface LucidityCheckpointResult {
  recordId: string;
  eventSequence: number;
  version: number;
  stateDigest: string;
}
export class LuciditySqliteStore {
  constructor(options: LucidityStoreOptions);
  close(): void;
  createRecord(record: LucidityV2Record, event: LucidityV2Event, options: LucidityStoreWriteOptions): LucidityStoreWriteResult;
  appendEvent(nextRecord: LucidityV2Record, event: LucidityV2Event, options: LucidityStoreAppendOptions): LucidityStoreWriteResult;
  getRecord(recordId: string): LucidityStoredRecord | null;
  listEvents(recordId: string): LucidityV2Event[];
  replay(recordId: string): LucidityReplayResult;
  replayFromCheckpoint(recordId: string, eventSequence: number): LucidityReplayResult & { checkpointUsed: boolean; checkpointFallback?: string; checkpointSequence?: number };
  createCheckpoint(recordId: string): LucidityCheckpointResult;
  backupTo(destination: string): Promise<number>;
  verifyCheckpoints(recordId: string): Array<{ eventSequence: number; valid: boolean; stateDigest: string }>;
}
