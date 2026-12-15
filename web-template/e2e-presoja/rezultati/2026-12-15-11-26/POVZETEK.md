# Povzetek meritev presoje kakovosti

Zagon: 15. 12. 2026, 12:26:57

## M4 Varnost – zaupnost: delež zavrnjenih poskusov nepooblaščenega branja

| scenarij | izpolnjeno | podrobnosti |
| --- | --- | --- |

**Ni izvedenih scenarijev.**

## M10 Zanesljivost – odpornost na napake: delež obvladanih simuliranih odpovedi

| scenarij | izpolnjeno | podrobnosti |
| --- | --- | --- |

**Ni izvedenih scenarijev.**

## M13 Zmožnost interakcije – zaščita pred napakami: delež zavrnjenih vnosov s sporočilom ob polju

| vnos | izpolnjeno | podrobnosti |
| --- | --- | --- |
| V3 neveljaven e-naslov | da | zavrnjen: true; sporocilo: Please include an '@' in the email address. 'to-ni-email' is missing an '@'.; ob_polju: true; vrsta: sporočilo brskalnika (HTML5) ob polju; zaslon: zasloni/M13_V3.png |
| V4 šibko geslo (123) | da | zavrnjen: true; sporocilo: Password must be at least 6 characters.; ob_polju: true; vrsta: besedilo v obrazcu; opomba: ; zaslon: zasloni/M13_V4.png |

**X = 2 / 2 = 1,00 → ustreza**

M2 (funkcionalna pravilnost) se meri z obstoječima naboroma `npm test` in `npm run e2e`, glej README.md.