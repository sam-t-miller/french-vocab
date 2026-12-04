import { expect, test } from '@playwright/test';

test('tier controls only offer word counts backed by the loaded vocabulary', async ({ page }) => {
  await page.goto('/');

  const tier100 = page.getByRole('button', { name: 'Top 100 words' });
  await expect(tier100).toBeEnabled();
  await expect(tier100).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.count')).toHaveText('100 of 100 available entries in this tier');

  for (const tier of [250, 500, 1000]) {
    const button = page.getByRole('button', { name: `Top ${tier.toLocaleString()} words` });
    await expect(button).toBeDisabled();
    await button.click({ force: true });
    await expect(button).toHaveAttribute('aria-pressed', 'false');
    await expect(page.locator('.count')).toHaveText('100 of 100 available entries in this tier');
  }

  await expect(page.getByRole('status')).toHaveText('Larger tiers unlock when their full vocabulary list is available.');
});
