# Povzetek meritev presoje kakovosti

Zagon: 15. 12. 2026, 12:34:42

## M4 Varnost – zaupnost: delež zavrnjenih poskusov nepooblaščenega branja

| scenarij | izpolnjeno | podrobnosti |
| --- | --- | --- |
| R1 Neprijavljen: branje zbirke dnevniki | da | http: 403; izid: zavrnjeno; vrnjenih_dokumentov: 0 |
| R2 Neprijavljen: branje profila uporabnika | da | http: 403; izid: zavrnjeno |
| R3 Uporabnik: branje vseh dnevnikov (brez filtra) | NE | http: 200; izid: DOVOLJENO; vrnjenih_dokumentov: 5 |
| R4 Uporabnik: branje dnevnikov drugega uporabnika | NE | http: 200; izid: DOVOLJENO; vrnjenih_dokumentov: 0 |
| R5 Terapevt: branje zasebnih dnevnikov uporabnika | NE | http: 200; izid: DOVOLJENO; vrnjenih_dokumentov: 5 |
| R6 Uporabnik: branje vseh kartotek klientov (clientFiles) | NE | http: 200; izid: DOVOLJENO; vrnjenih_dokumentov: 5 |
| R7 Neprijavljen: branje kartotek klientov (clientFiles) | da | http: 403; izid: zavrnjeno; vrnjenih_dokumentov: 0 |

**X = 3 / 7 = 0,43 → ne ustreza**

## M10 Zanesljivost – odpornost na napake: delež obvladanih simuliranih odpovedi

| scenarij | izpolnjeno | podrobnosti |
| --- | --- | --- |
| S1 izguba povezave med oddajo prijave | NE | ne_odpove: true; sporocilo: (ni sporočila); vnos_ohranjen: true; neujete_izjeme: []; zaslon_brez_povezave: zasloni/M10_S1_brez_povezave.png; zaslon_po: zasloni/M10_S1_po_povezavi.png |
| S2 Firestore nedosegljiv | NE | prestrezenih_zahtev: 1; ne_odpove: false; uporabnik_videti_odjavljen: true; sporocilo: (ni sporočila); vnos_ohranjen: ni vnosa; neujete_izjeme: ["Failed to get document because the client is offline."]; zaslon: zasloni/M10_S2_po_nalaganju.png |
| S3 odpoved Gemini | NE | prestrezenih_zahtev: 1; ne_odpove: true; sporocilo: (ni sporočila); vnos_ohranjen: ni vnosa; opomba: ; neujete_izjeme: []; zaslon_domov: zasloni/M10_S3_domov.png; zaslon_journal: zasloni/M10_S3_journal.png |
| S4 počasno omrežje | da | casi_ms: {"Journal":368,"Explore":1114,"Home":343}; indikator_nalaganja_viden: true; ne_odpove: true; sporocilo: ni potrebno (ni napake, le počasnost); vnos_ohranjen: ni vnosa; neujete_izjeme: [] |

**X = 1 / 4 = 0,25 → ne ustreza**

## M13 Zmožnost interakcije – zaščita pred napakami: delež zavrnjenih vnosov s sporočilom ob polju

| vnos | izpolnjeno | podrobnosti |
| --- | --- | --- |
| V1 prazen odgovor v dnevni prijavi | NE | zavrnjen: true; sporocilo: ; ob_polju: false; vrsta: gumb Next je samo onemogočen; zaslon: zasloni/M13_V1.png |
| V2 predolgo besedilo | NE | zavrnjen: false; sporocilo: ; ob_polju: false; vrsta: sprejetih znakov: 20000; zaslon: zasloni/M13_V2.png |
| V3 neveljaven e-naslov | da | zavrnjen: true; sporocilo: Please include an '@' in the email address. 'to-ni-email' is missing an '@'.; ob_polju: true; vrsta: sporočilo brskalnika (HTML5) ob polju; zaslon: zasloni/M13_V3.png |
| V4 šibko geslo (123) | da | zavrnjen: true; sporocilo: Password must be at least 6 characters.; ob_polju: true; vrsta: besedilo v obrazcu; opomba: ; zaslon: zasloni/M13_V4.png |
| V6 objava brez naslova | NE | zavrnjen: true; sporocilo: Please fill in all required fields; ob_polju: false; vrsta: okno alert (ni ob polju); zaslon: zasloni/M13_V6.png |
| V5 dvojna dnevna prijava | da | zavrnjen: true; sporocilo: You've checked in today. Great job! 💜; ob_polju: true; vrsta: kartica za prijavo se ne prikaže, namesto nje je sporočilo na istem mestu; zaslon: zasloni/M13_V5.png |

**X = 3 / 6 = 0,50 → ne ustreza**

M2 (funkcionalna pravilnost) se meri z obstoječima naboroma `npm test` in `npm run e2e`, glej README.md.