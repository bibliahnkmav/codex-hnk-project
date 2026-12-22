export class LucidityPublicationReadError extends Error {
  code: string;
  details: Record<string, unknown>;
}
export interface LucidityPublicProjection {
  schemaVersion: 'HNK-LUCIDITY-PUBLIC-PROJECTION-V0.1';
  source: { repository: 'bibliahnkmav/codex-hnk-project'; commit: string; snapshotDigest: string };
  manifest: { manifestId: string; version: '0.1'; digest: string };
  records: Array<{ recordId: string; fields: Record<string, string | number | null> }>;
  integrity: { algorithm: 'SHA-256'; digest: string };
}
export type LucidityProjectionValidator = (value: unknown) => boolean | { valid: boolean; errors?: unknown[] };
export function canonicalizePublicProjection(value: unknown): string;
export function verifyLucidityPublicProjection(projection: LucidityPublicProjection, validateProjection: LucidityProjectionValidator): Promise<{
  valid: true; recordCount: number; digest: string;
}>;
export function createLucidityReadApi(options: {
  projection: LucidityPublicProjection | string;
  validateProjection: LucidityProjectionValidator;
}): Promise<{
  getPublishedRecord(recordId: string): { recordId: string; fields: Record<string, unknown> } | null;
  listPublishedRecords(options?: {
    filters?: Partial<Record<'kind' | 'epistemic.epistemicStatus' | 'reviewStatus' | 'authorityStatus' | 'lifecycleStatus', string>>;
    limit?: number; offset?: number;
  }): { items: Array<{ recordId: string; fields: Record<string, unknown> }>; total: number; limit: number; offset: number };
  getPublicationMetadata(): { source: LucidityPublicProjection['source']; manifest: LucidityPublicProjection['manifest']; integrity: LucidityPublicProjection['integrity']; recordCount: number };
  verify(): Promise<{ valid: true; recordCount: number; digest: string }>;
}>;
