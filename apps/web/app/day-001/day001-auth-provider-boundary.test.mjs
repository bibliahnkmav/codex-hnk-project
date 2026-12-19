import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const layout = read('../layout.tsx');
const dayPage = read('./page.tsx');
const runtimeAlias = read('../_runtime/WebHnkRuntime.tsx');

test('Web app owns one root Supabase runtime provider', () => {
  assert.match(layout, /<WebHnkRuntimeProvider>/);
  assert.equal((layout.match(/<WebHnkRuntimeProvider>/g) ?? []).length, 1);
  assert.match(runtimeAlias, /WebDay001RuntimeProvider as WebHnkRuntimeProvider/);
});

test('Day 001 consumes the root runtime and does not instantiate a nested provider', () => {
  assert.match(dayPage, /import \{ WebAtriumBoundary \} from '\.\/WebDay001Runtime'/);
  assert.doesNotMatch(dayPage, /WebDay001RuntimeProvider/);
  assert.doesNotMatch(dayPage, /<WebDay001RuntimeProvider>/);
  assert.match(dayPage, /<WebAtriumBoundary>/);
});
