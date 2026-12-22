import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';

const packageRoot = new URL('../', import.meta.url);
const readJson = (relativePath) => JSON.parse(readFileSync(new URL(relativePath, packageRoot), 'utf8'));
const recordSchema = readJson('lucidity-record-v2.schema.v0.3-draft.json');
const eventSchema = readJson('lucidity-event-v2.schema.v0.3-draft.json');
const ajv = new Ajv2020({ allErrors: true, strict: false, validateSchema: true });
addFormats(ajv);
ajv.addSchema(recordSchema);
const validateRecord = ajv.getSchema(recordSchema.$id) ?? ajv.compile(recordSchema);
const validateEvent = ajv.compile(eventSchema);

function fixtureFiles(relativeDirectory) {
  const directoryUrl = new URL(relativeDirectory, packageRoot);
  const directory = fileURLToPath(directoryUrl);
  return readdirSync(directory).filter((name) => name.endsWith('.json')).sort().map((name) => ({
    name,
    data: JSON.parse(readFileSync(new URL(name, directoryUrl), 'utf8'))
  }));
}

test('Record V0.3 schema validates against JSON Schema Draft 2020-12', () => {
  assert.equal(recordSchema.$schema, 'https://json-schema.org/draft/2020-12/schema');
  assert.equal(ajv.validateSchema(recordSchema), true, JSON.stringify(ajv.errors, null, 2));
});

test('Event V0.3 schema validates against JSON Schema Draft 2020-12', () => {
  assert.equal(eventSchema.$schema, 'https://json-schema.org/draft/2020-12/schema');
  assert.equal(ajv.validateSchema(eventSchema), true, JSON.stringify(ajv.errors, null, 2));
});

test('Event V0.3 resolves its external reference to the approved Record V0.3 schema', () => {
  assert.ok(ajv.getSchema(recordSchema.$id), 'Record schema must be registered by its exact $id');
  assert.doesNotThrow(() => ajv.compile(eventSchema));
});

for (const fixture of fixtureFiles('fixtures/v0.3/record/')) {
  const expectedValid = fixture.name.startsWith('valid-');
  test(`Record fixture ${fixture.name} is ${expectedValid ? 'accepted' : 'rejected'}`, () => {
    const valid = validateRecord(fixture.data);
    assert.equal(valid, expectedValid, valid ? 'Expected invalid Record fixture to fail.' : JSON.stringify(validateRecord.errors, null, 2));
    if (!expectedValid) assert.ok(validateRecord.errors?.length, 'Invalid fixture must produce validation errors.');
  });
}

for (const fixture of fixtureFiles('fixtures/v0.3/event/')) {
  const expectedValid = fixture.name.startsWith('valid-');
  test(`Event fixture ${fixture.name} is ${expectedValid ? 'accepted' : 'rejected'}`, () => {
    const valid = validateEvent(fixture.data);
    assert.equal(valid, expectedValid, valid ? 'Expected invalid Event fixture to fail.' : JSON.stringify(validateEvent.errors, null, 2));
    if (!expectedValid) assert.ok(validateEvent.errors?.length, 'Invalid fixture must produce validation errors.');
  });
}
