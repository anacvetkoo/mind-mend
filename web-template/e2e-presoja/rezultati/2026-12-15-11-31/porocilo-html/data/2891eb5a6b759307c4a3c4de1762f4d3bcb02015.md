# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 2-m13-zascita-pred-napakami.pw.ts >> M13 zaščita pred napakami uporabnika >> V6: objava vsebine brez naslova
- Location: e2e-presoja/2-m13-zascita-pred-napakami.pw.ts:101:3

# Error details

```
Error: pričakovano sporočilo ob polju, dobljeno: Please fill in all required fields (okno alert (ni ob polju))

expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic:
    - generic [ref=e4]:
      - generic [ref=e5]:
        - button [ref=e6]
        - heading "Add New Content" [level=1] [ref=e9]
      - generic [ref=e10]:
        - generic [ref=e11]:
          - generic [ref=e12]: Title *
          - textbox "e.g., Ocean Waves Meditation" [ref=e13]
        - generic [ref=e14]:
          - generic [ref=e15]: Category *
          - generic [ref=e16]:
            - button "Relaxation" [ref=e17]
            - button "Breathing" [ref=e18]
            - button "Sound Therapy" [ref=e19]
        - generic [ref=e20]:
          - generic [ref=e21]: Difficulty *
          - generic [ref=e22]:
            - button "Easy" [ref=e23]
            - button "Medium" [ref=e24]
            - button "Hard" [ref=e25]
        - generic [ref=e26]:
          - generic [ref=e27]: Content Type *
          - generic [ref=e28]:
            - button "Upload Video" [ref=e29]
            - button "Add Steps" [ref=e30]
        - generic [ref=e31]:
          - generic [ref=e32]: Duration in minutes *
          - 'spinbutton "Example: 10" [ref=e33]'
        - generic [ref=e34]:
          - generic [ref=e35]:
            - generic [ref=e36]: Steps
            - button "Add Step" [ref=e37]
          - generic [ref=e40]:
            - generic [ref=e41]:
              - paragraph [ref=e42]: Step 1
              - button [ref=e43]
            - textbox "Step title" [ref=e47]
            - textbox "Description" [ref=e48]
        - generic [ref=e49]:
          - generic [ref=e50]: Description
          - textbox "Describe what this session includes..." [ref=e51]
        - generic [ref=e52]:
          - generic [ref=e53]: Thumbnail *
          - generic [ref=e54]:
            - button "Select Color" [ref=e55]
            - button "Upload Image" [ref=e56]
          - generic [ref=e57]:
            - button [ref=e58]
            - button [ref=e59]
            - button [ref=e60]
            - button [ref=e61]
            - button [ref=e62]
        - generic [ref=e63]:
          - generic [ref=e64]: Preview
          - generic [ref=e68]:
            - heading "Session Title" [level=3] [ref=e69]
            - generic [ref=e70]:
              - generic [ref=e71]: Relaxation
              - generic [ref=e72]: Easy
        - generic [ref=e73]:
          - button "Publish Session" [active] [ref=e74]
          - button "Save Draft" [ref=e76]
    - generic [ref=e79]:
      - button "Home" [ref=e80]
      - button "My Content" [ref=e85]
      - button [ref=e90]
      - button "Clients" [ref=e92]
      - button "Profile" [ref=e97]
```

# Test source

