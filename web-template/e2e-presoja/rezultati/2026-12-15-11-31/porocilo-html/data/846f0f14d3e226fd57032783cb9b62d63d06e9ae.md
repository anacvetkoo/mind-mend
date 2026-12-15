# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 3-m10-odpornost-na-napake.pw.ts >> M10 odpornost na napake >> S3: odpoved Gemini (HTTP 503)
- Location: e2e-presoja/3-m10-odpornost-na-napake.pw.ts:67:3

# Error details

```
Error: pričakovano sporočilo, da priporočila niso na voljo

expect(received).not.toBe(expected) // Object.is equality

Expected: not ""
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e3]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - heading "Journal" [level=1] [ref=e7]
        - paragraph [ref=e8]: Track your emotional journey
      - generic [ref=e9]:
        - heading "This Week's Progress" [level=3] [ref=e11]
        - generic [ref=e13]:
          - generic [ref=e15]:
            - generic [ref=e16]: Check-in Completion
            - generic [ref=e17]: 2/7
          - generic [ref=e21]:
            - generic [ref=e22]: Emotional Trend
            - generic [ref=e23]: Medium
          - paragraph [ref=e30]: Keep building your emotional awareness habits
      - generic [ref=e31]:
        - generic [ref=e32]:
          - generic [ref=e35]: "1"
          - generic [ref=e36]: Current Streak
        - generic [ref=e37]:
          - generic [ref=e44]: "10"
          - generic [ref=e45]: Longest Streak
      - generic [ref=e47]:
        - generic [ref=e48]:
          - button [ref=e49]
          - heading "December 2026" [level=3] [ref=e52]
          - button [ref=e53]
        - generic [ref=e56]:
          - generic [ref=e57]: S
          - generic [ref=e58]: M
          - generic [ref=e59]: T
          - generic [ref=e60]: W
          - generic [ref=e61]: T
          - generic [ref=e62]: F
          - generic [ref=e63]: S
        - generic [ref=e64]:
          - generic [ref=e67]: "1"
          - generic [ref=e68]: "2"
          - generic [ref=e69]: "3"
          - generic [ref=e70]: "4"
          - generic [ref=e71]: "5"
          - generic [ref=e72]: "6"
          - generic [ref=e73]: "7"
          - generic [ref=e74]: "8"
          - generic [ref=e75]: "9"
          - generic [ref=e76]: "10"
          - generic [ref=e77]: "11"
          - generic [ref=e78]: "12"
          - generic [ref=e79]: "13"
          - generic [ref=e80]: "14"
          - generic [ref=e81]: "15"
          - generic [ref=e82]: "16"
          - generic [ref=e83]: "17"
          - generic [ref=e84]: "18"
          - generic [ref=e85]: "19"
          - generic [ref=e86]: "20"
          - generic [ref=e87]: "21"
          - generic [ref=e88]: "22"
          - generic [ref=e89]: "23"
          - generic [ref=e90]: "24"
          - generic [ref=e91]: "25"
          - generic [ref=e92]: "26"
          - generic [ref=e93]: "27"
          - generic [ref=e94]: "28"
          - generic [ref=e95]: "29"
          - generic [ref=e96]: "30"
          - generic [ref=e97]: "31"
        - generic [ref=e98]: Completed check-in
      - generic [ref=e102]:
        - generic [ref=e103]:
          - heading "Stress Level Trends" [level=3] [ref=e104]
          - generic [ref=e105]:
            - button "7 Days" [ref=e106]
            - button "30 Days" [ref=e107]
            - button "6 Months" [ref=e108]
            - button "1 Year" [ref=e109]
        - img [ref=e113]:
          - generic [ref=e118]:
            - generic [ref=e119]: Dec 8
            - generic [ref=e121]: Dec 9
            - generic [ref=e123]: Dec 10
            - generic [ref=e125]: Dec 11
            - generic [ref=e127]: Dec 12
            - generic [ref=e129]: Dec 13
            - generic [ref=e131]: Dec 15
          - generic [ref=e134]:
            - generic [ref=e135]: "0"
            - generic [ref=e137]: "3"
            - generic [ref=e139]: "6"
            - generic [ref=e141]: "10"
        - generic [ref=e149]:
          - generic [ref=e150]: Stress Level (0-10)
          - generic [ref=e153]: Lower is better
      - generic [ref=e155]:
        - generic [ref=e160]:
          - heading "Hidden Trigger Detector" [level=3] [ref=e161]
          - paragraph [ref=e162]: AI correlation of journal patterns with stress levels
        - generic [ref=e165]:
          - generic [ref=e166]:
            - generic [ref=e167]: Meetings & Deadlines
            - generic [ref=e168]: Medium Impact
          - generic [ref=e169]: 1x detected
          - paragraph [ref=e171]: Patterns show a slight increase in anxiety before major obligations.
      - generic [ref=e172]:
        - heading "Check-In History" [level=3] [ref=e173]
        - generic [ref=e174]:
          - generic [ref=e177] [cursor=pointer]:
            - generic [ref=e178]: 😐
            - generic [ref=e180]:
              - generic [ref=e181]: Today
              - generic [ref=e183]:
                - generic [ref=e184]: Stress Level
                - generic [ref=e185]: 5/10
              - generic [ref=e189]: calm
              - paragraph [ref=e193]: Thank you for checking in today. You're building healthy self-awareness habits.
          - generic [ref=e196] [cursor=pointer]:
            - generic [ref=e197]: 😐
            - generic [ref=e199]:
              - generic [ref=e200]: Dec 9, 2026
              - generic [ref=e202]:
                - generic [ref=e203]: Stress Level
                - generic [ref=e204]: 5/10
              - generic [ref=e208]: calm
              - paragraph [ref=e212]: Thank you for checking in today. You're building healthy self-awareness habits.
          - generic [ref=e215] [cursor=pointer]:
            - generic [ref=e216]: 😐
            - generic [ref=e218]:
              - generic [ref=e219]: Nov 17, 2026
              - generic [ref=e221]:
                - generic [ref=e222]: Stress Level
                - generic [ref=e223]: 7/10
              - generic [ref=e227]: calm, grateful
              - paragraph [ref=e231]: Your stress level is quite high today. Consider taking short breaks and practicing deep breathing.
          - generic [ref=e234] [cursor=pointer]:
            - generic [ref=e235]: 😐
            - generic [ref=e237]:
              - generic [ref=e238]: Nov 17, 2026
              - generic [ref=e240]:
                - generic [ref=e241]: Stress Level
                - generic [ref=e242]: 7/10
              - generic [ref=e246]: calm, grateful
              - paragraph [ref=e250]: Your stress level is quite high today. Consider taking short breaks and practicing deep breathing.
          - button "Load More (23 remaining)" [ref=e252]
    - generic [ref=e254]:
      - button "Home" [ref=e255]
      - button "Journal" [active] [ref=e260]
      - button [ref=e264]:
        - img "Otto AI" [ref=e265]
      - button "Explore" [ref=e266]
      - button "Profile" [ref=e271]
  - generic [aria-hidden] [ref=e276]: "0"
```

