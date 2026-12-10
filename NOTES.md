# Endringsnotat

## Skive 1 – Bananflue-kryss portert fra johanrei78/bananflueweb
Som elev vil jeg velge to P-foreldre, krysse dem, velge avkom til nye kryss og se fordelingen i en tabell.

- Den genetiske modellen er overført uendret til `src/features/kryss/genetikk.ts`, med tester for letal AA, X-bundet arv, 20 % rekombinasjon og regelen om to foreldre av motsatt kjønn.
- README i originalen sier ±20 avkom, men koden bruker ±15. Jeg beholdt koden (±15). Avklar dette.
- Grensesnittet bruker NDLA-designsystemet, og teksten finnes på bokmål og nynorsk (`?lang=nb|nn`).
- De 16 fluebildene er konvertert til WebP (320 px) i `public/images/`.
- Satoshi-fontene er selvhostet i `public/fonts/` og kopiert fra designsystem-prosjektet.

## Åpne punkter
- TODO(nn-språkvask): all tekst i `src/i18n/nn.json`
- TODO(fagsjekk): fagtekst og fenotypebeskrivelser
- Lisens og opphav for fluebildene og Satoshi-fonten er ikke dokumentert, og kreditering vises ikke i appen.
- PROSJEKT.md er nesten tom: formål, LK20-mål, ansvarlig, hosting og lisens mangler.
- `test:e2e` (Playwright + axe) og `verify` er ikke satt opp ennå.
- Manuell tastaturtest og skjermlesertest er ikke gjort.
