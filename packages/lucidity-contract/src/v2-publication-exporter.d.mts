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
export type LucidityPublicationValidator = (value: unknown) => boolean | { valid: boolean; errors?: LucidityV2SchemaError[] };
export function exportLucidityPublicProjection(options: {
  backupPath: string; manifest: LucidityPublicationManifest; sourceCommit: string;
  validateManifest: LucidityPublicationValidator; validateRecord: LucidityPublicationValidator;
  validateEvent: LucidityPublicationValidator; validateProjection: LucidityPublicationValidator;
}): import('./v2-publication-read.mjs').LucidityPublicProjection;
