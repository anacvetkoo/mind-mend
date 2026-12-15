# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ts01-dnevna-prijava.spec.ts >> TS-01 Dnevna prijava >> TS-01-C: Back ohrani prejšnji odgovor
- Location: e2e/ts01-dnevna-prijava.spec.ts:94:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Daily Check-In' })
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: 'Daily Check-In' }) with timeout 15000ms
  - waiting for getByRole('heading', { name: 'Daily Check-In' })

```

```yaml
- heading "Good afternoon, lia!" [level=1]
- button "9+":
  - img
  - text: 9+
- paragraph: How are you feeling today?
- img
- heading "Done" [level=3]
- paragraph: You've checked in today. Great job! 💜
- img
- img
- text: 1 Day Streak
- img
- text: Medium Weekly Trend
- img
- heading "Talk to a Professional" [level=4]
- paragraph: Find a licensed therapist that fits your needs
- img
- img
- heading "My Appointments" [level=4]
- paragraph: View and manage your upcoming sessions
- img
- heading "Otto's wellness tips just for you" [level=3]
- img
- paragraph: Take a deep breath and give yourself credit for tracking your mood today. Every step counts! 💜
- img
- paragraph: Establishing a consistent sleep pattern supports your brain's emotional processing and recovery.
- img
- heading "Deep Cognitive Analysis" [level=4]
- paragraph: Explore core triggers, trends and full analysis across 10 logs
- img
- heading "Recommended Content" [level=3]
- button "See all"
- text: Based on your recent check-ins
- img
- text: 1 min EASY
- heading "Reset Your Nervous System in Minutes" [level=4]
- paragraph: When stress builds up, our minds get loud and our bodies tighten. This 7-step guided relaxation exercise—created by Sarah Jenkins, LCSW—is designed to help you hit the pause button, step out of "fight or flight" mode, and reconnect with the present moment. By combining evidence-based breathing techniques, somatic body awareness, and peaceful visualization, this exercise works quickly to lower your heart rate and ease mental fatigue. Whether you are dealing with midday work stress, struggling to wind down for sleep, or just need a quiet moment to yourself, this practice will help you anchor your mind and restore a sense of calm.
- button "Home":
  - img
  - text: Home
- button "Journal":
  - img
  - text: Journal
- button "Otto AI":
  - img "Otto AI"
- button "Explore":
  - img
  - text: Explore
- button "Profile":
  - img
  - text: Profile
