/**
 * Lucidity V2 contract helpers.
 *
 * The caller supplies an Ajv-compatible instance and the exact approved
 * Record/Event schemas. This keeps the package free of a hidden validator
 * dependency and makes the normative schema inputs explicit.
 */
export const LUCIDITY_V2_RECORD_SCHEMA_ID =
  'https://hnk.local/schemas/lucidity-record-v2.schema.v0.3-draft.json';
export const LUCIDITY_V2_EVENT_SCHEMA_ID =
  'https://hnk.local/schemas/lucidity-event-v2.schema.v0.3-draft.json';

function snapshotErrors(validator) {
  return structuredClone(validator.errors ?? []);
}

function parseJsonText(input) {
  try {
    return { ok: true, value: JSON.parse(input) };
  } catch (error) {
    return {
      ok: false,
      errors: [{
        instancePath: '',
        schemaPath: '',
        keyword: 'parse',
        params: {},
        message: error instanceof Error ? error.message : 'Invalid JSON'
      }]
    };
  }
}

/**
 * Create V2 validators from the approved schemas.
 *
 * Ajv must be configured for JSON Schema Draft 2020-12 and formats support.
 * The supplied schema objects are compiled but never modified by this helper.
 */
export function createLucidityV2Validators({ ajv, recordSchema, eventSchema }) {
  if (!ajv || typeof ajv.compile !== 'function' || typeof ajv.addSchema !== 'function') {
    throw new TypeError('An Ajv-compatible Draft 2020-12 instance is required.');
  }
  if (!recordSchema || recordSchema.$id !== LUCIDITY_V2_RECORD_SCHEMA_ID) {
    throw new TypeError('The exact approved Lucidity Record V2 V0.3 schema is required.');
  }
  if (!eventSchema || eventSchema.$id !== LUCIDITY_V2_EVENT_SCHEMA_ID) {
    throw new TypeError('The exact approved Lucidity Event V2 V0.3 schema is required.');
  }

  const registeredRecord = typeof ajv.getSchema === 'function'
    ? ajv.getSchema(LUCIDITY_V2_RECORD_SCHEMA_ID)
    : undefined;
  if (registeredRecord) {
    throw new TypeError('Use a fresh Ajv instance; the approved Record V2 schema identifier is already registered.');
  }
  ajv.addSchema(recordSchema);

  const validateRecordSchema = typeof ajv.getSchema === 'function'
    ? ajv.getSchema(LUCIDITY_V2_RECORD_SCHEMA_ID)
    : undefined;
  const validateRecord = validateRecordSchema ?? ajv.compile(recordSchema);
  const validateEvent = ajv.compile(eventSchema);

  const validate = (validator, value) => {
    const valid = validator(value);
    return valid
      ? { valid: true, value }
      : { valid: false, errors: snapshotErrors(validator) };
  };

  const parse = (validator, input) => {
    if (typeof input !== 'string') return validate(validator, input);
    const parsed = parseJsonText(input);
    return parsed.ok
      ? validate(validator, parsed.value)
      : { valid: false, errors: parsed.errors };
  };

  return Object.freeze({
    validateRecord: (value) => validate(validateRecord, value),
    validateEvent: (value) => validate(validateEvent, value),
    parseRecord: (input) => parse(validateRecord, input),
    parseEvent: (input) => parse(validateEvent, input)
  });
}
