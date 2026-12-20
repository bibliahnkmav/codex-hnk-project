import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const mobile = await readFile(new URL('./Day001GoldenV2Mobile.tsx', import.meta.url), 'utf8');
const web = await readFile(new URL('../../../../web/app/day-001/Day001GoldenV2Web.tsx', import.meta.url), 'utf8');

function sealGate(source) {
  const match = source.match(/const canSeal\s*=\s*Boolean\(([^;]*?)\);/s);
  assert.ok(match, 'canSeal gate must exist');
  return match[1].replace(/\s+/g, '');
}

test('Day 001 mobile never persists private reflection to the remote Vault', () => {
  assert.doesNotMatch(mobile, /saveEncryptedVaultEntry|encryptVaultText|vaultEntryRef|localRecordHash/);
  assert.match(mobile, /soulMirror:\s*\{\s*\}/);
});

test('Day 001 reflection is optional and explicitly ephemeral on mobile', () => {
  const gate = sealGate(mobile);
  assert.doesNotMatch(gate, /mirror\.trim|intention\.trim/);
  assert.match(mobile, /Reflexão opcional e temporária/);
  assert.match(mobile, /Não são cifrados, salvos ou enviados ao servidor/);
  assert.match(mobile, /pode apagá-los sem recuperação/);
});

test('Day 001 mobile and web use the same completion requirements', () => {
  const mobileGate = sealGate(mobile);
  const webGate = sealGate(web);
  for (const requirement of [
    'toneStarted',
    'returns.jachin',
    'returns.boaz',
    'returns.middle',
    'durations.jachin>0',
    'durations.boaz>0',
    'durations.middle>0',
    'distractionCount>=3',
    'voluntary',
  ]) {
    assert.ok(mobileGate.includes(requirement), 'mobile gate missing ' + requirement);
    assert.ok(webGate.includes(requirement), 'web gate missing ' + requirement);
  }
  assert.match(mobileGate, /live/);
  assert.match(webGate, /live/);
  assert.doesNotMatch(mobileGate, /mirror\.trim/);
  assert.doesNotMatch(webGate, /mirror\.trim/);
});


test('Day 001 mobile presents every canonical block in Web sequence', () => {
  for (const field of [
    'day.jachinDoctrine', 'day.jachinKavanah', 'day.jachinOrdalia',
    'day.boazDoctrine', 'day.boazKavanah', 'day.boazOrdalia',
    'day.middleDoctrine', 'day.middleKavanah', 'day.middleOrdalia',
  ]) assert.ok(mobile.includes(field), 'mobile presentation missing ' + field);
  assert.match(mobile, /Ordália · Reconciliação editorial/);
});

test('Day 001 mobile source status does not equate authenticated session with canonical verification', () => {
  assert.match(mobile, /getDay001SourceLabel\(live, day\.source, canonicalVerified\)/);
  assert.doesNotMatch(mobile, /CANON LIVE/);
});

test('Day 001 mobile anchor copy makes no future-use promise', () => {
  assert.match(mobile, /Esta escolha permanece local e não altera XP, Grade, protocolo, atributo ou acesso/);
  assert.doesNotMatch(mobile, /mediação futura/);
});
