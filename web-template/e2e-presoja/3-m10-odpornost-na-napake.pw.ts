import { expect, test } from '@playwright/test';
import { login, openTab, requireAccount } from '../e2e/helpers';
import { CARD_TEXT, MESSAGE_RE, fillCheckInUntilComplete, openCheckIn, pageAlive, record, shot, watch } from './util';

// M10 (Zanesljivost – odpornost na napake): delež obvladanih simuliranih odpovedi.
// X = scenariji, kjer aplikacija (1) ne odpove, (2) pokaže razumljivo sporočilo in (3) ne izgubi vnosa / vsi scenariji.
// Ustreza: X = 1,00. Delno: X ≥ 0,80 in noben vnos ni izgubljen. Ne ustreza: sicer.
// S1 odda pravo dnevno prijavo testnega uporabnika (pogoj: danes še ni oddana).

test.describe('M10 odpornost na napake', () => {
  test('S1: izguba povezave med oddajo dnevne prijave', async ({ page, context }) => {
    test.setTimeout(240_000);
    requireAccount('user');
    const { errors, dialogs } = watch(page);
    await login(page, 'user');
    if (!(await openCheckIn(page))) {
      record('M10', { scenarij: 'S1 izguba povezave med oddajo prijave', status: 'NI IZVEDENO: dnevna prijava je danes že oddana' });
      test.skip(true, 'dnevna prijava je danes že oddana');
    }
    await fillCheckInUntilComplete(page, `Presoja M10-S1 ${new Date().toISOString()}`);
    await context.setOffline(true);
    await page.getByRole('button', { name: 'Complete Check-In' }).click({ timeout: 30_000 });
    await page.waitForTimeout(10_000);
    const sporocilo = [...dialogs, (await page.locator('body').innerText()).match(MESSAGE_RE)?.[0] ?? ''].filter(Boolean).join(' | ');
    const zaslon1 = await shot(page, 'M10_S1_brez_povezave');
    await context.setOffline(false);
    await page.waitForTimeout(20_000); // čas, da Firestore pošlje zapis iz čakalne vrste
    await page.reload();
    await expect(page.getByRole('button', { name: 'Journal', exact: true })).toBeVisible({ timeout: 60_000 });
    await page.waitForTimeout(8_000);
    const vnosOhranjen = !(await page.getByText(CARD_TEXT).isVisible().catch(() => false));
    const neOdpove = errors.length === 0 && (await pageAlive(page));
    record('M10', {
      scenarij: 'S1 izguba povezave med oddajo prijave', ne_odpove: neOdpove, sporocilo: sporocilo || '(ni sporočila)', vnos_ohranjen: vnosOhranjen,
      neujete_izjeme: errors, izpolnjeno: neOdpove && !!sporocilo && vnosOhranjen, zaslon_brez_povezave: zaslon1, zaslon_po: await shot(page, 'M10_S1_po_povezavi'),
    });
    expect.soft(neOdpove, `aplikacija ne sme odpovedati (izjeme: ${errors.join(' / ')})`).toBe(true);
    expect.soft(sporocilo, 'pričakovano sporočilo o izgubi povezave').not.toBe('');
    expect.soft(vnosOhranjen, 'vnos se ne sme izgubiti').toBe(true);
  });

  test('S2: Firestore nedosegljiv', async ({ page }) => {
    requireAccount('user');
    const { errors, dialogs } = watch(page);
    await login(page, 'user');
    let prestrezeno = 0;
    await page.route(/firestore\.googleapis\.com/, (r) => { prestrezeno++; return r.abort('connectionrefused'); });
    await page.reload();
    await page.waitForTimeout(15_000);
    const t1 = await page.locator('body').innerText();
    const zaslon1 = await shot(page, 'M10_S2_po_nalaganju');
    const odjavljen = await page.getByRole('heading', { name: 'Log in' }).isVisible().catch(() => false);
    await page.getByRole('button', { name: 'Explore', exact: true }).click({ timeout: 15_000 }).catch(() => {});
    await page.waitForTimeout(5_000);
    const t2 = await page.locator('body').innerText();
    const sporocilo = [...dialogs, t1.match(MESSAGE_RE)?.[0] ?? '', t2.match(MESSAGE_RE)?.[0] ?? ''].filter(Boolean).join(' | ');
    const neOdpove = errors.length === 0 && (await pageAlive(page)) && !odjavljen;
    record('M10', {
      scenarij: 'S2 Firestore nedosegljiv', prestrezenih_zahtev: prestrezeno, ne_odpove: neOdpove, uporabnik_videti_odjavljen: odjavljen,
      sporocilo: sporocilo || '(ni sporočila)', vnos_ohranjen: 'ni vnosa', neujete_izjeme: errors, izpolnjeno: neOdpove && !!sporocilo,
      zaslon: zaslon1,
    });
    expect.soft(neOdpove, `aplikacija ne sme odpovedati (izjeme: ${errors.join(' / ')}; odjavljen: ${odjavljen})`).toBe(true);
    expect.soft(sporocilo, 'pričakovano sporočilo, da podatki niso dosegljivi').not.toBe('');
  });

  test('S3: odpoved Gemini (HTTP 503)', async ({ page }) => {
    requireAccount('user');
    const { errors, dialogs } = watch(page);
    let prestrezeno = 0;
    await page.route(/(firebasevertexai|generativelanguage|aiplatform)\.googleapis\.com/, (r) => {
      prestrezeno++;
      return r.fulfill({ status: 503, contentType: 'application/json', body: '{"error":{"code":503,"message":"Service Unavailable"}}' });
    });
    await login(page, 'user');
    await page.waitForTimeout(15_000);
    const t1 = await page.locator('body').innerText();
    const zaslon1 = await shot(page, 'M10_S3_domov');
    await openTab(page, 'Journal');
    await page.waitForTimeout(10_000);
    const t2 = await page.locator('body').innerText();
    const sporocilo = [...dialogs, t1.match(MESSAGE_RE)?.[0] ?? '', t2.match(MESSAGE_RE)?.[0] ?? ''].filter(Boolean).join(' | ');
    const neOdpove = errors.length === 0 && (await pageAlive(page));
    record('M10', {
      scenarij: 'S3 odpoved Gemini', prestrezenih_zahtev: prestrezeno, ne_odpove: neOdpove, sporocilo: sporocilo || '(ni sporočila)',
      vnos_ohranjen: 'ni vnosa', opomba: prestrezeno === 0 ? 'Gemini na teh zaslonih ni bil klican – scenarij ni veljaven' : '',
      neujete_izjeme: errors, izpolnjeno: neOdpove && !!sporocilo, zaslon_domov: zaslon1, zaslon_journal: await shot(page, 'M10_S3_journal'),
    });
    expect.soft(prestrezeno, 'Gemini mora biti vsaj enkrat klican, sicer scenarij ni veljaven').toBeGreaterThan(0);
    expect.soft(neOdpove, `aplikacija ne sme odpovedati (izjeme: ${errors.join(' / ')})`).toBe(true);
    expect.soft(sporocilo, 'pričakovano sporočilo, da priporočila niso na voljo').not.toBe('');
  });

  test('S4: počasno omrežje (latenca 400 ms, 50 kB/s)', async ({ page, context }) => {
    requireAccount('user');
    const { errors } = watch(page);
    await login(page, 'user');
    const cdp = await context.newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 400, downloadThroughput: 50 * 1024, uploadThroughput: 20 * 1024 });
    const casi: Record<string, number> = {};
    let indikator = false;
    for (const tab of ['Journal', 'Explore', 'Home']) {
      const t0 = Date.now();
      await openTab(page, tab);
      await page.waitForTimeout(300);
      if (await page.getByText(/loading/i).first().isVisible().catch(() => false)) indikator = true;
      await expect(page.getByText(/loading/i).first()).toBeHidden({ timeout: 60_000 }).catch(() => {});
      casi[tab] = Date.now() - t0;
      await shot(page, `M10_S4_${tab}`);
    }
    const neOdpove = errors.length === 0 && (await pageAlive(page));
    record('M10', {
      scenarij: 'S4 počasno omrežje', casi_ms: casi, indikator_nalaganja_viden: indikator, ne_odpove: neOdpove,
      sporocilo: 'ni potrebno (ni napake, le počasnost)', vnos_ohranjen: 'ni vnosa', neujete_izjeme: errors, izpolnjeno: neOdpove,
    });
    expect(neOdpove, `aplikacija ne sme odpovedati (izjeme: ${errors.join(' / ')})`).toBe(true);
  });
});
