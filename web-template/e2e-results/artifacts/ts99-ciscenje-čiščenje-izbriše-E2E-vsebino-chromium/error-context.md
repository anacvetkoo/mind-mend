# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ts99-ciscenje.spec.ts >> čiščenje: izbriše E2E vsebino
- Location: e2e/ts99-ciscenje.spec.ts:5:1

# Error details

```
Test timeout of 90000ms exceeded.
```

```
Error: locator.click: Test timeout of 90000ms exceeded.
Call log:
  - waiting for locator('div.relative.bg-card').filter({ hasText: 'E2E avtomatski test vsebine' }).first().getByRole('button', { name: 'Delete' })
    - locator resolved to <button tabindex="0" class="flex-1 px-3 py-1.5 rounded-xl border-2 border-red-400 text-red-400 text-xs flex items-center justify-center gap-1">…</button>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is not stable
  - retrying click action
    - waiting for element to be visible, enabled and stable
  - element was detached from the DOM, retrying

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e5]:
    - generic [ref=e6]:
      - generic [ref=e7]:
        - heading "My Content" [level=1] [ref=e8]
        - paragraph [ref=e9]: Manage your published sessions
      - button "Add New" [ref=e10]
    - generic [ref=e13]:
      - button "All" [ref=e14]
      - button "Drafts" [ref=e15]
      - button "Relaxation" [ref=e16]
      - button "Breathing" [ref=e17]
      - button "Sound Therapy" [ref=e18]
    - generic [ref=e19]:
      - generic [ref=e20]:
        - button [ref=e21]
        - generic [ref=e27]:
          - heading "bla" [level=3] [ref=e28]
          - generic [ref=e29]: Relaxation
          - generic [ref=e31]:
            - generic [ref=e32]: "0"
            - generic [ref=e37]: "0"
            - generic [ref=e41]: "0"
          - generic [ref=e45]:
            - button "Edit" [ref=e46]
            - button "Delete" [ref=e49]
      - generic [ref=e53]:
        - button [ref=e54]
        - generic [ref=e60]:
          - 'heading "Test: box breathing" [level=3] [ref=e61]'
          - generic [ref=e62]: Breathing
          - generic [ref=e64]:
            - generic [ref=e65]: "1"
            - generic [ref=e70]: "1"
            - generic [ref=e74]: "0"
          - generic [ref=e78]:
            - button "Edit" [ref=e79]
            - button "Delete" [ref=e82]
      - generic [ref=e86]:
        - button [ref=e87]
        - generic [ref=e91]:
          - img "Micro-Meditation for Workplace Overwhelm" [ref=e92]
          - generic [ref=e93]:
            - heading "Micro-Meditation for Workplace Overwhelm" [level=3] [ref=e94]
            - generic [ref=e95]: Breathing
            - generic [ref=e97]:
              - generic [ref=e98]: "3"
              - generic [ref=e103]: "0"
              - generic [ref=e107]: "0"
            - generic [ref=e111]:
              - button "Edit" [ref=e112]
              - button "Delete" [ref=e115]
      - generic [ref=e119]:
        - button [ref=e120]
        - generic [ref=e124]:
          - img "Rewrite Your Narrative" [ref=e125]
          - generic [ref=e126]:
            - heading "Rewrite Your Narrative" [level=3] [ref=e127]
            - generic [ref=e128]: Relaxation
            - generic [ref=e130]:
              - generic [ref=e131]: "0"
              - generic [ref=e136]: "0"
              - generic [ref=e140]: "0"
            - generic [ref=e144]:
              - button "Edit" [ref=e145]
              - button "Delete" [ref=e148]
  - generic [ref=e153]:
    - button "Home" [ref=e154]
    - button "My Content" [ref=e159]
    - button [ref=e164]
    - button "Clients" [ref=e166]
    - button "Profile" [ref=e171]
```

# Test source

