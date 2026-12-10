# Sikkerhet – detaljer

Les denne når du endrer nettverkskall, innbygging i iframe, headere eller backend. De reglene som gjelder all kode, står under «Sikkerhet» i `AGENTS.md`.

## HTTP-headere og innbygging

- Lever en streng CSP som HTTP-header, ikke bare som `<meta>`: `frame-ancestors` virker ikke der. Minimum: `default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors <tillatte domener>`. Ingen inline-skript. Test at headeren faktisk kommer fra produksjonsserveren.
- Send også `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer` og `Permissions-Policy: camera=(), microphone=(), geolocation=()`. Åpne bare det appen trenger, og bare etter godkjenning.
- `frame-ancestors` bestemmer hvem som får bygge inn appen. Regelen sjekker **hele kjeden** av sider rundt appen. NDLA-innhold vises også inne i læringsplattformer, for eksempel itslearning via NDLA Embed (LTI). Da er plattformen også en del av kjeden, og appen ligger i en iframe inne i en annen iframe. Listen over tillatte domener står i `PROSJEKT.md`.
- Appene kjøres fra et eget domene som ikke er et underdomene av ndla.no. Et underdomene som apper.ndla.no er et annet opphav (origin), men samme «site». Da sender nettleseren NDLAs informasjonskapsler med forespørsler fra appen, og appen kan sette informasjonskapsler for hele ndla.no. Domenet står i `PROSJEKT.md`.
- Det er NDLA som setter `sandbox` på iframen. Appen skal fungere med færrest mulig rettigheter, og README skal liste hvilke den trenger. Den skal ikke trenge `allow-top-navigation` eller `allow-popups-to-escape-sandbox`. Lenker som åpner nye faner, kan derfor bli blokkert: vis kilder som tekst. Test i en iframe med de samme attributtene som NDLA bruker (se `PROSJEKT.md`).
- `postMessage`: sjekk alltid `event.origin` mot en fast liste, og valider meldingens innhold. Send bare det som trengs (for eksempel høyden på appen) og bare til kjent opphav.

## Lagring i nettleseren

- Hold tilstand i minnet eller i `sessionStorage` som standard. Bruk `localStorage` bare når eleven selv har bedt om funksjonen (for eksempel «fortsett der du slapp»), aldri til personopplysninger, og skriv det i README.
- Regelen gjelder all lagring på enheten, også når dataene ikke er personopplysninger.
- Pakk lagring inn i `try/catch`, fordi den ofte er blokkert i iframes.
- Ingen sporings-ID-er og ingen informasjonskapsler som ikke er strengt nødvendige.

## Avhengigheter og forsyningskjede

- `npm ci` med lockfil. `npm audit --omit=dev --audit-level=high` skal være uten funn. `npm run verify` kjører den. Funn i utviklingsavhengigheter uten rettelse vurderes og nevnes i endringsnotatet.
- Sjekk at en pakke faktisk finnes, er mye brukt og har riktig navn før du installerer den.
- En pakke med `install`- eller `postinstall`-skript må begrunnes særskilt i endringsnotatet.

## Hemmeligheter, feil og logging

- `.env` står i `.gitignore`. Miljøvariabler med `VITE_`-prefiks bygges inn i klientkoden og er offentlige. Legg aldri hemmeligheter der.
- Vis aldri stack traces eller interne detaljer til brukeren. Logg aldri personopplysninger.

## Hvis backend er godkjent

- Tilgangskontroll på serveren for hver forespørsel. Alt er stengt til det er eksplisitt åpnet.
- Bruker appen Supabase eller Postgres: eksplisitte RLS-regler per tabell og handling. Aldri `USING (true)`. Ha tester som viser at forespørsler uten innlogging blir avvist.
