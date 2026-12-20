import test from 'node:test';
import assert from 'node:assert/strict';
import { loadDay001Snapshot } from './day001-data.ts';

const CANON_SHA = '6d307a90f1cba1d59d8a3ea092dfe0c8a87ed366';
const markdown = [
  'jachin-doctrine',
  'jachin-kavanah',
  'boaz-doctrine',
  'boaz-kavanah',
  'boaz-ordalia',
  'middle-doctrine',
  'middle-kavanah',
].map((id) => `<!-- HNK:COUNT START ${id} -->\nConteúdo válido de ${id}.\n<!-- HNK:COUNT END -->`).join('\n');

function row(overrides = {}) {
  return {
    day: 1,
    chapter: 1,
    sephira: 'Kether',
    world: 'Atziluth',
    angel: 'Vehuiah',
    level: 1,
    xp: 150,
    tracks: ['TEURG-101', 'COMP-101', 'BIO-101'],
    source_sha: CANON_SHA,
    status: 'canon',
    content: { raw_markdown: markdown, source_commit_sha: 'test-source-commit' },
    ...overrides,
  };
}

function clientReturning(value) {
  let selected = '';
  const query = {
    select(columns) { selected = columns; return this; },
    eq() { return this; },
    async maybeSingle() { return { data: value, error: null }; },
  };
  return {
    client: { from(table) { assert.equal(table, 'codex_days'); return query; } },
    selected: () => selected,
  };
}

test('loader accepts a complete canonical row with matching SHA and canon status', async () => {
  const mock = clientReturning(row());
  const result = await loadDay001Snapshot(mock.client);
  assert.equal(result.source, 'supabase');
  assert.equal(result.sourceSha, CANON_SHA);
  assert.ok(mock.selected().split(',').includes('status'));
});

test('loader rejects a row whose status is not canon even when SHA matches', async () => {
  const mock = clientReturning(row({ status: 'draft' }));
  const result = await loadDay001Snapshot(mock.client);
  assert.equal(result.source, 'offline-bundle');
  assert.ok(mock.selected().split(',').includes('status'));
});

test('loader rejects a row with an incorrect canonical SHA', async () => {
  const result = await loadDay001Snapshot(clientReturning(row({ source_sha: '0'.repeat(40) })).client);
  assert.equal(result.source, 'offline-bundle');
});

test('loader rejects missing or malformed canonical content', async () => {
  const missing = await loadDay001Snapshot(clientReturning(row({ content: null })).client);
  const malformed = await loadDay001Snapshot(clientReturning(row({
    content: { raw_markdown: 'incomplete', source_commit_sha: 'test-source-commit' },
  })).client);
  assert.equal(missing.source, 'offline-bundle');
  assert.equal(malformed.source, 'offline-bundle');
});
