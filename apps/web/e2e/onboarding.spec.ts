import { test, expect } from '@playwright/test';

test.describe('Onboarding Flow', () => {
  test('Partner A invites Partner B, reconciles fixed expenses and resolves conflict', async ({ browser }) => {
    // We create two browser contexts for Partner A and Partner B
    const contextA = await browser.newContext();
    const contextB = await browser.newContext();

    const pageA = await contextA.newPage();
    const pageB = await contextB.newPage();

    // Partner A registers and creates a couple account
    await pageA.goto('/register');
    await pageA.fill('[name="name"]', 'Partner A');
    await pageA.click('button[type="submit"]');

    // Generate invite link
    await pageA.click('text="Invite Partner"');
    const inviteLink = await pageA.inputValue('#invite-link-input');

    // Partner B opens invite link
    await pageB.goto(inviteLink);
    await pageB.fill('[name="name"]', 'Partner B');
    await pageB.click('button[type="submit"]');

    // Both partners independently fill in fixed expenses
    await pageA.fill('[name="fixed-expenses-total"]', '3000');
    await pageA.click('text="Submit Expenses"');

    await pageB.fill('[name="fixed-expenses-total"]', '3500'); // Conflicting amount
    await pageB.click('text="Submit Expenses"');

    // Validate the neutral conflict banner appears on both sides
    await expect(pageA.locator('.conflict-banner')).toBeVisible();
    await expect(pageA.locator('.conflict-banner')).toContainText('You and your partner entered different fixed expenses');
    
    await expect(pageB.locator('.conflict-banner')).toBeVisible();
    await expect(pageB.locator('.conflict-banner')).toContainText('You and your partner entered different fixed expenses');

    // Resolve conflict
    await pageA.fill('[name="resolved-expenses"]', '3250');
    await pageA.click('text="Resolve Conflict"');
    
    // Check if resolved state updates
    await expect(pageA.locator('text="Conflict Resolved"')).toBeVisible();
    await expect(pageB.locator('text="Conflict Resolved"')).toBeVisible();
  });
});
