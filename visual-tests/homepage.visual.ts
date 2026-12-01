import { expect, test } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const snapshotDirectory = resolve('visual-snapshots');

test('capture desktop and mobile homepage snapshots', async ({ page }) => {
  await mkdir(snapshotDirectory, { recursive: true });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Hello, world.' })).toBeVisible();
  await page.screenshot({ path: resolve(snapshotDirectory, 'homepage-desktop.png'), fullPage: true });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: resolve(snapshotDirectory, 'homepage-mobile.png'), fullPage: true });
});
