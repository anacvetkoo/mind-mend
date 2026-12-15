# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 3-m10-odpornost-na-napake.pw.ts >> M10 odpornost na napake >> S1: izguba povezave med oddajo dnevne prijave
- Location: e2e-presoja/3-m10-odpornost-na-napake.pw.ts:11:3

# Error details

```
Error: pričakovano sporočilo o izgubi povezave

expect(received).not.toBe(expected) // Object.is equality

Expected: not ""
```

# Page snapshot

```yaml
- generic [ref=f4e3]:
  - generic [ref=f4e5]:
    - generic [ref=f4e6]:
      - generic [ref=f4e7]:
        - heading "Good afternoon, lia!" [level=1] [ref=f4e8]
        - button "9+" [ref=f4e9]
      - paragraph [ref=f4e14]: How are you feeling today?
    - generic [ref=f4e18]:
      - heading "Done" [level=3] [ref=f4e23]
      - paragraph [ref=f4e24]: You've checked in today. Great job! 💜
    - generic [ref=f4e27]:
      - generic [ref=f4e33]:
        - generic [ref=f4e34]: "1"
        - generic [ref=f4e35]: Day Streak
      - generic [ref=f4e41]:
        - generic [ref=f4e42]: Medium
        - generic [ref=f4e43]: Weekly Trend
    - generic [ref=f4e51] [cursor=pointer]:
      - heading "Talk to a Professional" [level=4] [ref=f4e52]
      - paragraph [ref=f4e53]: Find a licensed therapist that fits your needs
    - generic [ref=f4e62] [cursor=pointer]:
      - heading "My Appointments" [level=4] [ref=f4e63]
      - paragraph [ref=f4e64]: View and manage your upcoming sessions
    - generic [ref=f4e67]:
      - heading "Otto's wellness tips just for you" [level=3] [ref=f4e69]
      - generic [ref=f4e70]:
        - paragraph [ref=f4e77]: Take a deep breath and give yourself credit for tracking your mood today. Every step counts! 💜
        - paragraph [ref=f4e84]: Establishing a consistent sleep pattern supports your brain's emotional processing and recovery.
        - generic [ref=f4e98] [cursor=pointer]:
          - heading "Deep Cognitive Analysis" [level=4] [ref=f4e99]
          - paragraph [ref=f4e100]: Explore core triggers, trends and full analysis across 10 logs
    - generic [ref=f4e103]:
      - generic [ref=f4e104]:
        - heading "Recommended Content" [level=3] [ref=f4e105]
        - button "See all" [ref=f4e106]
      - generic [ref=f4e107]: Based on your recent check-ins
      - generic [ref=f4e122] [cursor=pointer]:
        - generic [ref=f4e123]:
          - generic [ref=f4e124]: 1 min
          - generic [ref=f4e125]: EASY
        - heading "Reset Your Nervous System in Minutes" [level=4] [ref=f4e126]
        - paragraph [ref=f4e127]: When stress builds up, our minds get loud and our bodies tighten. This 7-step guided relaxation exercise—created by Sarah Jenkins, LCSW—is designed to help you hit the pause button, step out of "fight or flight" mode, and reconnect with the present moment. By combining evidence-based breathing techniques, somatic body awareness, and peaceful visualization, this exercise works quickly to lower your heart rate and ease mental fatigue. Whether you are dealing with midday work stress, struggling to wind down for sleep, or just need a quiet moment to yourself, this practice will help you anchor your mind and restore a sense of calm.
  - generic [ref=f4e129]:
    - button "Home" [ref=f4e130]
    - button "Journal" [ref=f4e135]
    - button [ref=f4e139]:
      - img "Otto AI" [ref=f4e140]
    - button "Explore" [ref=f4e141]
    - button "Profile" [ref=f4e146]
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
> 38  |     expect.soft(sporocilo, 'pričakovano sporočilo o izgubi povezave').not.toBe('');
      |                                                                           ^ Error: pričakovano sporočilo o izgubi povezave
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
  91  |     expect.soft(sporocilo, 'pričakovano sporočilo, da priporočila niso na voljo').not.toBe('');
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