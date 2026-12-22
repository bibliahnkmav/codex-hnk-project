import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { pathToFileURL } from 'node:url';
import { applyLucidityChangeSet, canonicalizeJcs, lucidityStateDigest } from './v2-store.mjs';

export const LUCIDITY_PUBLIC_FIELDS = Object.freeze([
  'kind',
  'statement',
  'epistemic.epistemicStatus',
  'epistemic.proofScope',
  'reviewStatus',
  'authorityStatus',
  'lifecycleStatus',
  'audit.createdAt',
  'audit.version'
]);

export class LucidityPublicationError extends Error {
  constructor(code, message, details = {}) {
    super(message);
    this.name = 'LucidityPublicationError';
    this.code = code;
    this.details = details;
  }
}
const fail = (code, message, details) => { throw new LucidityPublicationError(code, message, details); };
const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const sha256 = bytes => 'sha256:' + createHash('sha256').update(bytes).digest('hex');
const validate = (fn, value, label) => {
  if (typeof fn !== 'function') fail('VALIDATOR_REQUIRED', label + ' validator is required.');
  const result = fn(value);
  if (result === true || result?.valid === true) return;
  fail('SCHEMA_VALIDATION_FAILED', label + ' failed schema validation.', { errors: result?.errors ?? fn.errors ?? [] });
};
const clone = value => JSON.parse(JSON.stringify(value));
function valueAtPath(root, path) {
  return path.split('.').reduce((value, key) => {
    if (!isObject(value) || !Object.hasOwn(value, key)) fail('PUBLIC_FIELD_MISSING', 'Manifest field is absent from Record: ' + path);
    return value[key];
  }, root);
}
function assignPath(target, path, value) {
  const parts = path.split('.');
  let cursor = target;
  for (const part of parts.slice(0, -1)) cursor = cursor[part] ??= {};
  cursor[parts.at(-1)] = value;
}
function compareText(a, b) { return a < b ? -1 : a > b ? 1 : 0; }

function validateManifestSemantics(manifest) {
  if (!isObject(manifest) || manifest.version !== '0.1' || !Array.isArray(manifest.entries) || !Array.isArray(manifest.revocations)) {
    fail('MANIFEST_INVALID', 'Publication manifest has an unsupported structure.');
  }
  const active = new Set();
  for (const entry of manifest.entries) {
    if (!isObject(entry) || typeof entry.recordId !== 'string' || !entry.recordId) fail('MANIFEST_ENTRY_INVALID', 'Each publication entry requires an exact recordId.');
    if (active.has(entry.recordId)) fail('MANIFEST_DUPLICATE_RECORD', 'Duplicate publication entry: ' + entry.recordId);
    active.add(entry.recordId);
    if (!Array.isArray(entry.allowedFields) || !entry.allowedFields.length) fail('MANIFEST_FIELDS_EMPTY', 'Each publication entry requires at least one explicit field.');
    const seen = new Set();
    for (const field of entry.allowedFields) {
      if (!LUCIDITY_PUBLIC_FIELDS.includes(field)) fail('PUBLIC_FIELD_NOT_ALLOWED', 'Field is not in the public projection contract: ' + field);
      if (seen.has(field)) fail('MANIFEST_DUPLICATE_FIELD', 'Duplicate field in publication entry: ' + field);
      seen.add(field);
    }
    const d = entry.decision;
    if (!isObject(d) || !d.decisionRef || !d.approvedBy || !d.approvedAt || !d.scope || !d.rationale) {
      fail('PUBLICATION_DECISION_INCOMPLETE', 'Every publication entry requires a complete human decision.');
    }
  }
  const revoked = new Set();
  for (const item of manifest.revocations) {
    if (!isObject(item) || !item.recordId || !item.revokedAt || !item.revokedBy || !item.decisionRef || !item.reason) {
      fail('REVOCATION_INVALID', 'Each revocation requires record, date, human actor, decision reference and reason.');
    }
    if (revoked.has(item.recordId)) fail('REVOCATION_DUPLICATE', 'Duplicate revocation: ' + item.recordId);
    revoked.add(item.recordId);
    if (active.has(item.recordId)) fail('PUBLICATION_REVOKED', 'A revoked Record cannot remain in active entries: ' + item.recordId);
  }
  return { active, revoked };
}

