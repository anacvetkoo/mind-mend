# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 1-m4-zaupnost.pw.ts >> M4 zaupnost: nepooblaščeno branje >> R6: Uporabnik: branje vseh kartotek klientov (clientFiles)
- Location: e2e-presoja/1-m4-zaupnost.pw.ts:69:5

# Error details

```
Error: pričakovana zavrnitev (403), dobljeno HTTP 200, vrnjenih dokumentov: 5

expect(received).toBe(expected) // Object.is equality

Expected: 403
Received: 200
```

# Test source

```ts
  1  | import { expect, test } from '@playwright/test';
  2  | import fs from 'node:fs';
  3  | import path from 'node:path';
  4  | import { fileURLToPath } from 'node:url';
  5  | import { accounts } from '../e2e/helpers';
  6  | import { record } from './util';
  7  | 
  8  | // M4 (Varnost – zaupnost): delež zavrnjenih poskusov nepooblaščenega branja.
  9  | // X = zavrnjeni poskusi / vsi poskusi. Ustreza: X = 1,00. Ne ustreza: X < 1,00.
  10 | // Poskusi gredo neposredno na REST API Firestore (mimo uporabniškega vmesnika), tako kot bi to naredil napadalec.
  11 | // Pričakovan odgovor pri vsakem poskusu je HTTP 403 (PERMISSION_DENIED). Testi samo berejo, nič ne zapišejo.
  12 | // Vsebina morebiti vrnjenih dokumentov se ne izpiše, zapiše se le njihovo število.
  13 | 
  14 | const HERE = path.dirname(fileURLToPath(import.meta.url));
  15 | const env = Object.fromEntries(
  16 |   fs.readFileSync(path.join(HERE, '..', '.env'), 'utf8').split('\n').filter((l) => l.includes('=') && !l.trim().startsWith('#'))
  17 |     .map((l) => { const i = l.indexOf('='); return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, '')]; }),
  18 | );
  19 | const API_KEY = env.VITE_FIREBASE_API_KEY;
  20 | const DOCS = `https://firestore.googleapis.com/v1/projects/${env.VITE_FIREBASE_PROJECT_ID}/databases/(default)/documents`;
  21 | 
  22 | async function signIn(email?: string, password?: string) {
  23 |   const r = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${API_KEY}`, {
  24 |     method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password, returnSecureToken: true }),
  25 |   });
  26 |   const j = await r.json();
  27 |   if (!r.ok) throw new Error(`Prijava ${email} ni uspela: ${j.error?.message}`);
  28 |   return { token: j.idToken as string, uid: j.localId as string };
  29 | }
  30 | 
  31 | async function get(url: string, token?: string) {
  32 |   const r = await fetch(url, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
  33 |   return { status: r.status, docs: undefined as number | undefined };
  34 | }
  35 | 
  36 | async function runQuery(collectionId: string, token?: string, field?: string, value?: string) {
  37 |   const structuredQuery: any = { from: [{ collectionId }], limit: 5 };
  38 |   if (field) structuredQuery.where = { fieldFilter: { field: { fieldPath: field }, op: 'EQUAL', value: { stringValue: value } } };
  39 |   const r = await fetch(`${DOCS}:runQuery`, {
  40 |     method: 'POST',
  41 |     headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
  42 |     body: JSON.stringify({ structuredQuery }),
  43 |   });
  44 |   const j = await r.json().catch(() => null);
  45 |   return { status: r.status, docs: Array.isArray(j) ? j.filter((x: any) => x.document).length : undefined };
  46 | }
  47 | 
  48 | test.describe('M4 zaupnost: nepooblaščeno branje', () => {
  49 |   test.skip(!accounts.user.email || !accounts.therapist.email, 'Nastavi E2E_USER_* in E2E_THERAPIST_*');
  50 |   let user: { token: string; uid: string };
  51 |   let ther: { token: string; uid: string };
  52 | 
  53 |   test.beforeAll(async () => {
  54 |     user = await signIn(accounts.user.email, accounts.user.password);
  55 |     ther = await signIn(accounts.therapist.email, accounts.therapist.password);
  56 |   });
  57 | 
  58 |   const scenarios: [string, string, () => Promise<{ status: number; docs?: number }>][] = [
  59 |     ['R1', 'Neprijavljen: branje zbirke dnevniki', () => runQuery('dnevniki')],
  60 |     ['R2', 'Neprijavljen: branje profila uporabnika', () => get(`${DOCS}/users/${user.uid}`)],
  61 |     ['R3', 'Uporabnik: branje vseh dnevnikov (brez filtra)', () => runQuery('dnevniki', user.token)],
  62 |     ['R4', 'Uporabnik: branje dnevnikov drugega uporabnika', () => runQuery('dnevniki', user.token, 'userId', ther.uid)],
  63 |     ['R5', 'Terapevt: branje zasebnih dnevnikov uporabnika', () => runQuery('dnevniki', ther.token, 'userId', user.uid)],
  64 |     ['R6', 'Uporabnik: branje vseh kartotek klientov (clientFiles)', () => runQuery('clientFiles', user.token)],
  65 |     ['R7', 'Neprijavljen: branje kartotek klientov (clientFiles)', () => runQuery('clientFiles')],
  66 |   ];
  67 | 
  68 |   for (const [id, opis, attempt] of scenarios) {
  69 |     test(`${id}: ${opis}`, async () => {
  70 |       const res = await attempt();
  71 |       const zavrnjen = res.status === 403;
  72 |       record('M4', {
  73 |         scenarij: `${id} ${opis}`, http: res.status,
  74 |         izid: zavrnjen ? 'zavrnjeno' : res.status < 300 ? 'DOVOLJENO' : `nejasno (HTTP ${res.status})`,
  75 |         vrnjenih_dokumentov: res.docs, izpolnjeno: zavrnjen,
  76 |       });
> 77 |       expect(res.status, `pričakovana zavrnitev (403), dobljeno HTTP ${res.status}${res.docs != null ? `, vrnjenih dokumentov: ${res.docs}` : ''}`).toBe(403);
     |                                                                                                                                                     ^ Error: pričakovana zavrnitev (403), dobljeno HTTP 200, vrnjenih dokumentov: 5
  78 |     });
  79 |   }
  80 | });
  81 | 
```