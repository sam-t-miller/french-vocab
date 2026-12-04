import { expect, test } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const snapshotDirectory = resolve('visual-snapshots');

test('capture a mobile homepage snapshot', async ({ page }) => {
  await mkdir(snapshotDirectory, { recursive: true });
  await page.goto('/');
  await expect(page.locator('main')).toBeVisible();
  await page.screenshot({ path: resolve(snapshotDirectory, 'homepage-mobile.png'), fullPage: true });
});