```

# Test source

```ts
  1   | import { expect, test, type Page } from '@playwright/test';
  2   | import { login, requireAccount } from './helpers';
  3   | 
  4   | // TS-01: Dnevna prijava (F3). Uporabnik odgovori na 10 vprašanj in odda prijavo.
  5   | // Predpogoj: testni uporabnik danes še ni oddal dnevne prijave (sicer se test preskoči).
  6   | 
  7   | const TOTAL = 10;
  8   | 
  9   | /** Počaka na vprašanje n (animacija tipkanja se konča, ko se pokaže gumb Next/Complete). */
  10  | async function waitForQuestion(page: Page, n: number) {
  11  |   await expect(page.getByText(`Question ${n} of ${TOTAL}`)).toBeVisible();
  12  |   await expect(page.getByRole('button', { name: /^(Next|Complete Check-In)/ })).toBeVisible();
  13  | }
  14  | 
  15  | const nextButton = (page: Page) => page.getByRole('button', { name: /^(Next|Complete Check-In)/ });
  16  | 
  17  | test.describe('TS-01 Dnevna prijava', () => {
  18  |   test.beforeEach(async ({ page }) => {
  19  |     requireAccount('user');
  20  |     await login(page, 'user');
  21  |     // Kartica na domačem zaslonu, ki odpre dnevno prijavo.
  22  |     const card = page.getByText('Take a moment to reflect on your emotions');
  23  |     const visible = await card.isVisible({ timeout: 20_000 }).catch(() => false);
  24  |     test.skip(!visible, 'Dnevna prijava je danes že oddana (kartica ni prikazana)');
  25  |     await card.click();
> 26  |     await expect(page.getByRole('heading', { name: 'Daily Check-In' })).toBeVisible();
      |                                                                         ^ Error: expect(locator).toBeVisible() failed
  27  |   });
  28  | 
  29  |   test('TS-01-A: uspešna oddaja vseh 10 vprašanj', async ({ page }) => {
  30  |     // 1 Počutje
  31  |     await waitForQuestion(page, 1);
  32  |     await page.getByRole('button', { name: /Neutral/ }).click();
  33  |     await nextButton(page).click();
  34  | 
  35  |     // 2 Čustva (več izbir)
  36  |     await waitForQuestion(page, 2);
  37  |     await page.getByRole('button', { name: /Calm/ }).click();
  38  |     await page.getByRole('button', { name: /Grateful/ }).click();
  39  |     await nextButton(page).click();
  40  | 
  41  |     // 3 Misli
  42  |     await waitForQuestion(page, 3);
  43  |     await page.locator('textarea').fill('Avtomatiziran test: misli dneva.');
  44  |     await nextButton(page).click();
  45  | 
  46  |     // 4 Stres (drsnik)
  47  |     await waitForQuestion(page, 4);
  48  |     await page.locator('input[type="range"]').fill('7');
  49  |     await expect(page.locator('input[type="range"]')).toHaveValue('7');
  50  |     await nextButton(page).click();
  51  | 
  52  |     // 5 Spanje
  53  |     await waitForQuestion(page, 5);
  54  |     await page.getByRole('button', { name: /Good/ }).click();
  55  |     await nextButton(page).click();
  56  | 
  57  |     // 6 Energija
  58  |     await waitForQuestion(page, 6);
  59  |     await page.locator('textarea').fill('Sprehod.');
  60  |     await nextButton(page).click();
  61  | 
  62  |     // 7 Težave (neobvezno): naprej brez odgovora
  63  |     await waitForQuestion(page, 7);
  64  |     await expect(nextButton(page)).toBeEnabled();
  65  |     await nextButton(page).click();
  66  | 
  67  |     // 8 Povezanost (drsnik)
  68  |     await waitForQuestion(page, 8);
  69  |     await page.locator('input[type="range"]').fill('4');
  70  |     await nextButton(page).click();
  71  | 
  72  |     // 9 Hvaležnost
  73  |     await waitForQuestion(page, 9);
  74  |     await page.locator('textarea').fill('Čaj.');
  75  |     await nextButton(page).click();
  76  | 
  77  |     // 10 Jutri (zadnje vprašanje: gumb Complete Check-In)
  78  |     await waitForQuestion(page, 10);
  79  |     await page.locator('textarea').fill('Počitek.');
  80  |     await expect(page.getByRole('button', { name: 'Complete Check-In' })).toBeVisible();
  81  |     await page.getByRole('button', { name: 'Complete Check-In' }).click();
  82  | 
  83  |     // Po shranitvi se zaslon dnevne prijave zapre.
  84  |     await expect(page.getByRole('heading', { name: 'Daily Check-In' })).toBeHidden({ timeout: 30_000 });
  85  |   });
  86  | 
  87  |   test('TS-01-B: Next je onemogočen, dokler ni odgovora', async ({ page }) => {
  88  |     await waitForQuestion(page, 1);
  89  |     await expect(nextButton(page)).toBeDisabled();
  90  |     await page.getByRole('button', { name: /Happy/ }).first().click();
  91  |     await expect(nextButton(page)).toBeEnabled();
  92  |   });
  93  | 
  94  |   test('TS-01-C: Back ohrani prejšnji odgovor', async ({ page }) => {
  95  |     await waitForQuestion(page, 1);
  96  |     await page.getByRole('button', { name: /Neutral/ }).click();
  97  |     await nextButton(page).click();
  98  |     await waitForQuestion(page, 2);
  99  |     await page.getByRole('button', { name: 'Back' }).click();
  100 |     await waitForQuestion(page, 1);
  101 |     // Izbran odgovor ima poudarjen rob (razred border-[var(--lavender)]).
  102 |     await expect(page.getByRole('button', { name: /Neutral/ })).toHaveClass(/border-\[var\(--lavender\)\]/);
  103 |   });
  104 | 
  105 |   test('TS-01-D: zaprtje zaslona prekine prijavo', async ({ page }) => {
  106 |     await waitForQuestion(page, 1);
  107 |     await page.getByRole('button', { name: /Neutral/ }).click();
  108 |     await page.locator('button:has(svg.lucide-x)').first().click();
  109 |     await expect(page.getByRole('heading', { name: 'Daily Check-In' })).toBeHidden();
  110 |   });
  111 | });
  112 | 
```