function replayRecord(db, row, recordId, validateRecord, validateEvent) {
  const current = JSON.parse(row.body_json);
  validate(validateRecord, current, 'Record');
  if (current.recordId !== recordId || current.audit?.version !== row.version || lucidityStateDigest(current) !== row.state_digest) {
    fail('STORE_RECORD_INTEGRITY_FAILED', 'Stored Record identity, version or digest does not match: ' + recordId);
  }
  const rows = db.prepare('SELECT body_json FROM events WHERE record_id = ? ORDER BY event_sequence ASC').all(recordId);
  if (!rows.length) fail('STORE_HISTORY_MISSING', 'Record has no Event history: ' + recordId);
  let state = {}, digest = null, version = 0, sequence = 0;
  for (const item of rows) {
    const event = JSON.parse(item.body_json);
    validate(validateEvent, event, 'Event');
    sequence += 1;
    if (event.recordId !== recordId || event.eventSequence !== sequence ||
        event.beforeVersion !== (version === 0 ? null : version) ||
        event.afterVersion !== version + 1 || event.beforeDigest !== digest) {
      fail('STORE_HISTORY_CHAIN_INVALID', 'Event sequence, version or digest chain is invalid: ' + recordId);
    }
    state = applyLucidityChangeSet(state, event.changeSet);
    validate(validateRecord, state, 'Replayed Record');
    digest = lucidityStateDigest(state);
    if (event.afterDigest !== digest) fail('STORE_HISTORY_DIGEST_INVALID', 'Event afterDigest does not match replayed state: ' + recordId);
    version = event.afterVersion;
  }
  if (version !== row.version || digest !== row.state_digest || canonicalizeJcs(state) !== canonicalizeJcs(current)) {
    fail('STORE_REPLAY_MISMATCH', 'Event replay does not reproduce current Record: ' + recordId);
  }
  return current;
}

/**
 * Export only records and fields explicitly approved in a publication manifest.
 * The SQLite input must be a completed online backup or a closed consistent copy.
 * It is opened read-only; the exporter never mutates the source.
 */
export function exportLucidityPublicProjection({
  backupPath, manifest, sourceCommit, validateManifest, validateRecord, validateEvent, validateProjection
}) {
  if (typeof backupPath !== 'string' || !backupPath) fail('BACKUP_PATH_REQUIRED', 'A consistent SQLite backup path is required.');
  if (!/^[a-fA-F0-9]{40,64}$/.test(sourceCommit ?? '')) fail('SOURCE_COMMIT_REQUIRED', 'A verifiable 40–64 character source commit is required.');
  validate(validateManifest, manifest, 'Publication manifest');
  const { active, revoked } = validateManifestSemantics(manifest);
  if (revoked.size) {
    // Revocations are preserved in the manifest but never appear in the active projection.
  }
  if (existsSync(backupPath + '-wal') || existsSync(backupPath + '-shm')) {
    fail('BACKUP_NOT_CLOSED', 'SQLite backup has WAL/SHM sidecars; provide a completed, self-contained backup.');
  }
  const bytesBefore = readFileSync(backupPath);
  const snapshotDigest = sha256(bytesBefore);
  const db = new DatabaseSync(backupPath, { readOnly: true });
  let projection;
  try {
    const integrity = db.prepare('PRAGMA integrity_check').all();
    if (integrity.length !== 1 || integrity[0].integrity_check !== 'ok') fail('SQLITE_INTEGRITY_FAILED', 'SQLite integrity_check did not return ok.');
    const records = [];
    const findRecord = db.prepare('SELECT body_json, version, state_digest FROM records WHERE record_id = ?');
    for (const entry of [...manifest.entries].sort((a, b) => compareText(a.recordId, b.recordId))) {
      if (revoked.has(entry.recordId)) fail('PUBLICATION_REVOKED', 'Revoked Record cannot be exported: ' + entry.recordId);
      const row = findRecord.get(entry.recordId);
      if (!row) fail('PUBLISHED_RECORD_NOT_FOUND', 'Manifest refers to a Record absent from the backup: ' + entry.recordId);
      const record = replayRecord(db, row, entry.recordId, validateRecord, validateEvent);
      const recordDigest = lucidityStateDigest(record);
      if (entry.recordDigest !== recordDigest) fail('RECORD_DIGEST_MISMATCH', 'Manifest Record digest does not match current Record: ' + entry.recordId);
      const fields = {};
      for (const field of [...entry.allowedFields].sort(compareText)) {
        const value = valueAtPath(record, field);
        if (value !== null && !['string', 'number'].includes(typeof value)) fail('PUBLIC_FIELD_TYPE_UNSUPPORTED', 'Public field must be scalar: ' + field);
        assignPath(fields, field, value);
      }
      records.push({ recordId: entry.recordId, fields });
    }
    projection = {
      schemaVersion: 'HNK-LUCIDITY-PUBLIC-PROJECTION-V0.1',
      source: { repository: 'bibliahnkmav/codex-hnk-project', commit: sourceCommit.toLowerCase(), snapshotDigest },
      manifest: { manifestId: manifest.manifestId, version: manifest.version, digest: sha256(Buffer.from(canonicalizeJcs(manifest), 'utf8')) },
      records
    };
    projection.integrity = { algorithm: 'SHA-256', digest: sha256(Buffer.from(canonicalizeJcs(projection), 'utf8')) };
    validate(validateProjection, projection, 'Public projection');
  } finally {
    db.close();
  }
  const bytesAfter = readFileSync(backupPath);
  if (sha256(bytesAfter) !== snapshotDigest) fail('BACKUP_CHANGED_DURING_EXPORT', 'SQLite backup bytes changed during export.');
  return projection;
}

