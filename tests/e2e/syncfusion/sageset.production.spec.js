import { test, expect } from '@playwright/test';

test('SageSet production protects the workout calendar behind member authentication @production', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/dashboard/workouts', { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(/\/login(?:\?|$)/);
  await expect(page.locator('body')).toContainText(/Sign in|Log in|Welcome back/i);
  expect(errors).toEqual([]);
});
