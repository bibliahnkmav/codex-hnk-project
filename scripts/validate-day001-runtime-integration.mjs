import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const exists = (file) => fs.existsSync(path.join(root, file));
const fail = (message) => { console.error(`DAY001 RUNTIME FAIL: ${message}`); process.exit(1); };
const requireText = (source, needle, label) => { if (!source.includes(needle)) fail(`${label}: missing ${needle}`); };
const forbidText = (source, needle, label) => { if (source.includes(needle)) fail(`${label}: forbidden ${needle}`); };

const files = [
  'apps/web/app/day-001/page.tsx',
  'apps/web/app/day-001/Day001GoldenV2Web.tsx',
  'apps/web/app/day-001/day001-golden-v2.module.css',
  'apps/mobile/src/features/kether/Day001GoldenV2Mobile.tsx',
  'apps/mobile/src/features/kether/Day001LiveVerticalSlice.tsx',
  'packages/supabase-client/src/day001-v2.ts',
  'packages/practice-contract/src/day001.ts',
  'packages/completion-contract/src/day001.ts',
  'packages/ritual-tone/src/index.ts',
  'docs/experience/kether/day-001/day-001.quest.json',
  'docs/experience/kether/day-001/day-001.audio.manifest.json',
];
for (const file of files) if (!exists(file)) fail(`missing file ${file}`);

const page = read(files[0]);
const web = read(files[1]);
const mobile = read(files[3]);
const mobileEntry = read(files[4]);
const adapter = read(files[5]);
const practice = read(files[6]);
const completion = read(files[7]);
const tone = read(files[8]);
const quest = JSON.parse(read(files[9]));
const audio = JSON.parse(read(files[10]));
const mobilePackage = JSON.parse(read('apps/mobile/package.json'));
const supabaseIndex = read('packages/supabase-client/src/index.ts');

requireText(page, 'Day001GoldenV2Web', 'web entrypoint');
forbidText(page, 'Day001ImmersiveExperience', 'web entrypoint');
requireText(mobileEntry, 'Day001GoldenV2Mobile', 'mobile entrypoint');
forbidText(mobileEntry, 'Day001ImmersiveMobileVerticalSlice', 'mobile entrypoint');

for (const source of [web, mobile]) {
  requireText(source, 'sealDay001V2', 'active runtime');
  requireText(source, 'startDay001PracticeSessionV2', 'active runtime');
  requireText(source, 'toneStarted', '528 evidence gate');
  requireText(source, 'ReturnGate', 'return gate');
  requireText(source, 'safetyStop', 'safety stop');
  if (!/\bvoiceRecorded\s*:\s*false\b/.test(source)) fail('voice privacy default: voiceRecorded must default to false');
  forbidText(source, 'completeCodexDay(', 'legacy completion path');
  forbidText(source, 'savePracticeRecord(', 'legacy practice evidence path');
}

requireText(web, 'source_sha,status', 'web canon verification');
if (!/data\.source_sha\s*!==\s*DAY001_CANON_SOURCE_SHA/.test(web)) fail('web canon verification: missing source SHA comparison');
requireText(web, 'new AudioContext()', 'web 528 synthesis');
if (!/source\.frequency\.value\s*=\s*528/.test(web)) fail('web 528 synthesis: missing 528 Hz oscillator frequency');
if (!/environmentDistractionsCount\s*:\s*distractionCount/.test(web)) fail('web privacy boundary: missing structured distraction count');
forbidText(web, 'distractions:', 'web evidence privacy');
forbidText(web, 'mirror:', 'web evidence privacy');

requireText(mobile, 'createDay001RitualTone528WavBase64', 'mobile 528 synthesis');
forbidText(mobile, 'saveEncryptedVaultEntry', 'mobile private reflection persistence');
forbidText(mobile, 'encryptVaultText', 'mobile private reflection persistence');
forbidText(mobile, 'vaultEntryRef', 'mobile private reflection evidence');
forbidText(mobile, 'localRecordHash', 'mobile private reflection evidence');
requireText(mobile, 'soulMirror: {},', 'mobile empty private reflection receipt');
requireText(mobile, 'Reflexão opcional e temporária', 'mobile ephemeral reflection warning');
requireText(mobile, 'Não são cifrados, salvos ou enviados ao servidor', 'mobile ephemeral reflection warning');

const extractSealGate = (source, label) => {
  const match = source.match(/const canSeal\\s*=\\s*Boolean\\(([^;]*?)\\);/s);
  if (!match) fail(`${label}: missing canSeal gate`);
  return match[1].replace(/\\s+/g, '');
};
const webSealGate = extractSealGate(web, 'web completion gate');
const mobileSealGate = extractSealGate(mobile, 'mobile completion gate');
for (const requirement of [
  'live',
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
  if (!webSealGate.includes(requirement)) fail(`web completion gate: missing ${requirement}`);
  if (!mobileSealGate.includes(requirement)) fail(`mobile completion gate: missing ${requirement}`);
}
if (/mirror\\.trim|intention\\.trim/.test(mobileSealGate)) fail('mobile completion gate: private reflection must be optional');

requireText(adapter, "mode: 'first_completion'", 'practice session v2');
requireText(adapter, 'client.rpc.bind(client)', 'completion rpc v2 binding');
if (!/rpc\(\s*['"]complete_codex_day_v2['"]/.test(adapter)) fail('completion rpc v2: missing complete_codex_day_v2 invocation');
requireText(adapter, 'buildDay001EvidenceV2', 'evidence v2 adapter');
requireText(adapter, 'buildDay001CompletionRequest', 'completion contract adapter');
requireText(adapter, 'createDay001ClientCompletionId', 'completion idempotency');
requireText(supabaseIndex, "export * from './day001-v2';", 'supabase client exports');

requireText(practice, 'ritual_tone_528', 'practice contract');
requireText(practice, 'voluntary_completion_confirmed: true', 'practice contract');
requireText(completion, 'HNK-KETHER-D001-COMP-V2', 'completion contract');
requireText(tone, '528', 'ritual tone package');

if (mobilePackage.dependencies?.['@hnk/ritual-tone'] !== 'workspace:*') fail('mobile missing @hnk/ritual-tone workspace dependency');
if (!mobilePackage.dependencies?.['expo-audio']) fail('mobile missing expo-audio dependency');

if (quest.id !== 'HNK-KETHER-D001-V2') fail('quest id drift');
if (quest.canonical?.source_sha !== '6d307a90f1cba1d59d8a3ea092dfe0c8a87ed366') fail('quest canonical SHA drift');
const requiredPhases = ['jachin_practice','ritual_tone_528','jachin_return','boaz_practice','boaz_return','middle_voice_practice','middle_return','soul_mirror','completion'];
const phaseIds = new Set(quest.phases?.map((phase) => phase.id));
for (const id of requiredPhases) if (!phaseIds.has(id)) fail(`quest missing required phase ${id}`);

const ritual528 = audio.profiles?.ritual_528;
if (ritual528?.frequency_hz !== 528 || ritual528?.required_for_completion !== true || ritual528?.autoplay !== false || ritual528?.delivery !== 'RUNTIME_SYNTHESIS') {
  fail('528 audio manifest drift');
}
const theta432 = audio.profiles?.theta_432;
if (theta432?.required_for_completion !== false || theta432?.status !== 'EXPERIMENTAL' || theta432?.production_enabled !== false || theta432?.included_in_release_payload !== false) {
  fail('Theta/432 pending contract drift');
}

console.log('DAY001 RUNTIME PASS: Web/Mobile active on V2 completion + evidence + 528 + privacy/safety gates');