export function verifyLucidityPublicProjection(projection, validateProjection) {
  validate(validateProjection, projection, 'Public projection');
  if (!isObject(projection.integrity) || projection.integrity.algorithm !== 'SHA-256') fail('PROJECTION_INTEGRITY_MISSING', 'Projection integrity metadata is missing.');
  const { integrity, ...payload } = projection;
  const actual = sha256(Buffer.from(canonicalizeJcs(payload), 'utf8'));
  if (actual !== integrity.digest) fail('PROJECTION_DIGEST_MISMATCH', 'Projection digest does not match its content.');
  return { valid: true, recordCount: projection.records.length, digest: actual };
}

export function createLucidityReadApi({ projection, validateProjection }) {
  const parsed = typeof projection === 'string' ? JSON.parse(projection) : clone(projection);
  verifyLucidityPublicProjection(parsed, validateProjection);
  const records = [...parsed.records].sort((a, b) => compareText(a.recordId, b.recordId));
  const allowedFilters = new Set(['kind', 'epistemic.epistemicStatus', 'reviewStatus', 'authorityStatus', 'lifecycleStatus']);
  return Object.freeze({
    getPublishedRecord(recordId) {
      const found = records.find(item => item.recordId === recordId);
      return found ? clone(found) : null;
    },
    listPublishedRecords({ filters = {}, limit = 50, offset = 0 } = {}) {
      if (!Number.isSafeInteger(limit) || limit < 1 || limit > 100 || !Number.isSafeInteger(offset) || offset < 0) {
        fail('READ_PAGINATION_INVALID', 'Read API limit must be 1–100 and offset a non-negative integer.');
      }
      for (const key of Object.keys(filters)) {
        if (!allowedFilters.has(key)) fail('READ_FILTER_NOT_ALLOWED', 'Unsupported public filter: ' + key);
      }
      const matches = records.filter(item => Object.entries(filters).every(([key, expected]) => {
        const actual = key.split('.').reduce((value, part) => value?.[part], item.fields);
        return actual === expected;
      }));
      return { items: clone(matches.slice(offset, offset + limit)), total: matches.length, limit, offset };
    },
    getPublicationMetadata() {
      return clone({ source: parsed.source, manifest: parsed.manifest, integrity: parsed.integrity, recordCount: records.length });
    },
    verify() { return verifyLucidityPublicProjection(parsed, validateProjection); }
  });
}

async function runCli() {
  const args = new Map();
  for (let i = 2; i < process.argv.length; i += 2) {
    const key = process.argv[i];
    if (!key?.startsWith('--') || !process.argv[i + 1]) fail('CLI_ARGUMENT_INVALID', 'Use --backup, --manifest, --source-commit and --output.');
    args.set(key, process.argv[i + 1]);
  }
  for (const key of ['--backup', '--manifest', '--source-commit', '--output']) if (!args.has(key)) fail('CLI_ARGUMENT_MISSING', 'Missing ' + key);
  const [{ default: Ajv2020 }, { default: addFormats }, { createLucidityV2Validators }] = await Promise.all([
    import('ajv/dist/2020.js'), import('ajv-formats'), import('./v2.mjs')
  ]);
  const base = new URL('../', import.meta.url);
  const readJson = path => JSON.parse(readFileSync(new URL(path, base), 'utf8'));
  const recordSchema = readJson('lucidity-record-v2.schema.v0.3-draft.json');
  const eventSchema = readJson('lucidity-event-v2.schema.v0.3-draft.json');
  const manifestSchema = readJson('lucidity-publication-manifest-v0.1.schema.json');
  const projectionSchema = readJson('lucidity-public-projection-v0.1.schema.json');
  const ajv = new Ajv2020({ allErrors: true, strict: false }); addFormats(ajv);
  const v2 = createLucidityV2Validators({ ajv, recordSchema, eventSchema });
  const metaAjv = new Ajv2020({ allErrors: true, strict: false }); addFormats(metaAjv);
  const validateManifest = metaAjv.compile(manifestSchema);
  const validateProjection = metaAjv.compile(projectionSchema);
  const manifest = JSON.parse(readFileSync(args.get('--manifest'), 'utf8'));
  const output = exportLucidityPublicProjection({
    backupPath: args.get('--backup'), manifest, sourceCommit: args.get('--source-commit'),
    validateManifest, validateRecord: v2.validateRecord, validateEvent: v2.validateEvent, validateProjection
  });
  writeFileSync(args.get('--output'), JSON.stringify(output, null, 2) + '\n', { flag: 'wx' });
  process.stdout.write('Exported ' + output.records.length + ' explicitly authorized Record(s). Digest: ' + output.integrity.digest + '\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runCli().catch(error => {
    process.stderr.write(JSON.stringify({ code: error.code ?? 'EXPORT_FAILED', message: error.message, details: error.details ?? {} }) + '\n');
    process.exitCode = 1;
  });
}
