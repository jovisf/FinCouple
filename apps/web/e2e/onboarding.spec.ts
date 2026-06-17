import { test, expect } from '@playwright/test';

test.describe('Dashboard and Navigation', () => {
  test('Verify dashboard KPIs and tab switching', async ({ page }) => {
    await page.goto('/');

    // Check if Finny is visible on the home page
    await expect(page.locator('text=Finny the Guardian')).toBeVisible();

    // Click CTA to navigate to /dashboard
    await page.click('text="Enter Shared Portal"');

    // Check KPIs on dashboard
    await expect(page.locator('text=Emergency Fund')).toBeVisible();
    await expect(page.locator('text=Budget Adherence')).toBeVisible();
    await expect(page.locator('text=Goal Countdown')).toBeVisible();

    // Switch to Goal Tracker
    await page.click('text="Goal Tracker"');
    await expect(page.locator('text=Goal Scenario Simulator')).toBeVisible();

    // Switch to Monthly Review
    await page.click('text="Monthly Review"');
    await expect(page.locator('text=Monthly Review Ritual')).toBeVisible();

    // Switch to Impulse Control
    await page.click('text="Impulse Control"');
    await expect(page.locator('text=Impulse Savings Pool')).toBeVisible();
  });

  test('Verify duplicate detection in Budget Tracker', async ({ page }) => {
    await page.goto('/');
    
    // Navigate to dashboard
    await page.click('text="Enter Shared Portal"');
    await page.click('text="Budget Tracker"');

    // Log an expense
    await page.fill('input[placeholder="e.g. Uber, Pão de Açúcar"]', 'Duplicate Test');
    await page.fill('input[type="number"]', '100');
    await page.click('button:has-text("Log Expense")');

    // Try to log the same expense again
    await page.fill('input[placeholder="e.g. Uber, Pão de Açúcar"]', 'Duplicate Test');
    await page.fill('input[type="number"]', '100');

    // Check if duplicate alert appears
    await expect(page.locator('text=Possible Duplicate!')).toBeVisible();
    await expect(page.locator('text=An expense of R$100 at "Duplicate Test" has already been logged')).toBeVisible();
  });
});
