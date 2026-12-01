import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('splitter：面板、分割条与不可调整面板', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');

  await expect(page.locator('.u-splitter')).toBeVisible();
  await expect(page.locator('.u-splitter__panel')).toHaveCount(3);
  const dividers = page.locator('.u-splitter__divider');
  await expect(dividers).toHaveCount(2);
  await expect(dividers.nth(0)).toHaveAttribute('role', 'separator');
  await expect(dividers.nth(0)).toHaveAttribute('tabindex', '0');
  await expect(dividers.nth(1)).toHaveAttribute('aria-disabled', 'true');
  await expect(dividers.nth(1)).toHaveAttribute('tabindex', '-1');
  await captureStep(page, testInfo, '01-entry');
  expect(errors).toEqual([]);
});
