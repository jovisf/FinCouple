# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: budget-tracker.spec.ts >> Budget Tracker >> Verify logging and private "Each" budget masking
- Location: e2e/budget-tracker.spec.ts:4:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('button:has-text("Pedro (Partner)")')

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - complementary [ref=e3]:
      - generic [ref=e4]:
        - generic [ref=e5]: FC
        - generic [ref=e6]:
          - heading "FinCouple" [level=1] [ref=e7]
          - paragraph [ref=e8]: Maria & Pedro PWA
      - generic [ref=e9]:
        - img [ref=e11]
        - generic [ref=e14]:
          - generic [ref=e15]: Viewing As
          - generic [ref=e16]: Maria Fernandes
      - navigation [ref=e17]:
        - button "Dashboard" [ref=e18]:
          - img [ref=e19]
          - text: Dashboard
        - button "Budget Tracker" [ref=e24]:
          - img [ref=e25]
          - text: Budget Tracker
        - button "Goal Tracker" [ref=e28]:
          - img [ref=e29]
          - text: Goal Tracker
        - button "Monthly Review" [ref=e33]:
          - img [ref=e34]
          - text: Monthly Review
        - button "Impulse Control 2" [ref=e37]:
          - img [ref=e38]
          - text: Impulse Control
          - generic [ref=e41]: "2"
      - generic [ref=e42]:
        - button "Casal Fernandes Info" [ref=e43]:
          - img [ref=e44]
          - text: Casal Fernandes Info
        - button "Monorepo Presets" [ref=e46]:
          - img [ref=e47]
          - text: Monorepo Presets
    - main [ref=e49]:
      - generic [ref=e50]:
        - generic [ref=e51]:
          - heading "Priority Saving & Investing (Pay Yourself First)" [level=2] [ref=e52]:
            - img [ref=e53]
            - text: Priority Saving & Investing (Pay Yourself First)
          - generic [ref=e55]:
            - generic [ref=e57]:
              - generic [ref=e58]:
                - generic [ref=e59]:
                  - img [ref=e61]
                  - heading "Emergency Fund" [level=3] [ref=e64]
                - paragraph [ref=e65]: Targeting 6 months buffer. Displayed at the top of planning.
              - generic [ref=e66]:
                - paragraph [ref=e67]: Spent / Target
                - paragraph [ref=e68]: R$0 / R$1.500 (mo)
            - generic [ref=e70]:
              - generic [ref=e71]:
                - generic [ref=e72]:
                  - img [ref=e74]
                  - heading "Shared Investment" [level=3] [ref=e77]
                - paragraph [ref=e78]: Long-term wealth building, invested at the start of the month.
              - generic [ref=e79]:
                - paragraph [ref=e80]: Contributed / Budget
                - paragraph [ref=e81]: R$1.000 / R$2.500
        - generic [ref=e82]:
          - heading "Monthly Budget Categories" [level=2] [ref=e83]
          - generic [ref=e84]:
            - generic [ref=e85]:
              - heading "Fixed Expenses" [level=4] [ref=e86]
              - paragraph [ref=e87]: R$4.950
              - paragraph [ref=e88]: "Budget: R$9.000 (R$4.5k each)"
            - generic [ref=e91]:
              - heading "Food & Groceries" [level=4] [ref=e92]
              - paragraph [ref=e93]: R$700
              - paragraph [ref=e94]: "Budget: R$2.500"
            - generic [ref=e97]:
              - heading "Lifestyle & Fun" [level=4] [ref=e98]
              - paragraph [ref=e99]: R$320
              - paragraph [ref=e100]: "Budget: R$2.000"
            - generic [ref=e103]:
              - generic [ref=e104]:
                - heading "Private 'Each' Allowance" [level=4] [ref=e105]
                - img [ref=e106]
              - generic [ref=e109]:
                - generic [ref=e110]:
                  - generic [ref=e111]: "Maria's allowance:"
                  - strong [ref=e112]: R$500 / R$1.000
                - generic [ref=e113]:
                  - generic [ref=e114]: "Pedro's allowance:"
                  - strong [ref=e115]: R$150 / R$1.000
              - paragraph [ref=e116]: 🔐 Itemized details are hidden from your partner. Only totals are shared.
        - generic [ref=e117]:
          - generic [ref=e118]:
            - generic [ref=e119]:
              - heading "Log Expense" [level=3] [ref=e120]
              - paragraph [ref=e121]: Enter details to update your shared sheets.
            - generic [ref=e123]:
              - generic [ref=e124]:
                - text: Merchant / Description
                - textbox "e.g. Uber, Pão de Açúcar" [ref=e125]
              - generic [ref=e126]:
                - generic [ref=e127]:
                  - text: Amount (R$)
                  - spinbutton [ref=e128]
                - generic [ref=e129]:
                  - text: Date
                  - textbox [ref=e130]: 2026-06-10
              - generic [ref=e131]:
                - text: Category
                - combobox [ref=e132]:
                  - option "Fixed Expense"
                  - option "Food & Groceries"
                  - option "Lifestyle & Fun"
                  - option "Each (Personal Allowance)" [selected]
                  - option "Investment"
              - generic [ref=e133]:
                - generic [ref=e134]:
                  - img [ref=e135]
                  - generic [ref=e138]:
                    - paragraph [ref=e139]: Private allowance detail
                    - paragraph [ref=e140]: Hide descriptions from partner
                - checkbox [ref=e141]
              - button "Log Expense" [active] [ref=e142]:
                - img [ref=e143]
                - text: Log Expense
          - generic [ref=e144]:
            - generic [ref=e145]:
              - generic [ref=e146]:
                - heading "Ledger & Transaction Log" [level=3] [ref=e147]
                - paragraph [ref=e148]: Real-time list of inputs entered by both partners.
              - generic [ref=e149]:
                - text: Viewing as
                - strong [ref=e150]: Maria
            - table [ref=e152]:
              - rowgroup [ref=e153]:
                - row "Date Description Category Amount By" [ref=e154]:
                  - columnheader "Date" [ref=e155]
                  - columnheader "Description" [ref=e156]
                  - columnheader "Category" [ref=e157]
                  - columnheader "Amount" [ref=e158]
                  - columnheader "By" [ref=e159]
                  - columnheader [ref=e160]
              - rowgroup [ref=e161]:
                - row "2026-06-10 Secret Gift Each R$100,00 Maria" [ref=e162]:
                  - cell "2026-06-10" [ref=e163]
                  - cell "Secret Gift" [ref=e164]
                  - cell "Each" [ref=e165]
                  - cell "R$100,00" [ref=e166]
                  - cell "Maria" [ref=e167]
                  - cell [ref=e168]:
                    - button "Delete expense" [ref=e169]:
                      - img [ref=e170]
                - row "2026-06-10 Test Grocery Food R$50,00 Maria" [ref=e173]:
                  - cell "2026-06-10" [ref=e174]
                  - cell "Test Grocery" [ref=e175]
                  - cell "Food" [ref=e176]
                  - cell "R$50,00" [ref=e177]
                  - cell "Maria" [ref=e178]
                  - cell [ref=e179]:
                    - button "Delete expense" [ref=e180]:
                      - img [ref=e181]
                - row "2026-06-01 Recife Rent Services Fixed R$4.500,00 Pedro" [ref=e184]:
                  - cell "2026-06-01" [ref=e185]
                  - cell "Recife Rent Services" [ref=e186]
                  - cell "Fixed" [ref=e187]
                  - cell "R$4.500,00" [ref=e188]
                  - cell "Pedro" [ref=e189]
                  - cell [ref=e190]:
                    - button "Delete expense" [ref=e191]:
                      - img [ref=e192]
                - row "2026-06-03 Pão de Açúcar Grocery Food R$650,00 Maria" [ref=e195]:
                  - cell "2026-06-03" [ref=e196]
                  - cell "Pão de Açúcar Grocery" [ref=e197]
                  - cell "Food" [ref=e198]
                  - cell "R$650,00" [ref=e199]
                  - cell "Maria" [ref=e200]
                  - cell [ref=e201]:
                    - button "Delete expense" [ref=e202]:
                      - img [ref=e203]
                - row "2026-06-04 Celpe Electricity Fixed R$450,00 Maria" [ref=e206]:
                  - cell "2026-06-04" [ref=e207]
                  - cell "Celpe Electricity" [ref=e208]
                  - cell "Fixed" [ref=e209]
                  - cell "R$450,00" [ref=e210]
                  - cell "Maria" [ref=e211]
                  - cell [ref=e212]:
                    - button "Delete expense" [ref=e213]:
                      - img [ref=e214]
                - row "2026-06-05 Gourmet Date Night Recife Lifestyle R$320,00 Pedro" [ref=e217]:
                  - cell "2026-06-05" [ref=e218]
                  - cell "Gourmet Date Night Recife" [ref=e219]
                  - cell "Lifestyle" [ref=e220]
                  - cell "R$320,00" [ref=e221]
                  - cell "Pedro" [ref=e222]
                  - cell [ref=e223]:
                    - button "Delete expense" [ref=e224]:
                      - img [ref=e225]
                - row "2026-06-06 Secret Surprise Gift Each R$400,00 Maria" [ref=e228]:
                  - cell "2026-06-06" [ref=e229]
                  - cell "Secret Surprise Gift" [ref=e230]
                  - cell "Each" [ref=e231]
                  - cell "R$400,00" [ref=e232]
                  - cell "Maria" [ref=e233]
                  - cell [ref=e234]:
                    - button "Delete expense" [ref=e235]:
                      - img [ref=e236]
                - row "2026-06-07 Private 'Pedro' Allowance Item Each R$150,00 Pedro" [ref=e239]:
                  - cell "2026-06-07" [ref=e240]
                  - cell "Private 'Pedro' Allowance Item" [ref=e241]:
                    - generic [ref=e242]:
                      - img [ref=e243]
                      - text: Private 'Pedro' Allowance Item
                  - cell "Each" [ref=e246]
                  - cell "R$150,00" [ref=e247]
                  - cell "Pedro" [ref=e248]
                  - cell [ref=e249]:
                    - button "Delete expense" [ref=e250]:
                      - img [ref=e251]
                - row "2026-06-02 Direct Investment ETF Investment R$1.000,00 Maria" [ref=e254]:
                  - cell "2026-06-02" [ref=e255]
                  - cell "Direct Investment ETF" [ref=e256]
                  - cell "Investment" [ref=e257]
                  - cell "R$1.000,00" [ref=e258]
                  - cell "Maria" [ref=e259]
                  - cell [ref=e260]:
                    - button "Delete expense" [ref=e261]:
                      - img [ref=e262]
        - generic [ref=e267]:
          - generic [ref=e268]:
            - heading "Month-End Budget Reconciliator" [level=3] [ref=e269]:
              - img [ref=e270]
              - text: Month-End Budget Reconciliator
            - paragraph [ref=e272]: You have remaining budget surplus this month. Select how you want to route the unspent money.
          - generic [ref=e273]:
            - button "Roll over unspent" [ref=e274]
            - button "Move to savings" [ref=e275]
            - button "Split allowance equally" [ref=e276]
  - generic [ref=e281] [cursor=pointer]:
    - button "Open Next.js Dev Tools" [ref=e282]:
      - img [ref=e283]
    - generic [ref=e286]:
      - button "Open issues overlay" [ref=e287]:
        - generic [ref=e288]:
          - generic [ref=e289]: "4"
          - generic [ref=e290]: "5"
        - generic [ref=e291]:
          - text: Issue
          - generic [ref=e292]: s
      - button "Collapse issues badge" [ref=e293]:
        - img [ref=e294]
  - alert [ref=e296]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Budget Tracker', () => {
  4  |   test('Verify logging and private "Each" budget masking', async ({ page }) => {
  5  |     // Go to home and navigate to budget tab
  6  |     await page.goto('/');
  7  | 
  8  |     await page.click('text="Budget Tracker"');
  9  | 
  10 |     // Partner A logs a generic expense
  11 |     await page.fill('input[placeholder="e.g. Uber, Pão de Açúcar"]', 'Test Grocery');
  12 |     await page.fill('input[type="number"]', '50');
  13 |     await page.selectOption('select', 'Food');
  14 |     await page.click('button:has-text("Log Expense")');
  15 | 
  16 |     // Verify it appears in the table
  17 |     await expect(page.locator('table')).toContainText('Test Grocery');
  18 |     await expect(page.locator('table')).toContainText('R$50,00');
  19 | 
  20 |     // Log a private 'Each' expense
  21 |     await page.fill('input[placeholder="e.g. Uber, Pão de Açúcar"]', 'Secret Gift');
  22 |     await page.fill('input[type="number"]', '100');
  23 |     await page.selectOption('select', 'Each');
  24 |     // Click private toggle
  25 |     await page.click('input[type="checkbox"]');
  26 |     await page.click('button:has-text("Log Expense")');
  27 | 
  28 |     // Verify it is visible for current user
  29 |     await expect(page.locator('table')).toContainText('Secret Gift');
  30 |     
  31 |     // Switch user to Pedro to verify masking
> 32 |     await page.click('button:has-text("Pedro (Partner)")');
     |                ^ Error: page.click: Test timeout of 30000ms exceeded.
  33 |     
  34 |     // Verify it is masked for Pedro
  35 |     await expect(page.locator('table')).not.toContainText('Secret Gift');
  36 |     await expect(page.locator('table')).toContainText("Private 'Maria' Allowance Item");
  37 |   });
  38 | });
  39 | 
```