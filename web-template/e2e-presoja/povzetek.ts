import fs from 'node:fs';
import path from 'node:path';

// Po zagonu prebere <OUT>/M4.jsonl, M10.jsonl, M13.jsonl, izračuna X in oceno po kriterijih iz specifikacije
// ter zapiše <OUT>/POVZETEK.md.
export default async function povzetek() {
  const OUT = process.env.PRESOJA_OUT as string;
  const read = (m: string) => {
    const f = path.join(OUT, `${m}.jsonl`);
    return fs.existsSync(f) ? fs.readFileSync(f, 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l)) : [];
  };
  const fmt = (x: number) => (Number.isFinite(x) ? x.toFixed(2).replace('.', ',') : '–');
  const L: string[] = [`# Povzetek meritev presoje kakovosti`, ``, `Zagon: ${new Date().toLocaleString('sl-SI')}`, ``];

  // Pričakovano število scenarijev na metriko. Če jih je izvedenih manj, ocena ni veljavna.
  const PRICAKOVANO: Record<string, number> = { M4: 7, M10: 4, M13: 6 };
  const metrike: [string, string, string, (x: number, rows: any[]) => string][] = [
    ['M4', 'Varnost – zaupnost: delež zavrnjenih poskusov nepooblaščenega branja', 'scenarij', (x) => (x === 1 ? 'ustreza' : 'ne ustreza')],
    ['M10', 'Zanesljivost – odpornost na napake: delež obvladanih simuliranih odpovedi', 'scenarij',
      (x, rows) => (x === 1 ? 'ustreza' : x >= 0.8 && !rows.some((r) => r.vnos_ohranjen === false) ? 'delno' : 'ne ustreza')],
    ['M13', 'Zmožnost interakcije – zaščita pred napakami: delež zavrnjenih vnosov s sporočilom ob polju', 'vnos',
      (x) => (x >= 0.95 ? 'ustreza' : x >= 0.8 ? 'delno' : 'ne ustreza')],
  ];
  for (const [m, naslov, kljuc, ocena] of metrike) {
    const rows = read(m);
    const izvedeni = rows.filter((r) => !r.status);
    const ok = izvedeni.filter((r) => r.izpolnjeno).length;
    const x = ok / izvedeni.length;
    L.push(`## ${m} ${naslov}`, ``, `| ${kljuc} | izpolnjeno | podrobnosti |`, `| --- | --- | --- |`);
    for (const r of rows) {
      const { cas, izpolnjeno, status, ...rest } = r;
      delete rest[kljuc];
      L.push(`| ${r[kljuc]} | ${status ? '–' : izpolnjeno ? 'da' : 'NE'} | ${status ?? Object.entries(rest).map(([k, v]) => `${k}: ${typeof v === 'object' ? JSON.stringify(v) : v}`).join('; ').replace(/\|/g, '/')} |`);
    }
    const manjka = PRICAKOVANO[m] - izvedeni.length;
    L.push(``, izvedeni.length ? `**X = ${ok} / ${izvedeni.length} = ${fmt(x)} → ${ocena(x, izvedeni)}**` : '**Ni izvedenih scenarijev.**');
    if (manjka > 0) L.push(``, `> POZOR: izvedenih je ${izvedeni.length} od ${PRICAKOVANO[m]} scenarijev (${manjka} preskočenih). Ocena ni veljavna, dokler se ne izvedejo vsi. Najpogostejši vzrok: niso nastavljeni testni računi (E2E_USER_*, E2E_THERAPIST_*) ali je dnevna prijava danes že oddana.`);
    L.push(``);
  }
  L.push('M2 (funkcionalna pravilnost) se meri z obstoječima naboroma `npm test` in `npm run e2e`, glej README.md.');
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, 'POVZETEK.md'), L.join('\n'));
  console.log(`\nPovzetek: ${path.join(OUT, 'POVZETEK.md')}`);
}
