import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

import type { Locator, Page } from '@playwright/test';

const panelBox = async (locator: Locator, index: number) => {
  const box = await locator.nth(index).boundingBox();
  if (!box) throw new Error(`面板 ${index} 不可见`);
  return box;
};

const panelWidth = async (page: Page, root: string, index: number): Promise<number> =>
  Math.round((await panelBox(page.locator(`${root} .u-splitter__panel`), index)).width);

const panelHeight = async (page: Page, root: string, index: number): Promise<number> =>
  Math.round((await panelBox(page.locator(`${root} .u-splitter__panel`), index)).height);

test('splitter：指针拖拽与最小/最大约束', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');
  await expect(page.locator('#app .u-splitter')).toBeVisible();

  const divider = page.locator('#app .u-splitter__divider').first();
  const initialA = await panelWidth(page, '#app', 0);

  await divider.evaluate((element) => {
    const base = {
      bubbles: true,
      cancelable: true,
      pointerId: 77,
      isPrimary: true,
      clientX: 100,
      clientY: 100,
      button: 0,
    };
    element.dispatchEvent(new PointerEvent('pointermove', { ...base, buttons: 0 }));
    element.dispatchEvent(new PointerEvent('pointerup', { ...base, buttons: 0 }));
    element.dispatchEvent(new PointerEvent('pointerdown', { ...base, buttons: 1 }));
    element.dispatchEvent(new PointerEvent('pointermove', { ...base, buttons: 1, clientX: 120 }));
    element.dispatchEvent(new PointerEvent('pointerup', { ...base, buttons: 0 }));
  });
  const syntheticA = await panelWidth(page, '#app', 0);
  expect(syntheticA).toBeGreaterThan(initialA);

  const box = await divider.boundingBox();
  if (!box) throw new Error('分割条不可见');
  const y = box.y + box.height / 2;
  const startX = box.x + box.width / 2;
  await page.mouse.move(startX, y);
  await page.mouse.down();
  await page.mouse.move(startX + 30, y, { steps: 4 });
  await page.mouse.up();
  const draggedA = await panelWidth(page, '#app', 0);
  expect(draggedA - syntheticA).toBeGreaterThanOrEqual(28);
  expect(draggedA - syntheticA).toBeLessThanOrEqual(34);

  const minBox = await divider.boundingBox();
  if (!minBox) throw new Error('分割条不可见');
  await page.mouse.move(minBox.x + minBox.width / 2, minBox.y + minBox.height / 2);
  await page.mouse.down();
  await page.mouse.move(0, minBox.y + minBox.height / 2, { steps: 6 });
  await page.mouse.up();
  const minA = await panelWidth(page, '#app', 0);
  expect(minA).toBeGreaterThanOrEqual(119);
  expect(minA).toBeLessThanOrEqual(121);

  const viewport = page.viewportSize();
  if (!viewport) throw new Error('缺少视口尺寸');
  const maxBox = await divider.boundingBox();
  if (!maxBox) throw new Error('分割条不可见');
  await page.mouse.move(maxBox.x + maxBox.width / 2, maxBox.y + maxBox.height / 2);
  await page.mouse.down();
  await page.mouse.move(viewport.width - 20, maxBox.y + maxBox.height / 2, { steps: 6 });
  await page.mouse.up();
  const maxB = await panelWidth(page, '#app', 1);
  expect(maxB).toBeGreaterThanOrEqual(159);
  expect(maxB).toBeLessThanOrEqual(161);

  await captureStep(page, testInfo, '02-pointer', {
    selector: '#app .u-splitter',
    kind: 'after',
  });
  expect(errors).toEqual([]);
});

test('splitter：键盘方向键、Home/End 与禁用分割条', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');
  await expect(page.locator('#app .u-splitter')).toBeVisible();

  const divider = page.locator('#app .u-splitter__divider').first();
  await divider.focus();
  const startA = await panelWidth(page, '#app', 0);

  await page.keyboard.press('ArrowRight');
  const afterRight = await panelWidth(page, '#app', 0);
  expect(afterRight - startA).toBeGreaterThanOrEqual(15);
  expect(afterRight - startA).toBeLessThanOrEqual(17);

  await page.keyboard.press('Shift+ArrowRight');
  const afterShift = await panelWidth(page, '#app', 0);
  expect(afterShift - afterRight).toBeGreaterThanOrEqual(47);
  expect(afterShift - afterRight).toBeLessThanOrEqual(49);

  await page.keyboard.press('ArrowLeft');
  const afterLeft = await panelWidth(page, '#app', 0);
  expect(afterShift - afterLeft).toBeGreaterThanOrEqual(15);
  expect(afterShift - afterLeft).toBeLessThanOrEqual(17);

  await page.keyboard.press('End');
  const endA = await panelWidth(page, '#app', 0);
  const endB = await panelWidth(page, '#app', 1);
  expect(endA).toBeGreaterThan(afterLeft);
  expect(endB).toBeGreaterThanOrEqual(159);
  expect(endB).toBeLessThanOrEqual(161);

  await page.keyboard.press('Home');
  const homeA = await panelWidth(page, '#app', 0);
  expect(homeA).toBeGreaterThanOrEqual(119);
  expect(homeA).toBeLessThanOrEqual(121);

  const widthsBeforeDisabled = [
    await panelWidth(page, '#app', 0),
    await panelWidth(page, '#app', 1),
  ];
  await page
    .locator('#app .u-splitter__divider')
    .nth(1)
    .evaluate((element) => {
      element.dispatchEvent(
        new KeyboardEvent('keydown', {
          bubbles: true,
          cancelable: true,
          key: 'ArrowRight',
        }),
      );
    });
  expect(await panelWidth(page, '#app', 0)).toBe(widthsBeforeDisabled[0]);
  expect(await panelWidth(page, '#app', 1)).toBe(widthsBeforeDisabled[1]);
  await captureStep(page, testInfo, '03-keyboard', {
    selector: '#app .u-splitter',
    kind: 'after',
  });
  expect(errors).toEqual([]);
});