```ts
  1  | import { expect, test, type Page } from '@playwright/test';
  2  | 
  3  | // Testni računi se preberejo iz okolja, v kodi ni gesel.
  4  | export const accounts = {
  5  |   user: { email: process.env.E2E_USER_EMAIL, password: process.env.E2E_USER_PASSWORD },
  6  |   therapist: { email: process.env.E2E_THERAPIST_EMAIL, password: process.env.E2E_THERAPIST_PASSWORD },
  7  | };
  8  | 
  9  | type Role = keyof typeof accounts;
  10 | 
  11 | /** Preskoči test, če račun za vlogo ni nastavljen (npr. v cevovodu brez skrivnosti). */
  12 | export function requireAccount(role: Role) {
  13 |   const a = accounts[role];
  14 |   test.skip(!a.email || !a.password, `Nastavi E2E_${role.toUpperCase()}_EMAIL in E2E_${role.toUpperCase()}_PASSWORD`);
  15 | }
  16 | 
  17 | /** Odpre aplikacijo mimo uvodnega zaslona in vodiča (to je stanje po prvem obisku). */
  18 | export async function openApp(page: Page) {
  19 |   await page.addInitScript(() => {
  20 |     localStorage.setItem('hasSeenWelcome', 'true');
  21 |     localStorage.setItem('hasSeenTutorial', 'true');
  22 |   });
  23 |   await page.goto('/');
  24 |   // Uvodni zaslon (splash) traja 3 s, nato se pokaže prijava.
  25 |   await expect(page.getByRole('heading', { name: 'Log in' })).toBeVisible({ timeout: 20_000 });
  26 | }
  27 | 
  28 | /** Prijava z e-pošto in geslom prek uporabniškega vmesnika. */
  29 | export async function login(page: Page, role: Role) {
  30 |   const { email, password } = accounts[role];
  31 |   await openApp(page);
  32 |   await page.getByPlaceholder('Email').fill(email!);
  33 |   await page.getByPlaceholder('Password', { exact: true }).fill(password!);
  34 |   await page.getByRole('button', { name: 'Log in', exact: true }).click();
  35 |   // Po uspešni prijavi prijavni zaslon izgine.
  36 |   await expect(page.getByRole('heading', { name: 'Log in' })).toBeHidden({ timeout: 30_000 });
  37 | }
  38 | 
  39 | /** Klik na zavihek spodnje navigacije po napisu. */
  40 | export async function openTab(page: Page, label: string) {
  41 |   await page.getByRole('button', { name: label, exact: true }).click();
  42 | }
  43 | 
  44 | // Naslov vsebine, ki jo ustvari TS-02 in uporabi TS-03. Po testih jo izbriše ts99-ciscenje.
  45 | export const E2E_CONTENT_TITLE = 'E2E avtomatski test vsebine';
  46 | export const E2E_STEPS = [
  47 |   { title: 'Sedi udobno', description: 'Poišči miren prostor.' },
  48 |   { title: 'Globok vdih', description: 'Vdihni skozi nos, štej do štiri.' },
  49 |   { title: 'Počasen izdih', description: 'Izdihni skozi usta, štej do šest.' },
  50 | ];
  51 | 
  52 | /** Na seznamu My Content izbriše vse elemente z E2E naslovom (potrdilno okno sprejme samodejno). */
  53 | export async function deleteE2eContent(page: Page) {
  54 |   page.on('dialog', (d) => d.accept());
  55 |   await openTab(page, 'My Content');
  56 |   await expect(page.getByRole('heading', { name: 'My Content' })).toBeVisible();
  57 |   await expect(page.getByText('Loading content...')).toBeHidden({ timeout: 30_000 });
  58 |   for (let i = 0; i < 10; i++) {
  59 |     const card = page.locator('div.relative.bg-card', { hasText: E2E_CONTENT_TITLE }).first();
  60 |     if (!(await card.isVisible().catch(() => false))) break;
> 61 |     await card.getByRole('button', { name: 'Delete' }).click();
     |                                                        ^ Error: locator.click: Test timeout of 90000ms exceeded.
  62 |     await expect(page.getByText('Loading content...')).toBeHidden({ timeout: 30_000 });
  63 |   }
  64 | }
  65 | 
```