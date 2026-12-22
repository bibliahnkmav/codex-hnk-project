import { createLucidityReadApi, type LucidityPublicProjection } from '@hnk/lucidity-contract/v2-publication';
import { exportLucidityPublicProjection, type LucidityPublicationManifest } from '@hnk/lucidity-contract/v2-publication-exporter';

declare const projection: LucidityPublicProjection;
declare const manifest: LucidityPublicationManifest;
const validator = (_value: unknown): boolean => true;

const readerPromise = createLucidityReadApi({ projection, validateProjection: validator });
const reader = await readerPromise;
reader.getPublishedRecord('hnk:sample:record:1');
reader.listPublishedRecords({ filters: { kind: 'DATA' }, limit: 10, offset: 0 });
reader.getPublicationMetadata();
await reader.verify();

exportLucidityPublicProjection({
  backupPath: './backup.sqlite',
  manifest,
  sourceCommit: 'a'.repeat(40),
  validateManifest: validator,
  validateRecord: validator,
  validateEvent: validator,
  validateProjection: validator
});
