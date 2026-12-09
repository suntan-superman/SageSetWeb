import { test, expect } from '@playwright/test';

test('SageSet workout Scheduler renders synthetic plan events and supports navigation and views @smoke', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/tests/e2e/syncfusion/sageset-fixture.html', { waitUntil: 'domcontentloaded' });
  const scheduler = page.locator('.e-schedule');
  await expect(scheduler).toBeVisible();
  await expect(scheduler.locator('.e-appointment').filter({ hasText: 'Synthetic Strength Session' })).toBeVisible();
  const firstEvent = scheduler.locator('.e-appointment').filter({ hasText: 'Synthetic Strength Session' });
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
  await toolbar.getByRole('button', { name: 'Week' }).click();
  await expect(scheduler.locator('.e-week-view')).toBeVisible();
  await toolbar.getByRole('button', { name: 'Agenda' }).click();
  await expect(scheduler.locator('.e-table-wrap.e-agenda-view')).toBeVisible();
  expect(errors).toEqual([]);
});




