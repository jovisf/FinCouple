import { test, expect } from '@playwright/test';

test.describe('Budget Tracker', () => {
  test('Verify logging and private "Each" budget masking', async ({ page }) => {
    // Go to home
    await page.goto('/');

    // Enter Dashboard
    await page.click('text="Enter Shared Portal"');

    // Navigate to budget tab
    await page.click('text="Budget Tracker"');

    // Partner A (Maria by default) logs a generic expense
    await page.fill('input[placeholder="e.g. Uber, Pão de Açúcar"]', 'Test Grocery');
    await page.fill('input[type="number"]', '50');
    await page.selectOption('select', 'Food');
    await page.click('button:has-text("Log Expense")');

    // Verify it appears in the table
    await expect(page.locator('table')).toContainText('Test Grocery');
    await expect(page.locator('table')).toContainText('R$50,00');

    // Log a private 'Each' expense
    await page.fill('input[placeholder="e.g. Uber, Pão de Açúcar"]', 'Secret Gift');
    await page.fill('input[type="number"]', '100');
    await page.selectOption('select', 'Each');
    // Click private toggle
    await page.click('input[type="checkbox"]');
    await page.click('button:has-text("Log Expense")');

    // Verify it is visible for current user (Maria)
    await expect(page.locator('table')).toContainText('Secret Gift');
    
    // Switch user to Pedro
    // The user switcher is on the Dashboard tab
    await page.click('text="Dashboard"');
    await page.click('button:has-text("Pedro (Partner)")');
    
    // Navigate back to budget tab
    await page.click('text="Budget Tracker"');
    
    // Verify it is masked for Pedro
    await expect(page.locator('table')).not.toContainText('Secret Gift');
    await expect(page.locator('table')).toContainText("Private 'Maria' Allowance Item");
  });
});
