import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { getDay001SourceLabel, loadDay001Snapshot } from './day001-data.ts';

const CANON_SHA = '6d307a90f1cba1d59d8a3ea092dfe0c8a87ed366';
const markdown = readFileSync(
  new URL('../../../../../canon/capitulo-01-kether/dia-001.md', import.meta.url),
  'utf8',
);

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
  assert.match(result.jachinDoctrine, /^No primeiro dia da sua travessia/);
  assert.match(result.jachinOrdalia, /^Abra o aplicativo HNK/);
  assert.match(result.boazOrdalia, /^Escreva agora no seu diário/);
  assert.match(result.middleKavanah, /^Respire ritmadamente em quatro tempos/);
  assert.match(result.middleOrdalia, /^Registre, se desejar/);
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

test('loader rejects altered remote text even when the row declares the canonical SHA', async () => {
  const alteredMarkdown = markdown.replace(
    'sintonizamos o símbolo mestre Dai Koo Myo',
    'adulteramos o símbolo mestre Dai Koo Myo',
  );
  assert.notEqual(alteredMarkdown, markdown);
  const result = await loadDay001Snapshot(clientReturning(row({
    content: { raw_markdown: alteredMarkdown, source_commit_sha: 'test-source-commit' },
  })).client);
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

test('source label distinguishes authentication, offline fallback, and displayed-block verification', () => {
  assert.equal(getDay001SourceLabel(false, 'offline-bundle', false), 'SESSÃO NÃO AUTENTICADA');
  assert.equal(getDay001SourceLabel(true, 'offline-bundle', false), 'SESSÃO AUTENTICADA · PACOTE OFFLINE');
  assert.equal(getDay001SourceLabel(true, 'supabase', true), 'BLOCOS CANÔNICOS VERIFICADOS');
  assert.equal(getDay001SourceLabel(true, 'supabase', false), 'SESSÃO AUTENTICADA · BLOCOS NÃO VERIFICADOS');
});
