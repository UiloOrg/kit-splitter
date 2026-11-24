import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('splitter：两个面板与分隔条渲染', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');

  await expect(page.locator('.u-splitter')).toBeVisible();
  await expect(page.locator('.u-splitter__panel')).toHaveCount(2);
  await expect(page.locator('.u-splitter__divider')).toHaveCount(1);
  await expect(page.locator('.u-splitter__divider')).toHaveAttribute('role', 'separator');
  await captureStep(page, testInfo, '01-entry');
  expect(errors).toEqual([]);
});
