import type { LucidityV2Record, LucidityV2Event, LucidityV2SchemaError } from './v2.mjs';

export const LUCIDITY_PUBLIC_FIELDS: readonly string[];
export class LucidityPublicationError extends Error {
  code: string;
  details: Record<string, unknown>;
}
export interface LucidityPublicationManifest {
  manifestId: string;
  version: '0.1';
  issuedAt: string;
  entries: Array<{
    recordId: string;
    recordDigest: string;
    allowedFields: string[];
    decision: { decisionRef: string; approvedBy: string; approvedAt: string; scope: string; rationale: string };
  }>;
  revocations: Array<{ recordId: string; revokedAt: string; revokedBy: string; decisionRef: string; reason: string }>;
}
export interface LucidityPublicProjection {
  schemaVersion: 'HNK-LUCIDITY-PUBLIC-PROJECTION-V0.1';
  source: { repository: 'bibliahnkmav/codex-hnk-project'; commit: string; snapshotDigest: string };
  manifest: { manifestId: string; version: '0.1'; digest: string };
  records: Array<{ recordId: string; fields: Record<string, string | number | null | Record<string, unknown>> }>;
  integrity: { algorithm: 'SHA-256'; digest: string };
}
export type LucidityPublicationValidator = (value: unknown) => boolean | { valid: boolean; errors?: LucidityV2SchemaError[] };
export function exportLucidityPublicProjection(options: {
  backupPath: string; manifest: LucidityPublicationManifest; sourceCommit: string;
  validateManifest: LucidityPublicationValidator; validateRecord: LucidityPublicationValidator;
  validateEvent: LucidityPublicationValidator; validateProjection: LucidityPublicationValidator;
}): LucidityPublicProjection;
export function verifyLucidityPublicProjection(projection: LucidityPublicProjection, validateProjection: LucidityPublicationValidator): {
  valid: true; recordCount: number; digest: string;
};
export function createLucidityReadApi(options: {
  projection: LucidityPublicProjection | string; validateProjection: LucidityPublicationValidator;
}): {
  getPublishedRecord(recordId: string): { recordId: string; fields: Record<string, unknown> } | null;
  listPublishedRecords(options?: {
    filters?: Partial<Record<'kind' | 'epistemic.epistemicStatus' | 'reviewStatus' | 'authorityStatus' | 'lifecycleStatus', string>>;
    limit?: number; offset?: number;
  }): { items: Array<{ recordId: string; fields: Record<string, unknown> }>; total: number; limit: number; offset: number };
  getPublicationMetadata(): Omit<LucidityPublicProjection, 'schemaVersion' | 'records'> & { recordCount: number };
  verify(): { valid: true; recordCount: number; digest: string };
};
