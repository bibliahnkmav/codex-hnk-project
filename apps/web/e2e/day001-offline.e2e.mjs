import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const baseUrl = process.env.DAY001_E2E_BASE_URL ?? 'http://127.0.0.1:3000/day-001';

async function withPage(run) {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  try {
    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    await run(page);
  } finally {
    await browser.close();
  }
}

test('Day 001 opens the real production page in offline/demo mode without requesting credentials', async () => {
  await withPage(async (page) => {
    await page.getByRole('heading', { name: 'A Coroa antes da forma.' }).waitFor();
    await page.getByText('OFFLINE / DEMO', { exact: true }).waitFor();
    assert.equal(await page.locator('input[type="password"]').count(), 0);
    assert.equal(await page.getByRole('button', { name: 'ABRIR O PRIMEIRO LIMIAR' }).isEnabled(), true);
  });
});

test('Day 001 preserves the authenticated canonical-practice gate while offline', async () => {
  await withPage(async (page) => {
    await page.getByRole('button', { name: 'ABRIR O PRIMEIRO LIMIAR' }).click();
    await page.getByRole('button', { name: /Tenho uma referência clara/ }).click();
    await page.getByRole('button', { name: 'ATRAVESSAR' }).click();

    await page.getByRole('heading', { name: 'O ponto anterior à forma.' }).waitFor();
    await page.getByText('OFFLINE / DEMO', { exact: true }).waitFor();

    const practiceGate = page.getByRole('button', { name: 'PRÁTICA CANÔNICA EXIGE LOGIN' });
    await practiceGate.waitFor();
    assert.equal(await practiceGate.isDisabled(), true);
    assert.equal(await page.getByRole('button', { name: 'ENTRAR EM JACHIN' }).count(), 0);
  });
});