test('splitter：纵向拖拽与键盘调整', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');
  const vertical = page.locator('#vertical .u-splitter');
  await expect(vertical).toBeVisible();
  const divider = vertical.locator('.u-splitter__divider');
  await expect(divider).toHaveAttribute('aria-orientation', 'horizontal');
  await divider.focus();

  const startHeight = await panelHeight(page, '#vertical', 0);
  await page.keyboard.press('ArrowDown');
  const afterDown = await panelHeight(page, '#vertical', 0);
  expect(afterDown - startHeight).toBeGreaterThanOrEqual(15);
  expect(afterDown - startHeight).toBeLessThanOrEqual(17);

  await page.keyboard.press('ArrowUp');
  const afterUp = await panelHeight(page, '#vertical', 0);
  expect(afterDown - afterUp).toBeGreaterThanOrEqual(15);
  expect(afterDown - afterUp).toBeLessThanOrEqual(17);

  await page.keyboard.press('Home');
  const beforeShift = await panelHeight(page, '#vertical', 0);
  expect(beforeShift).toBeGreaterThanOrEqual(63);
  expect(beforeShift).toBeLessThanOrEqual(65);

  await page.keyboard.press('Shift+ArrowDown');
  const afterShiftDown = await panelHeight(page, '#vertical', 0);
  expect(afterShiftDown - beforeShift).toBeGreaterThanOrEqual(47);
  expect(afterShiftDown - beforeShift).toBeLessThanOrEqual(49);

  await page.keyboard.press('End');
  const endB = await panelHeight(page, '#vertical', 1);
  expect(endB).toBeGreaterThanOrEqual(119);
  expect(endB).toBeLessThanOrEqual(121);

  await page.keyboard.press('Home');
  const homeA = await panelHeight(page, '#vertical', 0);
  expect(homeA).toBeGreaterThanOrEqual(63);
  expect(homeA).toBeLessThanOrEqual(65);

  const box = await divider.boundingBox();
  if (!box) throw new Error('纵向分割条不可见');
  const x = box.x + box.width / 2;
  const startY = box.y + box.height / 2;
  await page.mouse.move(x, startY);
  await page.mouse.down();
  await page.mouse.move(x, startY + 30, { steps: 4 });
  await page.mouse.up();
  const draggedA = await panelHeight(page, '#vertical', 0);
  expect(draggedA - homeA).toBeGreaterThanOrEqual(28);
  expect(draggedA - homeA).toBeLessThanOrEqual(34);
  await vertical.scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '04-vertical', {
    selector: '#vertical .u-splitter',
    kind: 'after',
  });
  expect(errors).toEqual([]);
});

test('splitter：max 约束、resize 事件与动态移除面板', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');
  const section = page.locator('#splitter-coverage');
  await expect(section.locator('.u-splitter')).toBeVisible();
  await expect(section.locator('.u-splitter__panel')).toHaveCount(3);

  const divider = section.locator('.u-splitter__divider').first();
  await divider.focus();
  await page.keyboard.press('ArrowRight');
  await expect(section.locator('.coverage-resize')).toHaveText(/^0:\d+,\d+,120$/);

  await page.keyboard.press('End');
  const endA = await panelWidth(page, '#splitter-coverage', 0);
  const endB = await panelWidth(page, '#splitter-coverage', 1);
  expect(endA).toBeGreaterThanOrEqual(255);
  expect(endA).toBeLessThanOrEqual(260);
  expect(endB).toBeGreaterThanOrEqual(99);
  expect(endB).toBeLessThanOrEqual(101);
  await expect(section.locator('.coverage-resize')).toHaveText(/^0:\d+,\d+,120$/);

  await page.keyboard.press('Home');
  const homeA = await panelWidth(page, '#splitter-coverage', 0);
  const homeB = await panelWidth(page, '#splitter-coverage', 1);
  expect(homeA).toBeGreaterThanOrEqual(117);
  expect(homeA).toBeLessThanOrEqual(119);
  expect(homeB).toBeGreaterThanOrEqual(239);
  expect(homeB).toBeLessThanOrEqual(241);

  await section.locator('#splitter-toggle-third').click();
  await expect(section.locator('.u-splitter__panel')).toHaveCount(2);
  await expect(section.locator('.u-splitter__divider')).toHaveCount(1);
  await section.locator('#splitter-toggle-third').click();
  await expect(section.locator('.u-splitter__panel')).toHaveCount(3);
  await expect(section.locator('.u-splitter__divider')).toHaveCount(2);
  await section.scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '05-max', {
    selector: '#splitter-coverage .u-splitter',
    kind: 'after',
  });
  expect(errors).toEqual([]);
});
