# Presoja kakovosti MindMend (Naloga 8)

Po en test za vsako izbrano karakteristiko:

| Karakteristika | Metrika | Kje |
| --- | --- | --- |
| Funkcionalna ustreznost | M2 delež uspešnih testov | obstoječa nabora Vitest in Playwright (`e2e/`) |
| Varnost | M4 zaupnost: delež zavrnjenih poskusov nepooblaščenega branja | `1-m4-zaupnost.pw.ts` |
| Zanesljivost | M10 odpornost na napake | `3-m10-odpornost-na-napake.pw.ts` |
| Zmožnost interakcije | M13 zaščita pred napakami uporabnika | `2-m13-zascita-pred-napakami.pw.ts`, `4-m13-v5-dvojna-prijava.pw.ts` |

## Priprava
V istem terminalu nastavi testna računa:

    export E2E_USER_EMAIL=...  E2E_USER_PASSWORD=...
    export E2E_THERAPIST_EMAIL=...  E2E_THERAPIST_PASSWORD=...

Testni uporabnik **danes še ne sme imeti oddane dnevne prijave** (sicer se M10 S1 ter M13 V1 in V2 preskočijo).
Vrata 4173 morajo biti prosta (ustavi morebitni `vite preview`).

## Zagon (iz mape web-template) – VRSTNI RED JE POMEMBEN

1. M2 – najprej, ker TS-01 potrebuje še neoddano dnevno prijavo:

       npx vitest run
       npx playwright test

2. M4, M10, M13 (približno 5 minut). Test M10 S1 odda dnevno prijavo, zato šele po M2:

       npx playwright test -c e2e-presoja

Testi v e2e-presoja tečejo po vrsti: M4 → M13 (V1–V4, V6) → M10 (S1 odda prijavo) → M13 V5.

## Rezultati
Vsak zagon ustvari mapo `e2e-presoja/rezultati/<datum-ura>/`:
- `POVZETEK.md` – izračunani X in ocena za M4, M10, M13
- `M4.jsonl`, `M10.jsonl`, `M13.jsonl` – rezultat vsakega scenarija
- `zasloni/` – posnetki zaslona kot dokaz
- `porocilo-html/` – poročilo Playwright (`npx playwright show-report e2e-presoja/rezultati/<datum-ura>/porocilo-html`)

Oznaka ✘ pri testu pomeni, da scenarij **ne izpolni kriterija** (to je rezultat meritve, ne napaka testa).
