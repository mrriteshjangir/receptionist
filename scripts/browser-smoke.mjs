import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { setTimeout as wait } from 'node:timers/promises';

const server = spawn('npm', ['start', '--', '--hostname', '127.0.0.1'], { stdio: 'inherit' });
let browser;
try {
  let ready = false;
  for (let i = 0; i < 60; i++) {
    try { const response = await fetch('http://127.0.0.1:3000'); if (response.ok) { ready = true; break; } } catch {}
    await wait(1000);
  }
  assert.ok(ready, 'Production server did not start');
  browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('http://127.0.0.1:3000/dashboard');
  await page.locator('main h1').waitFor();
  await page.goto('http://127.0.0.1:3000/dashboard/patients');
  await page.getByRole('button', { name: '+ Add New Patient', exact: true }).click();
  for (const [name, value] of Object.entries({name:'Cleanup Smoke Example',age:'30',mobile:'9000000000',address:'Example Road',city:'Example City',state:'Example State'})) {
    await page.locator('input[name="'+name+'"]').fill(value);
  }
  await page.getByRole('button', { name: 'Register Patient', exact: true }).click();
  await page.getByRole('heading', { name: 'Cleanup Smoke Example', exact: true }).waitFor();
  await page.reload();
  await page.getByRole('heading', { name: 'Cleanup Smoke Example', exact: true }).waitFor();
  await page.getByPlaceholder('Search by name, mobile, or city...').fill('Cleanup Smoke Example');
  assert.equal(await page.locator('main h3').count(), 1);
  assert.deepEqual(errors, [], 'Browser runtime or hydration errors');
  console.log('PASS: dashboard hydration, patient registration, persisted reload and search');
} finally {
  if (browser) await browser.close();
  server.kill('SIGTERM');
}
