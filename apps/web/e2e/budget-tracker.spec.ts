import { test, expect } from '@playwright/test';

test.describe('Budget Tracker', () => {
  test('Verify logging and private "Each" budget masking', async ({ browser }) => {
    const contextA = await browser.newContext();
    const contextB = await browser.newContext();

    const pageA = await contextA.newPage();
    const pageB = await contextB.newPage();

    // Login logic for both (mocked by direct navigation to budget page)
    await pageA.goto('/budget');
    await pageB.goto('/budget');

    // Partner A logs a generic expense
    await pageA.click('text="Log Expense"');
    await pageA.fill('input[name="amount"]', '50');
    await pageA.selectOption('select[name="category"]', 'Food');
    await pageA.click('button[type="submit"]');

    // Verify it appears for Partner B with metadata
    await expect(pageB.locator('.expense-item')).toContainText('Logged by Partner A');
    await expect(pageB.locator('.expense-item')).toContainText('$50');

    // Partner A logs a private 'Each' expense
    await pageA.click('text="Log Expense"');
    await pageA.fill('input[name="amount"]', '100');
    await pageA.fill('input[name="description"]', 'Secret Gift');
    await pageA.selectOption('select[name="category"]', 'Each');
    await pageA.click('button[type="submit"]');

    // Verify it is masked for Partner B
    // They should see the total for 'Each' updated but not the itemized details
    await expect(pageB.locator('.expense-list')).not.toContainText('Secret Gift');
    await expect(pageB.locator('.category-each-total')).toContainText('$100');
    await expect(pageB.locator('.category-each-details')).toContainText('Private Expense');

    // Verify Partner A can see their own private details
    await expect(pageA.locator('.expense-list')).toContainText('Secret Gift');
  });
});
