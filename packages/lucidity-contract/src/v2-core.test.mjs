import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import { createLucidityV2Validators } from './v2.mjs';

const packageRoot = new URL('../', import.meta.url);
const readJson = (relativePath) => JSON.parse(readFileSync(new URL(relativePath, packageRoot), 'utf8'));
const recordSchema = readJson('lucidity-record-v2.schema.v0.3-draft.json');
const eventSchema = readJson('lucidity-event-v2.schema.v0.3-draft.json');
const ajv = new Ajv2020({ allErrors: true, strict: false, validateSchema: true });
addFormats(ajv);
const validators = createLucidityV2Validators({ ajv, recordSchema, eventSchema });

function fixtures(relativeDirectory) {
  const directoryUrl = new URL(relativeDirectory, packageRoot);
  return readdirSync(fileURLToPath(directoryUrl))
    .filter((name) => name.endsWith('.json'))
    .sort()
    .map((name) => ({ name, value: readJson(`${relativeDirectory}${name}`) }));
}

test('factory binds the exact approved V0.3 schemas and exposes four operations', () => {
  assert.deepEqual(Object.keys(validators).sort(), [
    'parseEvent', 'parseRecord', 'validateEvent', 'validateRecord'
  ]);
  assert.equal(typeof validators.validateRecord, 'function');
  assert.equal(typeof validators.validateEvent, 'function');
});

for (const fixture of fixtures('fixtures/v0.3/record/')) {
  const expectedValid = fixture.name.startsWith('valid-');
  test(`core Record validation: ${fixture.name}`, () => {
    const result = validators.validateRecord(fixture.value);
    assert.equal(result.valid, expectedValid);
    if (!expectedValid) assert.ok(result.errors.length > 0);
    else assert.equal(result.value, fixture.value, 'validation returns the original value without cloning or mutation');
  });
}

for (const fixture of fixtures('fixtures/v0.3/event/')) {
  const expectedValid = fixture.name.startsWith('valid-');
  test(`core Event validation: ${fixture.name}`, () => {
    const result = validators.validateEvent(fixture.value);
    assert.equal(result.valid, expectedValid);
    if (!expectedValid) assert.ok(result.errors.length > 0);
    else assert.equal(result.value, fixture.value);
  });
}

test('parseRecord parses valid JSON text without changing its semantic content', () => {
  const value = readJson('fixtures/v0.3/record/valid-minimal-record.json');
  const before = JSON.stringify(value);
  const result = validators.parseRecord(JSON.stringify(value));
  assert.equal(result.valid, true);
  if (result.valid) assert.deepEqual(result.value, value);
  assert.equal(JSON.stringify(value), before);
});

test('parseEvent accepts an already parsed object and does not mutate it', () => {
  const value = readJson('fixtures/v0.3/event/valid-record-created-event.json');
  const before = JSON.stringify(value);
  const result = validators.parseEvent(value);
  assert.equal(result.valid, true);
  assert.equal(JSON.stringify(value), before);
});

test('parse methods return structured errors for malformed JSON', () => {
  for (const result of [validators.parseRecord('{'), validators.parseEvent('{')]) {
    assert.equal(result.valid, false);
    if (!result.valid) {
      assert.equal(result.errors[0].keyword, 'parse');
      assert.equal(typeof result.errors[0].message, 'string');
    }
  }
});

test('validation rejects a schema with an unexpected identifier', () => {
  assert.throws(
    () => createLucidityV2Validators({ ajv, recordSchema: { ...recordSchema, $id: 'urn:wrong' }, eventSchema }),
    /exact approved Lucidity Record V2 V0.3 schema/
  );
});

test('factory refuses a pre-registered Record identifier instead of trusting an unknown schema', () => {
  const preloadedAjv = new Ajv2020({ allErrors: true, strict: false, validateSchema: true });
  preloadedAjv.addSchema(recordSchema);
  assert.throws(
    () => createLucidityV2Validators({ ajv: preloadedAjv, recordSchema, eventSchema }),
    /Use a fresh Ajv instance/
  );
});