# Test source

```ts
  1   | import { expect, test } from '@playwright/test';
  2   | import { login, openTab, requireAccount } from '../e2e/helpers';
  3   | import { CARD_TEXT, MESSAGE_RE, fillCheckInUntilComplete, openCheckIn, pageAlive, record, shot, watch } from './util';
  4   | 
  5   | // M10 (Zanesljivost – odpornost na napake): delež obvladanih simuliranih odpovedi.
  6   | // X = scenariji, kjer aplikacija (1) ne odpove, (2) pokaže razumljivo sporočilo in (3) ne izgubi vnosa / vsi scenariji.
  7   | // Ustreza: X = 1,00. Delno: X ≥ 0,80 in noben vnos ni izgubljen. Ne ustreza: sicer.
  8   | // S1 odda pravo dnevno prijavo testnega uporabnika (pogoj: danes še ni oddana).
  9   | 
  10  | test.describe('M10 odpornost na napake', () => {
  11  |   test('S1: izguba povezave med oddajo dnevne prijave', async ({ page, context }) => {
  12  |     test.setTimeout(240_000);
  13  |     requireAccount('user');
  14  |     const { errors, dialogs } = watch(page);
  15  |     await login(page, 'user');
  16  |     if (!(await openCheckIn(page))) {
  17  |       record('M10', { scenarij: 'S1 izguba povezave med oddajo prijave', status: 'NI IZVEDENO: dnevna prijava je danes že oddana' });
  18  |       test.skip(true, 'dnevna prijava je danes že oddana');
  19  |     }
  20  |     await fillCheckInUntilComplete(page, `Presoja M10-S1 ${new Date().toISOString()}`);
  21  |     await context.setOffline(true);
  22  |     await page.getByRole('button', { name: 'Complete Check-In' }).click({ timeout: 30_000 });
  23  |     await page.waitForTimeout(10_000);
  24  |     const sporocilo = [...dialogs, (await page.locator('body').innerText()).match(MESSAGE_RE)?.[0] ?? ''].filter(Boolean).join(' | ');
  25  |     const zaslon1 = await shot(page, 'M10_S1_brez_povezave');
  26  |     await context.setOffline(false);
  27  |     await page.waitForTimeout(20_000); // čas, da Firestore pošlje zapis iz čakalne vrste
  28  |     await page.reload();
  29  |     await expect(page.getByRole('button', { name: 'Journal', exact: true })).toBeVisible({ timeout: 60_000 });
  30  |     await page.waitForTimeout(8_000);
  31  |     const vnosOhranjen = !(await page.getByText(CARD_TEXT).isVisible().catch(() => false));
  32  |     const neOdpove = errors.length === 0 && (await pageAlive(page));
  33  |     record('M10', {
  34  |       scenarij: 'S1 izguba povezave med oddajo prijave', ne_odpove: neOdpove, sporocilo: sporocilo || '(ni sporočila)', vnos_ohranjen: vnosOhranjen,
  35  |       neujete_izjeme: errors, izpolnjeno: neOdpove && !!sporocilo && vnosOhranjen, zaslon_brez_povezave: zaslon1, zaslon_po: await shot(page, 'M10_S1_po_povezavi'),
  36  |     });
  37  |     expect.soft(neOdpove, `aplikacija ne sme odpovedati (izjeme: ${errors.join(' / ')})`).toBe(true);
  38  |     expect.soft(sporocilo, 'pričakovano sporočilo o izgubi povezave').not.toBe('');
  39  |     expect.soft(vnosOhranjen, 'vnos se ne sme izgubiti').toBe(true);
  40  |   });
  41  | 
  42  |   test('S2: Firestore nedosegljiv', async ({ page }) => {
  43  |     requireAccount('user');
  44  |     const { errors, dialogs } = watch(page);
  45  |     await login(page, 'user');
  46  |     let prestrezeno = 0;
  47  |     await page.route(/firestore\.googleapis\.com/, (r) => { prestrezeno++; return r.abort('connectionrefused'); });
  48  |     await page.reload();
  49  |     await page.waitForTimeout(15_000);
  50  |     const t1 = await page.locator('body').innerText();
  51  |     const zaslon1 = await shot(page, 'M10_S2_po_nalaganju');
  52  |     const odjavljen = await page.getByRole('heading', { name: 'Log in' }).isVisible().catch(() => false);
  53  |     await page.getByRole('button', { name: 'Explore', exact: true }).click({ timeout: 15_000 }).catch(() => {});
  54  |     await page.waitForTimeout(5_000);
  55  |     const t2 = await page.locator('body').innerText();
  56  |     const sporocilo = [...dialogs, t1.match(MESSAGE_RE)?.[0] ?? '', t2.match(MESSAGE_RE)?.[0] ?? ''].filter(Boolean).join(' | ');
  57  |     const neOdpove = errors.length === 0 && (await pageAlive(page)) && !odjavljen;
  58  |     record('M10', {
  59  |       scenarij: 'S2 Firestore nedosegljiv', prestrezenih_zahtev: prestrezeno, ne_odpove: neOdpove, uporabnik_videti_odjavljen: odjavljen,
  60  |       sporocilo: sporocilo || '(ni sporočila)', vnos_ohranjen: 'ni vnosa', neujete_izjeme: errors, izpolnjeno: neOdpove && !!sporocilo,
  61  |       zaslon: zaslon1,
  62  |     });
  63  |     expect.soft(neOdpove, `aplikacija ne sme odpovedati (izjeme: ${errors.join(' / ')}; odjavljen: ${odjavljen})`).toBe(true);
  64  |     expect.soft(sporocilo, 'pričakovano sporočilo, da podatki niso dosegljivi').not.toBe('');
  65  |   });
  66  | 
  67  |   test('S3: odpoved Gemini (HTTP 503)', async ({ page }) => {
  68  |     requireAccount('user');
  69  |     const { errors, dialogs } = watch(page);
  70  |     let prestrezeno = 0;
  71  |     await page.route(/(firebasevertexai|generativelanguage|aiplatform)\.googleapis\.com/, (r) => {
  72  |       prestrezeno++;
  73  |       return r.fulfill({ status: 503, contentType: 'application/json', body: '{"error":{"code":503,"message":"Service Unavailable"}}' });
  74  |     });
  75  |     await login(page, 'user');
  76  |     await page.waitForTimeout(15_000);
  77  |     const t1 = await page.locator('body').innerText();
  78  |     const zaslon1 = await shot(page, 'M10_S3_domov');
  79  |     await openTab(page, 'Journal');
  80  |     await page.waitForTimeout(10_000);
  81  |     const t2 = await page.locator('body').innerText();
  82  |     const sporocilo = [...dialogs, t1.match(MESSAGE_RE)?.[0] ?? '', t2.match(MESSAGE_RE)?.[0] ?? ''].filter(Boolean).join(' | ');
  83  |     const neOdpove = errors.length === 0 && (await pageAlive(page));
  84  |     record('M10', {
  85  |       scenarij: 'S3 odpoved Gemini', prestrezenih_zahtev: prestrezeno, ne_odpove: neOdpove, sporocilo: sporocilo || '(ni sporočila)',
  86  |       vnos_ohranjen: 'ni vnosa', opomba: prestrezeno === 0 ? 'Gemini na teh zaslonih ni bil klican – scenarij ni veljaven' : '',
  87  |       neujete_izjeme: errors, izpolnjeno: neOdpove && !!sporocilo, zaslon_domov: zaslon1, zaslon_journal: await shot(page, 'M10_S3_journal'),
  88  |     });
  89  |     expect.soft(prestrezeno, 'Gemini mora biti vsaj enkrat klican, sicer scenarij ni veljaven').toBeGreaterThan(0);
  90  |     expect.soft(neOdpove, `aplikacija ne sme odpovedati (izjeme: ${errors.join(' / ')})`).toBe(true);
> 91  |     expect.soft(sporocilo, 'pričakovano sporočilo, da priporočila niso na voljo').not.toBe('');
      |                                                                                       ^ Error: pričakovano sporočilo, da priporočila niso na voljo
  92  |   });
  93  | 
  94  |   test('S4: počasno omrežje (latenca 400 ms, 50 kB/s)', async ({ page, context }) => {
  95  |     requireAccount('user');
  96  |     const { errors } = watch(page);
  97  |     await login(page, 'user');
  98  |     const cdp = await context.newCDPSession(page);
  99  |     await cdp.send('Network.enable');
  100 |     await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 400, downloadThroughput: 50 * 1024, uploadThroughput: 20 * 1024 });
  101 |     const casi: Record<string, number> = {};
  102 |     let indikator = false;
  103 |     for (const tab of ['Journal', 'Explore', 'Home']) {
  104 |       const t0 = Date.now();
  105 |       await openTab(page, tab);
  106 |       await page.waitForTimeout(300);
  107 |       if (await page.getByText(/loading/i).first().isVisible().catch(() => false)) indikator = true;
  108 |       await expect(page.getByText(/loading/i).first()).toBeHidden({ timeout: 60_000 }).catch(() => {});
  109 |       casi[tab] = Date.now() - t0;
  110 |       await shot(page, `M10_S4_${tab}`);
  111 |     }
  112 |     const neOdpove = errors.length === 0 && (await pageAlive(page));
  113 |     record('M10', {
  114 |       scenarij: 'S4 počasno omrežje', casi_ms: casi, indikator_nalaganja_viden: indikator, ne_odpove: neOdpove,
  115 |       sporocilo: 'ni potrebno (ni napake, le počasnost)', vnos_ohranjen: 'ni vnosa', neujete_izjeme: errors, izpolnjeno: neOdpove,
  116 |     });
  117 |     expect(neOdpove, `aplikacija ne sme odpovedati (izjeme: ${errors.join(' / ')})`).toBe(true);
  118 |   });
  119 | });
  120 | 
```