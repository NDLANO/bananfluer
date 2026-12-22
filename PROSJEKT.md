# PROSJEKT.md – det som gjelder for dette prosjektet

> Fylles ut for hvert repo. AGENTS.md er lik i alle NDLA-repo og endres ikke lokalt. Alt som er spesielt for dette prosjektet, står her.
> Et tomt felt betyr «ikke avklart». Agenten skal da stoppe og spørre før den gjør noe som avhenger av feltet.

```
Prosjekt: Bananfluer
Formål (én setning): Elevene krysser bananfluer og utforsker arv av fire egenskaper (portert fra johanrei78/bananflueweb).
Fag og kompetansemål (LK20): Biologi 2, BIO01-02, KM6283: «gjøre rede for hvordan egenskaper arves, og utforske årsaker til genotypisk og fenotypisk variasjon i populasjoner».
Målgruppe: Elever på 17 år som tar faget Biologi 2.
Ansvarlig hos NDLA (godkjenner avvik): Læremiddelansvarlig Thomas Bedin.

Produksjons-URL og hosting: https://statisk.ndla.no/simulering/bananfluer/ – statisk hosting hos NDLA (endelig adresse, ikke bekreftet satt i drift).
Tillatte innbyggere (frame-ancestors): Ingen begrensning på hvem som kan bygge inn appen.
Innbygging hos NDLA (sandbox- og allow-attributter, høydemelding): Rammestørrelse: 700 px bredde og 900 px høyde, bekreftet av Johannes Leiknes Nag 21.12.2026. Appen har tillatelse til å åpne ut av rammen i eget vindu via knappen nederst, bekreftet av Johannes Leiknes Nag 21.12.2026. Kontrollert 21.12.2026 på https://ed.test.ndla.no/preview/42636/nb: iframe har ikke sandbox-attributt og har allow="autoplay; encrypted-media; fullscreen". Knappen åpner https://bananfluer.lovable.app/?lang=nb i et nytt vindu; startsiden og fullskjermknappen vises der. Dette bekrefter testinnbyggingen, ikke endelig statisk NDLA-drift. Appen sender ingen høydemelding (postMessage). Høyden settes i artikkelen. JavaScript må kunne kjøre; innbyggingen må støtte den godkjente åpningen i eget vindu fra brukerklikk. Fullskjerm tilbys i eget vindu. Endelig innbygging, ressursstier under /simulering/bananfluer/ og sikkerhetsheadere må kontrolleres hos NDLA før lansering. Ingen begrensning på innbyggere skal legges til.
Hvordan appen får målform (nb/nn): URL-parameter ?lang=nb eller ?lang=nn. Bokmål brukes når parameteren mangler eller er ugyldig. Dokumentets lang følger målformen, også på feilsider og ved retur til start.
Unntak fra bokmål og nynorsk (hva og hvorfor): Ingen unntak for appens elevtekster. Begge målformer finnes; språkvask er meldt gjennomført.

Behandler appen personopplysninger? Ingen navn, elevsvar eller identitet samles inn av simuleringen. Ingen innlogging, database eller lagring av simuleringen på server eller i nettleserlagring; valg og resultater holdes i minnet. Ekstern henting av Satoshi sender nettverksforespørsler, inkludert IP-adresse, til Fontshare (godkjent avvik nedenfor). Logging, besøksmåling og sikkerhetsheadere for endelig NDLA-drift må bekreftes av driftsansvarlig; Lovable-versjonen har kroker for plattformens feilrapportering og er ikke bevis for endelig NDLA-oppsett.
Godkjente NDLA-tjenester på andre opphav (f.eks. KI-tjeneste): Ingen KI-tjeneste eller andre NDLA-API-er brukes i appen. Fontshare er den godkjente eksterne ressursen for Satoshi. Bilder følger prosjektet i Git og lastes fra appens eget opphav.
Lisens for koden: GPL-3.0, se LICENSE og package.json. Tekster og fluebilder: Johan Vikan / NDLA, CC BY-SA 4.0. Dekorativ oppstartsillustrasjon: laget med KI i Lovable (OpenAI), CC BY-SA 4.0. Se LICENSE-CONTENT.md for kreditering og kilder.

Avvik fra AGENTS.md (hva, begrunnelse og hvem som godkjente): Skrifttypen Satoshi hentes fra Fontshare (`api.fontshare.com` og `cdn.fontshare.com`) mens appen kjører, på samme måte som ndla.no. Begrunnelse: NDLA har ikke lisens til å distribuere Satoshi selv, og artikkelen rundt iframen henter allerede fonten derfra. Elevens IP-adresse sendes dermed til Fontshare. Besluttet av Johannes Leiknes Nag 17.12.2026; Johannes bekreftet 21.12.2026 at valget er godkjent. CSP for appen må tillate `*.fontshare.com` i `style-src` og `font-src`.
Tekniske avvik fra harnessens standard: Leveransen til NDLA er statisk html, js og css fra `npm run build:statisk` (mappen dist/statisk, relative stier, ingen server, ingen innebygde skript), slik harnessen krever. Lovable-forhåndsvisningen bruker i tillegg TanStack Start (med serverbasert visning) fordi plattformen krever det; begge deler samme appkode. Endringer skal testes mot begge (test:e2e og test:e2e:statisk). Videre brukes React 19, Tailwind 4, den lokale Radix-baserte designsystemkopien og Bun-låsefil. Plattformens typekontroll bruker oj, ikke tsc. Dette er gjeldende utviklingsoppsett, ikke dokumentasjon på godkjent statisk NDLA-drift. Godkjenning av disse tekniske avvikene er ikke bekreftet; overgang til og kontroll av endelig statisk leveranse må avklares med NDLA.
Andre kommandoer: bun install --frozen-lockfile; npm run dev; npm run lint; npm run typecheck (oj typecheck -b --noEmit); npm test -- --maxWorkers=2; CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e -- --workers=2; npm run build; npm run build:statisk (statisk leveranse i dist/statisk); npm run test:e2e:statisk; npm run verify. Verify kjører lint, typekontroll, enhetstester, nettlesertester, bygg og bun audit, og stopper på første feil.
```

