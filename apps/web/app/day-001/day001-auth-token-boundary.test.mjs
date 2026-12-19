import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const webRuntime = read('./WebDay001Runtime.tsx');
const mobileAuth = read('../../../../apps/mobile/src/features/auth/AuthContext.tsx');
const mobileSnapshot = read('../../../../apps/mobile/src/features/kether/day001-data.ts');
const mobileGolden = read('../../../../apps/mobile/src/features/kether/Day001GoldenV2Mobile.tsx');
const mobileImmersive = read('../../../../apps/mobile/src/features/kether/Day001ImmersiveMobileVerticalSlice.tsx');

test('Web and Mobile auth contexts do not expose raw access tokens', () => {
  for (const source of [webRuntime, mobileAuth]) {
    assert.doesNotMatch(source, /accessToken:\s*string\s*\|\s*null/);
    assert.doesNotMatch(source, /const \[accessToken,\s*setAccessToken\]/);
    assert.doesNotMatch(source, /setAccessToken\(/);
    assert.doesNotMatch(source, /^\s+accessToken,\s*$/m);
  }
});

test('Mobile canonical snapshot reads through the authenticated Supabase client', () => {
  assert.match(mobileSnapshot, /loadDay001Snapshot\(client\?: HnkSupabaseClient \| null\)/);
  assert.match(mobileSnapshot, /client\s*\.from\('codex_days'\)/);
  assert.doesNotMatch(mobileSnapshot, /Authorization:\s*\x60Bearer/);
  assert.doesNotMatch(mobileSnapshot, /accessToken/);
});

test('Day 001 screens do not consume a public token field', () => {
  for (const source of [mobileGolden, mobileImmersive]) {
    assert.match(source, /loadDay001Snapshot\(auth\.client\)/);
    assert.doesNotMatch(source, /auth\.accessToken/);
  }
});
