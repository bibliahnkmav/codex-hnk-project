import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const configPath = fileURLToPath(new URL('./vercel.json', import.meta.url));
const config = JSON.parse(readFileSync(configPath, 'utf8'));

function configuredHeaders() {
  return config.headers.flatMap((rule) => rule.headers ?? []);
}

test('Vercel applies the baseline security headers to every Web path', () => {
  assert.ok(Array.isArray(config.headers), 'vercel.json must declare headers');
  assert.ok(
    config.headers.some((rule) => rule.source === '/(.*)'),
    'a global /(.*) header rule must remain configured',
  );

  const headers = new Map(configuredHeaders().map(({ key, value }) => [key.toLowerCase(), value]));

  assert.equal(headers.get('strict-transport-security'), 'max-age=31536000');
  assert.equal(headers.get('x-content-type-options'), 'nosniff');
  assert.equal(headers.get('x-frame-options'), 'DENY');
  assert.equal(headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
});

test('the baseline does not silently claim a Content Security Policy', () => {
  const headers = configuredHeaders();
  assert.equal(
    headers.some(({ key }) => key.toLowerCase() === 'content-security-policy'),
    false,
    'CSP requires a separate resource inventory and browser validation before activation',
  );
});
