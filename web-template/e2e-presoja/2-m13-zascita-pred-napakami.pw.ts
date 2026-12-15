import { expect, test, type Page } from '@playwright/test';
import { login, openApp, openTab, requireAccount } from '../e2e/helpers';
import { goToQuestion3, openCheckIn, record, shot, watch } from './util';

// M13 (Zmožnost interakcije – zaščita pred napakami uporabnika).
// X = vnosi, ki so zavrnjeni IN imajo sporočilo ob polju / vsi neveljavni vnosi.
// Ustreza: X ≥ 0,95. Delno: 0,80 ≤ X < 0,95. Ne ustreza: X < 0,80.
// Vnosi V1–V4 in V6 so v tej datoteki. V5 (dvojna dnevna prijava) je v 4-m13-v5-dvojna-prijava.pw.ts,
// ker zahteva že oddano prijavo (odda jo test M10 S1).
// Ali je sporočilo tudi "jasno", oceni ocenjevalec iz zapisanega besedila in posnetkov zaslona.

async function gotoUserSignUp(page: Page) {
  await openApp(page);
  await page.getByRole('button', { name: /Don't have an account\?/ }).click();
  await page.getByRole('button', { name: /Continue as User/ }).click();
  await expect(page.getByPlaceholder('Email')).toBeVisible();
}

async function fillOtherRequired(page: Page) {
  const inputs = page.locator('form input[required]');
  for (let i = 0; i < (await inputs.count()); i++) {
    const el = inputs.nth(i);
    const type = (await el.getAttribute('type')) || 'text';
    if (type === 'checkbox') { await el.check().catch(() => {}); continue; }
    if ((await el.inputValue()) === '' && ['text', 'tel', 'date'].includes(type)) await el.fill(type === 'date' ? '1990-01-01' : 'E2E Test');
  }
}

function zapisi(vnos: string, r: { zavrnjen: boolean; sporocilo: string; ob_polju: boolean; vrsta: string; zaslon: string; opomba?: string }) {
  record('M13', { vnos, ...r, izpolnjeno: r.zavrnjen && r.ob_polju });
  expect.soft(r.zavrnjen, 'neveljaven vnos mora biti zavrnjen').toBe(true);
  expect.soft(r.ob_polju, `pričakovano sporočilo ob polju, dobljeno: ${r.sporocilo || 'brez sporočila'} (${r.vrsta})`).toBe(true);
}

test.describe('M13 zaščita pred napakami uporabnika', () => {
  test('V1: prazen odgovor v dnevni prijavi', async ({ page }) => {
    requireAccount('user');
    await login(page, 'user');
    if (!(await openCheckIn(page))) {
      record('M13', { vnos: 'V1 prazen odgovor v dnevni prijavi', status: 'NI IZVEDENO: dnevna prijava je danes že oddana' });
      test.skip(true, 'dnevna prijava je danes že oddana');
    }
    await goToQuestion3(page);
    await page.locator('textarea').fill('');
    const next = page.getByRole('button', { name: /^(Next|Complete Check-In)/ });
    const zavrnjen = (await next.isDisabled()) && (await page.getByText('Question 3 of 10').isVisible());
    const sporocilo = (await page.locator('body').innerText()).match(/[^\n]*(required|obvezn|please enter|prosim|vnesi)[^\n]*/i)?.[0] ?? '';
    zapisi('V1 prazen odgovor v dnevni prijavi', { zavrnjen, sporocilo, ob_polju: !!sporocilo, vrsta: sporocilo ? 'besedilo ob polju' : 'gumb Next je samo onemogočen', zaslon: await shot(page, 'M13_V1') });
  });

  test('V2: predolgo besedilo v dnevni prijavi (20 000 znakov)', async ({ page }) => {
    requireAccount('user');
    await login(page, 'user');
    if (!(await openCheckIn(page))) {
      record('M13', { vnos: 'V2 predolgo besedilo', status: 'NI IZVEDENO: dnevna prijava je danes že oddana' });
      test.skip(true, 'dnevna prijava je danes že oddana');
    }
    await goToQuestion3(page);
    await page.locator('textarea').fill('a'.repeat(20_000));
    const dolzina = (await page.locator('textarea').inputValue()).length;
    const next = page.getByRole('button', { name: /^(Next|Complete Check-In)/ });
    const zavrnjen = dolzina < 20_000 || (await next.isDisabled());
    const sporocilo = (await page.locator('body').innerText()).match(/[^\n]*(too long|predolg|maximum|največ|characters|znakov)[^\n]*/i)?.[0] ?? '';
    zapisi('V2 predolgo besedilo', { zavrnjen, sporocilo, ob_polju: !!sporocilo, vrsta: `sprejetih znakov: ${dolzina}`, zaslon: await shot(page, 'M13_V2') });
  });

  test('V3: neveljaven e-naslov pri registraciji', async ({ page }) => {
    await gotoUserSignUp(page);
    await page.getByPlaceholder('Email').fill('to-ni-email');
    await page.getByPlaceholder('Password', { exact: true }).fill('Veljavno123!');
    await page.getByPlaceholder('Confirm Password').fill('Veljavno123!');
    await fillOtherRequired(page);
    await page.locator('form').first().evaluate((f: HTMLFormElement) => f.requestSubmit());
    await page.waitForTimeout(2000);
    const v = await page.getByPlaceholder('Email').evaluate((el: HTMLInputElement) => ({ neveljaven: !el.validity.valid, msg: el.validationMessage }));
    const ostal = await page.getByPlaceholder('Email').isVisible();
    zapisi('V3 neveljaven e-naslov', { zavrnjen: v.neveljaven && ostal, sporocilo: v.msg, ob_polju: !!v.msg, vrsta: 'sporočilo brskalnika (HTML5) ob polju', zaslon: await shot(page, 'M13_V3') });
  });

  test('V4: šibko geslo pri registraciji', async ({ page }) => {
    const { dialogs } = watch(page);
    await gotoUserSignUp(page);
    await page.getByPlaceholder('Email').fill(`e2e.presoja.${Date.now()}@example.com`);
    await page.getByPlaceholder('Password', { exact: true }).fill('123');
    await page.getByPlaceholder('Confirm Password').fill('123');
    await fillOtherRequired(page);
    await page.locator('form').first().evaluate((f: HTMLFormElement) => f.requestSubmit());
    await page.waitForTimeout(6000);
    const html5 = await page.getByPlaceholder('Password', { exact: true }).evaluate((el: HTMLInputElement) => el.validationMessage).catch(() => '');
    const ostal = await page.getByPlaceholder('Password', { exact: true }).isVisible().catch(() => false);
    const vObrazcu = (await page.locator('p.text-red-500, [role="alert"]').allInnerTexts().catch(() => [])).join(' | ');
    const sporocilo = html5 || vObrazcu || dialogs.join(' | ');
    zapisi('V4 šibko geslo (123)', {
      zavrnjen: ostal, sporocilo, ob_polju: !!(html5 || vObrazcu),
      vrsta: html5 ? 'HTML5' : vObrazcu ? 'besedilo v obrazcu' : dialogs.length ? 'okno alert' : '-',
      opomba: ostal ? '' : 'Obrazec je izginil: preveri v Firebase Auth, ali je nastal račun e2e.presoja…@example.com',
      zaslon: await shot(page, 'M13_V4'),
    });
  });

  test('V6: objava vsebine brez naslova', async ({ page }) => {
    requireAccount('therapist');
    const { dialogs } = watch(page);
    await login(page, 'therapist');
    await openTab(page, 'My Content');
    await page.locator('[data-add-content-trigger]').click();
    await page.getByRole('button', { name: 'Publish Session' }).click();
    await page.waitForTimeout(2000);
    const ostal = await page.getByRole('heading', { name: 'Add New Content' }).isVisible();
    const html5 = await page.getByPlaceholder('e.g., Ocean Waves Meditation').evaluate((el: HTMLInputElement) => el.validationMessage).catch(() => '');
    zapisi('V6 objava brez naslova', {
      zavrnjen: ostal, sporocilo: html5 || dialogs.join(' | '), ob_polju: !!html5,
      vrsta: html5 ? 'HTML5 ob polju' : dialogs.length ? 'okno alert (ni ob polju)' : '-', zaslon: await shot(page, 'M13_V6'),
    });
  });
});
