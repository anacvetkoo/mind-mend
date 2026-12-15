import { expect, type Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

export const OUT = process.env.PRESOJA_OUT as string;

/** Zapiše rezultat enega scenarija v <OUT>/<metrika>.jsonl. Polje "izpolnjeno" uporabi povzetek. */
export function record(metric: string, row: Record<string, unknown>) {
  fs.mkdirSync(OUT, { recursive: true });
  fs.appendFileSync(path.join(OUT, `${metric}.jsonl`), JSON.stringify({ cas: new Date().toISOString(), ...row }) + '\n');
}

/** Posnetek zaslona kot dokaz (<OUT>/zasloni). */
export async function shot(page: Page, name: string) {
  const dir = path.join(OUT, 'zasloni');
  fs.mkdirSync(dir, { recursive: true });
  await page.screenshot({ path: path.join(dir, `${name}.png`), fullPage: true, timeout: 15_000 }).catch(() => {});
  return `zasloni/${name}.png`;
}

/** Zbira neujete izjeme in sporočila oken alert/confirm (okna samodejno potrdi). */
export function watch(page: Page) {
  const errors: string[] = [];
  const dialogs: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e.message || e)));
  page.on('dialog', async (d) => { dialogs.push(d.message()); await d.accept().catch(() => {}); });
  return { errors, dialogs };
}

/** Stran ni prazna (ima vidno besedilo). */
export async function pageAlive(page: Page) {
  return ((await page.locator('body').innerText().catch(() => '')).trim().length > 20);
}

export const CARD_TEXT = 'Take a moment to reflect on your emotions';

/** Odpre dnevno prijavo. Vrne false, če je danes že oddana. */
export async function openCheckIn(page: Page) {
  const card = page.getByText(CARD_TEXT);
  if (!(await card.isVisible({ timeout: 20_000 }).catch(() => false))) return false;
  await card.click();
  const ok = await page.getByRole('heading', { name: 'Daily Check-In' }).isVisible({ timeout: 15_000 }).catch(() => false);
  return ok;
}

const nextBtn = (page: Page) => page.getByRole('button', { name: /^(Next|Complete Check-In)/ });

export async function waitQ(page: Page, n: number) {
  await expect(page.getByText(`Question ${n} of 10`)).toBeVisible();
  await expect(nextBtn(page)).toBeVisible();
}

/** Vpiše besedilo v polje vprašanja in ponavlja, dokler gumb ne postane omogočen
 *  (vprašanje se animirano zamenja, zato prvi vpis lahko pade v staro polje). */
async function fillText(page: Page, text: string) {
  await expect(async () => {
    await page.locator('textarea').fill(text);
    await expect(nextBtn(page)).toBeEnabled({ timeout: 2000 });
  }).toPass({ timeout: 20_000 });
}

/** Izpolni vprašanja 1–2 dnevne prijave in se ustavi na 3. vprašanju (prvo besedilno polje). */
export async function goToQuestion3(page: Page) {
  await waitQ(page, 1); await page.getByRole('button', { name: /Neutral/ }).click(); await nextBtn(page).click();
  await waitQ(page, 2); await page.getByRole('button', { name: /Calm/ }).click(); await nextBtn(page).click();
  await waitQ(page, 3);
}

/** Izpolni vseh 10 vprašanj in se ustavi tik pred klikom Complete Check-In. */
export async function fillCheckInUntilComplete(page: Page, marker: string) {
  await goToQuestion3(page);
  await fillText(page, marker); await nextBtn(page).click();
  await waitQ(page, 4); await nextBtn(page).click();
  await waitQ(page, 5); await page.getByRole('button', { name: /Good/ }).click(); await nextBtn(page).click();
  await waitQ(page, 6); await fillText(page, 'Sprehod.'); await nextBtn(page).click();
  await waitQ(page, 7); await nextBtn(page).click();
  await waitQ(page, 8); await nextBtn(page).click();
  await waitQ(page, 9); await fillText(page, 'Čaj.'); await nextBtn(page).click();
  await waitQ(page, 10); await fillText(page, 'Počitek.');
  await expect(page.getByRole('button', { name: 'Complete Check-In' })).toBeEnabled();
}

/** Besedila, ki uporabniku sporočijo težavo (slovensko ali angleško). */
export const MESSAGE_RE = /(povezav|internet|offline|connection|network|znova|try again|napak|error|could not|ni mogoče|unavailable|ni na voljo|failed|ni uspel|šlo narobe)/i;
