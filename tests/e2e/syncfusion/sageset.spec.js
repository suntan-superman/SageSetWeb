import { test, expect } from '@playwright/test';

test('SageSet workout Scheduler renders synthetic plan events and supports navigation and views @smoke', async ({ page }) => {
  const errors = [];
  const consoleErrors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') consoleErrors.push(message.text()); });
  await page.goto('/tests/e2e/syncfusion/sageset-fixture.html', { waitUntil: 'domcontentloaded' });
  const scheduler = page.locator('.e-schedule');
  await expect(scheduler).toBeVisible();
  await expect(scheduler.locator('.e-appointment').filter({ hasText: 'Synthetic Strength Session' })).toBeVisible();
  const firstEvent = scheduler.locator('.e-appointment').filter({ hasText: 'Synthetic Strength Session' });
  await expect(firstEvent).toBeEnabled();
  await firstEvent.click();
  await expect(page.getByRole('heading', { name: 'Day 1' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Synthetic Strength Session' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Print' })).toBeVisible();
  const toolbar = scheduler.locator('.e-toolbar');
  const dateRange = scheduler.locator('.e-date-range');
  const initialRange = await dateRange.innerText();
  await toolbar.getByRole('button', { name: 'Next' }).click();
  await expect(dateRange).not.toHaveText(initialRange);
  await toolbar.getByRole('button', { name: 'Previous' }).click();
  await expect(dateRange).toHaveText(initialRange);
  await toolbar.getByRole('button', { name: 'Next' }).click();
  await expect(dateRange).not.toHaveText(initialRange);
  await toolbar.getByRole('button', { name: 'Today' }).click();
  await expect.poll(() => scheduler.evaluate(element => element.ej2_instances[0].selectedDate.toDateString()))
    .toBe(await page.evaluate(() => new Date().toDateString()));
  await toolbar.getByRole('button', { name: 'Week' }).click();
  await expect(scheduler.locator('.e-week-view')).toBeVisible();
  await toolbar.getByRole('button', { name: 'Agenda' }).click();
  await expect(scheduler.locator('.e-table-wrap.e-agenda-view')).toBeVisible();
  expect(errors).toEqual([]);
  expect(consoleErrors).toEqual([]);
});

test('SageSet workout Scheduler remains usable at a phone viewport @smoke', async ({ page }) => {
  const errors = [];
  const consoleErrors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') consoleErrors.push(message.text()); });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/tests/e2e/syncfusion/sageset-fixture.html', { waitUntil: 'domcontentloaded' });
  const scheduler = page.locator('.e-schedule');
  await expect(scheduler).toBeVisible();
  await expect(scheduler.locator('.e-appointment').filter({ hasText: 'Synthetic Strength Session' })).toBeVisible();
  await scheduler.locator('.e-toolbar').getByRole('button', { name: 'Agenda' }).click();
  await expect(scheduler.locator('.e-table-wrap.e-agenda-view')).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
  expect(errors).toEqual([]);
  expect(consoleErrors).toEqual([]);
});




