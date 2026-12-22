import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createStaticServer } from './serve-static.mjs';

async function withServer(root, basePath, run) {
  const server = createStaticServer({ root, basePath });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  try {
    const address = server.address();
    await run('http://127.0.0.1:' + address.port);
  } finally {
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  }
}

test('serves static export routes with or without trailing slash', async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'hnk-static-'));
  try {
    await mkdir(path.join(root, 'day-001'), { recursive: true });
    await writeFile(path.join(root, 'day-001', 'index.html'), '<h1>Day 001</h1>');
    await withServer(root, '', async base => {
      for (const route of ['/day-001', '/day-001/']) {
        const response = await fetch(base + route);
        assert.equal(response.status, 200);
        assert.match(await response.text(), /Day 001/);
      }
    });
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('honors a configured basePath and rejects paths outside it', async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'hnk-static-base-'));
  try {
    await mkdir(path.join(root, 'day-001'), { recursive: true });
    await writeFile(path.join(root, 'day-001', 'index.html'), '<h1>Base path</h1>');
    await withServer(root, '/codex', async base => {
      const response = await fetch(base + '/codex/day-001/');
      assert.equal(response.status, 200);
      assert.match(await response.text(), /Base path/);
      assert.equal((await fetch(base + '/day-001/')).status, 404);
    });
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('serves HEAD without a response body and rejects traversal', async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'hnk-static-safe-'));
  try {
    await writeFile(path.join(root, 'index.html'), '<h1>Home</h1>');
    await withServer(root, '', async base => {
      const head = await fetch(base + '/', { method: 'HEAD' });
      assert.equal(head.status, 200);
      assert.equal(await head.text(), '');
      assert.equal((await fetch(base + '/%2e%2e/etc/passwd')).status, 404);
    });
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
