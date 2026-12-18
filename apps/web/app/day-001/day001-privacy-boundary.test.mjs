import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const day = read('./Day001GoldenV2Web.tsx');
const contract = read('../../../../packages/practice-contract/src/day001.ts');
const client = read('../../../../packages/supabase-client/src/day001-v2.ts');

function between(source, start, end) {
  const from = source.indexOf(start);
  const to = source.indexOf(end, from);
  assert.ok(from >= 0 && to > from, `Expected source section: ${start}`);
  return source.slice(from, to);
}

test('Day 001 private free text remains ephemeral and outside persistence APIs', () => {
  assert.match(day, /const \[intention,setIntention\]=useState\(''\)/);
  assert.match(day, /const \[mirror,setMirror\]=useState\(''\)/);
  assert.match(day, /const \[distractions,setDistractions\]=useState\(\['','',''\]\)/);

  assert.doesNotMatch(day, /localStorage|sessionStorage|indexedDB|createWebVaultTextPort|saveEncryptedVaultEntry/);
  assert.match(day, /fechar ou recarregar a página pode apagá-los sem recuperação/i);
  assert.match(day, /não há salvamento nem sincronização/i);
});

test('Day 001 completion sends only the distraction count, never private prose', () => {
  const seal = between(day, 'async function seal(){', 'return <div');
  assert.match(seal, /environmentDistractionsCount:distractionCount/);
  assert.match(seal, /soulMirror:\{\}/);
  assert.doesNotMatch(seal, /\bintention\s*:|\bmirror\s*:|\bdistractions\s*:/i);
  assert.match(seal, /setIntention\(''\)/);
  assert.match(seal, /setMirror\(''\)/);
  assert.match(seal, /setDistractions\(\['','',''\]\)/);
});

test('typed evidence contract has no free-text reflection or distraction fields', () => {
  assert.match(contract, /environmentDistractionsCount: number/);
  assert.match(contract, /environment_distractions_count: number/);
  assert.doesNotMatch(contract, /\bintention\??\s*:|\bmirror\??\s*:|\bdistractions\??\s*:/i);
  assert.match(client, /buildDay001EvidenceV2\(input\.evidence\)/);
  assert.match(client, /metrics: asJson\(metrics\)/);
  assert.match(client, /evidence: asJson\(evidence\)/);
});

console.log('day001-privacy-boundary: static privacy assertions registered');
