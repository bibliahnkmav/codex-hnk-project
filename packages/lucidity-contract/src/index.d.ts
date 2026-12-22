export * from './v2.mjs';

export const LUCIDITY_SCHEMA_VERSION: 'HNK-LUCIDITY-V1';
export const LUCIDITY_KINDS: readonly string[];
export const LUCIDITY_STATUSES: readonly string[];
export const PROOF_SCOPES: readonly string[];

export function assertLucidityRecord(record: unknown): true;
export function createLucidityRecord<T>(input: T): Readonly<T>;