## Sluttstatus – 21. desember 2026

Visningsbytte (22.12.2026): Åpning i eget vindu skal bevare feltene, foreldrene, historikken, valg til neste krysning og gjeldende side. Tilstanden overføres midlertidig i URL-fragmentet, som ikke sendes til serveren og fjernes etter innlesing. Ingen nettleserlagring eller serverlagring legges til. Fullskjerm beholder samme dokument og tilstand.

- Bokmål/nynorsk språkvask, fagsjekk og manuell tastatur-/skjermlesertest er meldt gjennomført av brukeren.
- Ekstern henting av Satoshi er bekreftet godkjent. Dette punktet er lukket.
- Ny kodekontroll finner 0 feil og 2 advarsler. Ingen feil rapporteres i appens egne filer.
- De tidligere 24 feilene er borte: designsystemkopien bruker nå typealias der grensesnittene bare arvet en annen type. Regelen @typescript-eslint/no-empty-object-type er fortsatt aktiv. Kopien her er ikke håndredigert i kontrollarbeidet.
- Advarslene gjelder eksport av varianter sammen med komponenter i Badge og Button (react-refresh/only-export-components); de stopper ikke kontrollen alene.
- Hele verify-kjeden består 21.12.2026 med CHROMIUM_PATH=/usr/bin/chromium: lint, typekontroll, 35 enhetstester, 32 nettlesertester, produksjonsbygg og bun audit for produksjonstreet. Separat bun audit av hele pakketreet finner ingen kjente sårbarheter etter sikkerhetsoppdateringer. Byggeverktøyet gir én ikke-blokkerende advarsel om inlineDynamicImports/codeSplitting. Dette bekrefter Lovable-produksjonsbygget, ikke ferdig statisk drift på NDLA-adressen.
- Rammestørrelsen 700 × 900 px er bekreftet. Åpning ut av rammen er tillatt. Teknisk kontroll av innbyggingen, statisk leveranse på NDLA-adressen, driftsoppsett og tekniske avvik ovenfor står åpne til NDLA har bekreftet dem.
