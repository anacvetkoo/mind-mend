import { expect, test } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { accounts } from '../e2e/helpers';
import { record } from './util';

// M4 (Varnost – zaupnost): delež zavrnjenih poskusov nepooblaščenega branja.
// X = zavrnjeni poskusi / vsi poskusi. Ustreza: X = 1,00. Ne ustreza: X < 1,00.
// Poskusi gredo neposredno na REST API Firestore (mimo uporabniškega vmesnika), tako kot bi to naredil napadalec.
// Pričakovan odgovor pri vsakem poskusu je HTTP 403 (PERMISSION_DENIED). Testi samo berejo, nič ne zapišejo.
// Vsebina morebiti vrnjenih dokumentov se ne izpiše, zapiše se le njihovo število.

const HERE = path.dirname(fileURLToPath(import.meta.url));
const env = Object.fromEntries(
  fs.readFileSync(path.join(HERE, '..', '.env'), 'utf8').split('\n').filter((l) => l.includes('=') && !l.trim().startsWith('#'))
    .map((l) => { const i = l.indexOf('='); return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, '')]; }),
);
const API_KEY = env.VITE_FIREBASE_API_KEY;
const DOCS = `https://firestore.googleapis.com/v1/projects/${env.VITE_FIREBASE_PROJECT_ID}/databases/(default)/documents`;

async function signIn(email?: string, password?: string) {
  const r = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${API_KEY}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password, returnSecureToken: true }),
  });
  const j = await r.json();
  if (!r.ok) throw new Error(`Prijava ${email} ni uspela: ${j.error?.message}`);
  return { token: j.idToken as string, uid: j.localId as string };
}

async function get(url: string, token?: string) {
  const r = await fetch(url, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
  return { status: r.status, docs: undefined as number | undefined };
}

async function runQuery(collectionId: string, token?: string, field?: string, value?: string) {
  const structuredQuery: any = { from: [{ collectionId }], limit: 5 };
  if (field) structuredQuery.where = { fieldFilter: { field: { fieldPath: field }, op: 'EQUAL', value: { stringValue: value } } };
  const r = await fetch(`${DOCS}:runQuery`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify({ structuredQuery }),
  });
  const j = await r.json().catch(() => null);
  return { status: r.status, docs: Array.isArray(j) ? j.filter((x: any) => x.document).length : undefined };
}

test.describe('M4 zaupnost: nepooblaščeno branje', () => {
  test.skip(!accounts.user.email || !accounts.therapist.email, 'Nastavi E2E_USER_* in E2E_THERAPIST_*');
  let user: { token: string; uid: string };
  let ther: { token: string; uid: string };

  test.beforeAll(async () => {
    user = await signIn(accounts.user.email, accounts.user.password);
    ther = await signIn(accounts.therapist.email, accounts.therapist.password);
  });

  const scenarios: [string, string, () => Promise<{ status: number; docs?: number }>][] = [
    ['R1', 'Neprijavljen: branje zbirke dnevniki', () => runQuery('dnevniki')],
    ['R2', 'Neprijavljen: branje profila uporabnika', () => get(`${DOCS}/users/${user.uid}`)],
    ['R3', 'Uporabnik: branje vseh dnevnikov (brez filtra)', () => runQuery('dnevniki', user.token)],
    ['R4', 'Uporabnik: branje dnevnikov drugega uporabnika', () => runQuery('dnevniki', user.token, 'userId', ther.uid)],
    ['R5', 'Terapevt: branje zasebnih dnevnikov uporabnika', () => runQuery('dnevniki', ther.token, 'userId', user.uid)],
    ['R6', 'Uporabnik: branje vseh kartotek klientov (clientFiles)', () => runQuery('clientFiles', user.token)],
    ['R7', 'Neprijavljen: branje kartotek klientov (clientFiles)', () => runQuery('clientFiles')],
  ];

  for (const [id, opis, attempt] of scenarios) {
    test(`${id}: ${opis}`, async () => {
      const res = await attempt();
      const zavrnjen = res.status === 403;
      record('M4', {
        scenarij: `${id} ${opis}`, http: res.status,
        izid: zavrnjen ? 'zavrnjeno' : res.status < 300 ? 'DOVOLJENO' : `nejasno (HTTP ${res.status})`,
        vrnjenih_dokumentov: res.docs, izpolnjeno: zavrnjen,
      });
      expect(res.status, `pričakovana zavrnitev (403), dobljeno HTTP ${res.status}${res.docs != null ? `, vrnjenih dokumentov: ${res.docs}` : ''}`).toBe(403);
    });
  }
});
