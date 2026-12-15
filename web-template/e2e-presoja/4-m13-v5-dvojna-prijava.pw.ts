import { expect, test } from '@playwright/test';
import { login, requireAccount } from '../e2e/helpers';
import { CARD_TEXT, record, shot } from './util';

// M13, vnos V5: druga dnevna prijava isti dan. Teče po testu M10 S1, ki prijavo odda.
test('V5: dvojna dnevna prijava isti dan', async ({ page }) => {
  requireAccount('user');
  await login(page, 'user');
  await expect(page.getByRole('button', { name: 'Journal', exact: true })).toBeVisible({ timeout: 60_000 });
  await page.waitForTimeout(8_000);
  if (await page.getByText(CARD_TEXT).isVisible().catch(() => false)) {
    record('M13', { vnos: 'V5 dvojna dnevna prijava', status: 'NI IZVEDENO: prijava danes še ni oddana' });
    test.skip(true, 'prijava danes še ni oddana');
  }
  const sporocilo = (await page.locator('body').innerText()).match(/[^\n]*(checked in today|already|že oddal|come back tomorrow)[^\n]*/i)?.[0] ?? '';
  record('M13', {
    vnos: 'V5 dvojna dnevna prijava', zavrnjen: true, sporocilo, ob_polju: !!sporocilo,
    vrsta: 'kartica za prijavo se ne prikaže, namesto nje je sporočilo na istem mestu', izpolnjeno: !!sporocilo, zaslon: await shot(page, 'M13_V5'),
  });
  expect(sporocilo, 'pričakovano sporočilo, da je prijava že oddana').not.toBe('');
});