```ts
  1   | import { expect, test, type Page } from '@playwright/test';
  2   | import { login, openApp, openTab, requireAccount } from '../e2e/helpers';
  3   | import { goToQuestion3, openCheckIn, record, shot, watch } from './util';
  4   | 
  5   | // M13 (Zmožnost interakcije – zaščita pred napakami uporabnika).
  6   | // X = vnosi, ki so zavrnjeni IN imajo sporočilo ob polju / vsi neveljavni vnosi.
  7   | // Ustreza: X ≥ 0,95. Delno: 0,80 ≤ X < 0,95. Ne ustreza: X < 0,80.
  8   | // Vnosi V1–V4 in V6 so v tej datoteki. V5 (dvojna dnevna prijava) je v 4-m13-v5-dvojna-prijava.pw.ts,
  9   | // ker zahteva že oddano prijavo (odda jo test M10 S1).
  10  | // Ali je sporočilo tudi "jasno", oceni ocenjevalec iz zapisanega besedila in posnetkov zaslona.
  11  | 
  12  | async function gotoUserSignUp(page: Page) {
  13  |   await openApp(page);
  14  |   await page.getByRole('button', { name: /Don't have an account\?/ }).click();
  15  |   await page.getByRole('button', { name: /Continue as User/ }).click();
  16  |   await expect(page.getByPlaceholder('Email')).toBeVisible();
  17  | }
  18  | 
  19  | async function fillOtherRequired(page: Page) {
  20  |   const inputs = page.locator('form input[required]');
  21  |   for (let i = 0; i < (await inputs.count()); i++) {
  22  |     const el = inputs.nth(i);
  23  |     const type = (await el.getAttribute('type')) || 'text';
  24  |     if (type === 'checkbox') { await el.check().catch(() => {}); continue; }
  25  |     if ((await el.inputValue()) === '' && ['text', 'tel', 'date'].includes(type)) await el.fill(type === 'date' ? '1990-01-01' : 'E2E Test');
  26  |   }
  27  | }
  28  | 
  29  | function zapisi(vnos: string, r: { zavrnjen: boolean; sporocilo: string; ob_polju: boolean; vrsta: string; zaslon: string; opomba?: string }) {
  30  |   record('M13', { vnos, ...r, izpolnjeno: r.zavrnjen && r.ob_polju });
  31  |   expect.soft(r.zavrnjen, 'neveljaven vnos mora biti zavrnjen').toBe(true);
> 32  |   expect.soft(r.ob_polju, `pričakovano sporočilo ob polju, dobljeno: ${r.sporocilo || 'brez sporočila'} (${r.vrsta})`).toBe(true);
      |                                                                                                                        ^ Error: pričakovano sporočilo ob polju, dobljeno: Please fill in all required fields (okno alert (ni ob polju))
  33  | }
  34  | 
  35  | test.describe('M13 zaščita pred napakami uporabnika', () => {
  36  |   test('V1: prazen odgovor v dnevni prijavi', async ({ page }) => {
  37  |     requireAccount('user');
  38  |     await login(page, 'user');
  39  |     if (!(await openCheckIn(page))) {
  40  |       record('M13', { vnos: 'V1 prazen odgovor v dnevni prijavi', status: 'NI IZVEDENO: dnevna prijava je danes že oddana' });
  41  |       test.skip(true, 'dnevna prijava je danes že oddana');
  42  |     }
  43  |     await goToQuestion3(page);
  44  |     await page.locator('textarea').fill('');
  45  |     const next = page.getByRole('button', { name: /^(Next|Complete Check-In)/ });
  46  |     const zavrnjen = (await next.isDisabled()) && (await page.getByText('Question 3 of 10').isVisible());
  47  |     const sporocilo = (await page.locator('body').innerText()).match(/[^\n]*(required|obvezn|please enter|prosim|vnesi)[^\n]*/i)?.[0] ?? '';
  48  |     zapisi('V1 prazen odgovor v dnevni prijavi', { zavrnjen, sporocilo, ob_polju: !!sporocilo, vrsta: sporocilo ? 'besedilo ob polju' : 'gumb Next je samo onemogočen', zaslon: await shot(page, 'M13_V1') });
  49  |   });
  50  | 
  51  |   test('V2: predolgo besedilo v dnevni prijavi (20 000 znakov)', async ({ page }) => {
  52  |     requireAccount('user');
  53  |     await login(page, 'user');
  54  |     if (!(await openCheckIn(page))) {
  55  |       record('M13', { vnos: 'V2 predolgo besedilo', status: 'NI IZVEDENO: dnevna prijava je danes že oddana' });
  56  |       test.skip(true, 'dnevna prijava je danes že oddana');
  57  |     }
  58  |     await goToQuestion3(page);
  59  |     await page.locator('textarea').fill('a'.repeat(20_000));
  60  |     const dolzina = (await page.locator('textarea').inputValue()).length;
  61  |     const next = page.getByRole('button', { name: /^(Next|Complete Check-In)/ });
  62  |     const zavrnjen = dolzina < 20_000 || (await next.isDisabled());
  63  |     const sporocilo = (await page.locator('body').innerText()).match(/[^\n]*(too long|predolg|maximum|največ|characters|znakov)[^\n]*/i)?.[0] ?? '';
  64  |     zapisi('V2 predolgo besedilo', { zavrnjen, sporocilo, ob_polju: !!sporocilo, vrsta: `sprejetih znakov: ${dolzina}`, zaslon: await shot(page, 'M13_V2') });
  65  |   });
  66  | 
  67  |   test('V3: neveljaven e-naslov pri registraciji', async ({ page }) => {
  68  |     await gotoUserSignUp(page);
  69  |     await page.getByPlaceholder('Email').fill('to-ni-email');
  70  |     await page.getByPlaceholder('Password', { exact: true }).fill('Veljavno123!');
  71  |     await page.getByPlaceholder('Confirm Password').fill('Veljavno123!');
  72  |     await fillOtherRequired(page);
  73  |     await page.locator('form').first().evaluate((f: HTMLFormElement) => f.requestSubmit());
  74  |     await page.waitForTimeout(2000);
  75  |     const v = await page.getByPlaceholder('Email').evaluate((el: HTMLInputElement) => ({ neveljaven: !el.validity.valid, msg: el.validationMessage }));
  76  |     const ostal = await page.getByPlaceholder('Email').isVisible();
  77  |     zapisi('V3 neveljaven e-naslov', { zavrnjen: v.neveljaven && ostal, sporocilo: v.msg, ob_polju: !!v.msg, vrsta: 'sporočilo brskalnika (HTML5) ob polju', zaslon: await shot(page, 'M13_V3') });
  78  |   });
  79  | 
  80  |   test('V4: šibko geslo pri registraciji', async ({ page }) => {
  81  |     const { dialogs } = watch(page);
  82  |     await gotoUserSignUp(page);
  83  |     await page.getByPlaceholder('Email').fill(`e2e.presoja.${Date.now()}@example.com`);
  84  |     await page.getByPlaceholder('Password', { exact: true }).fill('123');
  85  |     await page.getByPlaceholder('Confirm Password').fill('123');
  86  |     await fillOtherRequired(page);
  87  |     await page.locator('form').first().evaluate((f: HTMLFormElement) => f.requestSubmit());
  88  |     await page.waitForTimeout(6000);
  89  |     const html5 = await page.getByPlaceholder('Password', { exact: true }).evaluate((el: HTMLInputElement) => el.validationMessage).catch(() => '');
  90  |     const ostal = await page.getByPlaceholder('Password', { exact: true }).isVisible().catch(() => false);
  91  |     const vObrazcu = (await page.locator('p.text-red-500, [role="alert"]').allInnerTexts().catch(() => [])).join(' | ');
  92  |     const sporocilo = html5 || vObrazcu || dialogs.join(' | ');
  93  |     zapisi('V4 šibko geslo (123)', {
  94  |       zavrnjen: ostal, sporocilo, ob_polju: !!(html5 || vObrazcu),
  95  |       vrsta: html5 ? 'HTML5' : vObrazcu ? 'besedilo v obrazcu' : dialogs.length ? 'okno alert' : '-',
  96  |       opomba: ostal ? '' : 'Obrazec je izginil: preveri v Firebase Auth, ali je nastal račun e2e.presoja…@example.com',
  97  |       zaslon: await shot(page, 'M13_V4'),
  98  |     });
  99  |   });
  100 | 
  101 |   test('V6: objava vsebine brez naslova', async ({ page }) => {
  102 |     requireAccount('therapist');
  103 |     const { dialogs } = watch(page);
  104 |     await login(page, 'therapist');
  105 |     await openTab(page, 'My Content');
  106 |     await page.locator('[data-add-content-trigger]').click();
  107 |     await page.getByRole('button', { name: 'Publish Session' }).click();
  108 |     await page.waitForTimeout(2000);
  109 |     const ostal = await page.getByRole('heading', { name: 'Add New Content' }).isVisible();
  110 |     const html5 = await page.getByPlaceholder('e.g., Ocean Waves Meditation').evaluate((el: HTMLInputElement) => el.validationMessage).catch(() => '');
  111 |     zapisi('V6 objava brez naslova', {
  112 |       zavrnjen: ostal, sporocilo: html5 || dialogs.join(' | '), ob_polju: !!html5,
  113 |       vrsta: html5 ? 'HTML5 ob polju' : dialogs.length ? 'okno alert (ni ob polju)' : '-', zaslon: await shot(page, 'M13_V6'),
  114 |     });
  115 |   });
  116 | });
  117 | 
```