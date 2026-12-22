const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const clone = value => structuredClone(value);
const compareText = (a, b) => a < b ? -1 : a > b ? 1 : 0;

export class LucidityPublicationReadError extends Error {
  constructor(code, message, details = {}) {
    super(message);
    this.name = 'LucidityPublicationReadError';
    this.code = code;
    this.details = details;
  }
}
const fail = (code, message, details) => { throw new LucidityPublicationReadError(code, message, details); };
function unicodeOk(value) {
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (code >= 0xd800 && code <= 0xdbff) {
      const next = value.charCodeAt(++i);
      if (!(next >= 0xdc00 && next <= 0xdfff)) return false;
    } else if (code >= 0xdc00 && code <= 0xdfff) return false;
  }
  return true;
}
/** Browser-safe RFC 8785 canonical JSON for the projection's I-JSON values. */
export function canonicalizePublicProjection(value) {
  function walk(item, path) {
    if (item === null) return 'null';
    if (typeof item === 'string') {
      if (!unicodeOk(item)) fail('JCS_INVALID_UNICODE', 'Invalid Unicode at ' + path);
      return JSON.stringify(item);
    }
    if (typeof item === 'boolean') return item ? 'true' : 'false';
    if (typeof item === 'number') {
      if (!Number.isFinite(item)) fail('JCS_INVALID_NUMBER', 'Non-finite number at ' + path);
      return JSON.stringify(item);
    }
    if (Array.isArray(item)) {
      const parts = [];
      for (let i = 0; i < item.length; i++) {
        if (!Object.hasOwn(item, i)) fail('JCS_SPARSE_ARRAY', 'Sparse array at ' + path);
        parts.push(walk(item[i], path + '[' + i + ']'));
      }
      return '[' + parts.join(',') + ']';
    }
    if (!isObject(item)) fail('JCS_UNSUPPORTED_VALUE', 'Unsupported JSON value at ' + path);
    const proto = Object.getPrototypeOf(item);
    if (proto !== Object.prototype && proto !== null) fail('JCS_UNSUPPORTED_OBJECT', 'Non-JSON object at ' + path);
    return '{' + Object.keys(item).sort().map(key => {
      if (!unicodeOk(key)) fail('JCS_INVALID_UNICODE', 'Invalid object key at ' + path);
      const descriptor = Object.getOwnPropertyDescriptor(item, key);
      if (!descriptor || !Object.hasOwn(descriptor, 'value')) fail('JCS_ACCESSOR_PROPERTY', 'Accessor property at ' + path);
      return JSON.stringify(key) + ':' + walk(descriptor.value, path + '.' + key);
    }).join(',') + '}';
  }
  return walk(value, '$');
}
async function digest(value) {
  if (!globalThis.crypto?.subtle || typeof TextEncoder === 'undefined') fail('WEB_CRYPTO_UNAVAILABLE', 'Web Crypto SHA-256 is required to verify public projections.');
  const bytes = new TextEncoder().encode(canonicalizePublicProjection(value));
  const result = await globalThis.crypto.subtle.digest('SHA-256', bytes);
  return 'sha256:' + [...new Uint8Array(result)].map(byte => byte.toString(16).padStart(2, '0')).join('');
}
function validate(fn, value) {
  if (typeof fn !== 'function') fail('VALIDATOR_REQUIRED', 'Public projection validator is required.');
  const result = fn(value);
  if (result === true || result?.valid === true) return;
  fail('SCHEMA_VALIDATION_FAILED', 'Public projection failed schema validation.', { errors: result?.errors ?? fn.errors ?? [] });
}

export async function verifyLucidityPublicProjection(projection, validateProjection) {
  validate(validateProjection, projection);
  if (!isObject(projection.integrity) || projection.integrity.algorithm !== 'SHA-256') fail('PROJECTION_INTEGRITY_MISSING', 'Projection integrity metadata is missing.');
  const { integrity, ...payload } = projection;
  const actual = await digest(payload);
  if (actual !== integrity.digest) fail('PROJECTION_DIGEST_MISMATCH', 'Projection digest does not match its content.');
  return { valid: true, recordCount: projection.records.length, digest: actual };
}

export async function createLucidityReadApi({ projection, validateProjection }) {
  let parsed;
  try { parsed = typeof projection === 'string' ? JSON.parse(projection) : clone(projection); }
  catch (error) { fail('PROJECTION_JSON_INVALID', 'Public projection is not valid JSON.', { message: error.message }); }
  await verifyLucidityPublicProjection(parsed, validateProjection);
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
      const matches = records.filter(item => Object.entries(filters).every(([key, expected]) => item.fields[key] === expected));
      return { items: clone(matches.slice(offset, offset + limit)), total: matches.length, limit, offset };
    },
    getPublicationMetadata() {
      return clone({ source: parsed.source, manifest: parsed.manifest, integrity: parsed.integrity, recordCount: records.length });
    },
    async verify() { return verifyLucidityPublicProjection(parsed, validateProjection); }
  });
}
