# Bananfluer

Et interaktivt læremiddel for elever på 17 år som tar Biologi 2. Elevene velger to bananfluer, krysser dem og undersøker hvordan antenner, øyefarge, kroppsfarge og vinger arves gjennom flere generasjoner.

## Faglig forankring

Biologi 2, læreplan BIO01-02, kompetansemål **KM6283**:

> gjøre rede for hvordan egenskaper arves, og utforske årsaker til genotypisk og fenotypisk variasjon i populasjoner

Kilde: https://www.udir.no/lk20/bio01-02/kompetansemaal-og-vurdering/kv539?lang=nob

Appen støtter utforsking av arv og sammenligning av fenotyper. Den simulerer valgte foreldrepar, ikke fri utvikling av en hel bestand, og dekker ikke alle årsaker til variasjon i populasjoner.

Ansvarlig hos NDLA: læremiddelansvarlig Thomas Bedin. Avklaringer for drift og innbygging står i `PROSJEKT.md`.

## Kort lærerveiledning

1. Be elevene velge foreldre med ulike egenskaper og forutsi avkommets fenotyper før de krysser.
2. Sammenlign forventningen med antall hunner og hanner i Resultater. Diskuter dominante og recessive egenskaper og kjønnsbundet arv.
3. Velg en hunn og en hann fra foreldre eller avkom til neste kryss. Valgte fluer markeres; flere valg av samme kjønn blir utilgjengelige.
4. Gjenta og sammenlign generasjonene i Oppsummering. Alle krysninger står i én tabell, med eller uten kjønnstall.
5. Diskuter hvorfor tilfeldige utvalg gir forskjellige tall, og hvilke biologiske forenklinger modellen gjør.

Eldre krysninger kan åpnes, men er låst for nye foreldrevalg. «Start på nytt» ber om bekreftelse før hele simuleringen tømmes. Resultatene finnes bare i minnet og forsvinner ved ny lasting.

«Åpne i eget vindu» tar med egenskapsfeltene, valgte foreldre, alle krysninger, aktiv krysning og oppsummeringsvalg. Eleven fortsetter på samme side uten nye beregninger. Overføringen bruker et kompakt URL-fragment som ikke sendes til serveren og fjernes straks det er lest. Ingen nettleserlagring brukes. Fullskjerm og retur fra fullskjerm beholder samme simulering i samme dokument.

Modellen er portert fra https://github.com/johanrei78/bananflueweb. Den bruker blant annet X-bundet øyefarge, letalt homozygot Aristapedia og 20 % rekombinasjon for koblede egenskaper. Koden bruker 135–165 levende avkom per kryss; originalens README oppgir et annet intervall. Modell og fagtekst må kvalitetssikres av en fagperson.

## Målformer og innbygging

- Bokmål: `?lang=nb`, eller uten språkparameter.
- Nynorsk: `?lang=nn`.
- Ukjent målform gir bokmål. Feilsidene beholder målform ved retur til start.
- Endelig adresse: https://statisk.ndla.no/simulering/bananfluer/ (ikke bekreftet satt i drift).
- Ingen begrensning på hvem som kan bygge inn appen. Avklart rammestørrelse hos NDLA er 700 px bredde og 900 px høyde. Appen sender ingen høydemelding; høyden settes i artikkelen.
- Åpning i eget vindu er tillatt og kontrollert i NDLA-testartikkelen 21.12.2026. Testinnbyggingen har ingen `sandbox`-attributt og har `allow="autoplay; encrypted-media; fullscreen"`. Dette bekrefter testinnbyggingen, ikke endelig statisk NDLA-drift. Fullskjerm ble ikke aktivert i denne kontrollen.
- Innholdet har ingen ekstra venstremarg. Ved smal bredde stables foreldre og avkom; den brede oppsummeringstabellen rulles vannrett i sitt eget område, som kan fokuseres med tastatur.

Appen har ingen innlogging eller serverlagring av elevsvar. Bilder lastes fra eget opphav; Satoshi hentes fra Fontshare som et godkjent unntak. Ingen nye tjenester eller sporingsverktøy skal legges til uten NDLA-avklaring.

## Kjøring og kontroller

Appen leveres til NDLA som **statisk html, js og css**. `npm run build:statisk` lager mappen `dist/statisk/` med `index.html`, `ndla-favicon.png` og `assets/` (ett skript, ett stilark, bilder og fonter). Mappen trenger ingen server og kopieres som den er til NDLAs statiske hosting. Alle stier er relative, så den virker både i rota og under `/simulering/bananfluer/`. `index.html` har ingen innebygde skript. Målform leses fra `?lang=nb|nn` i nettleseren. Nettleserikonet er NDLAs originale «N»-ikon fra ndla.no, lagret lokalt i `public/`; både forhåndsvisningen og den statiske leveransen bruker dette i stedet for Lovable-ikonet.

Samme React-kode (`src/features/`, `src/i18n/`) brukes også av Lovable-forhåndsvisningen, som av plattformhensyn kjører TanStack Start med servervisning (`vite.config.ts`, `src/routes/`). Den statiske inngangen er `statisk/index.html` og `src/statisk.tsx`, bygget med `vite.statisk.config.ts`. Lovables publisering er ikke NDLA-leveransen. Den statiske mappen har ingen egen «fant ikke siden»-side og setter ingen sikkerhetsheadere: det gjør NDLAs filserver.

Avhengighetene håndteres med Bun og prosjektets Bun-låsefil:

```sh
bun install --frozen-lockfile
npm run dev
npm test
CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e
npm run build:static
CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e:static
CHROMIUM_PATH=/usr/bin/chromium npm run verify
```

`verify` kjører lint, plattformens typekontroll, enhetstester, Playwright med axe, produksjonsbygg, de samme nettlesertestene mot den statiske leveransen (`test:e2e:static`, uten feilsidetestene) og sikkerhetskontroll (`bun audit --omit=dev --audit-level=high`). I Lovable brukes `oj typecheck -b --noEmit`; dette verktøyet må være tilgjengelig for hele kontrollkjeden. Playwright kan bruke en eksisterende Chromium via `CHROMIUM_PATH`.

Begge testkommandoene bruker maksimalt to parallelle arbeidere. Chromium-stien i eksemplene gjelder Lovable-miljøet; bruk den faktiske nettleserstien i andre miljøer. `bun audit` uten `--omit=dev` kontrollerer også utviklings- og testverktøyene.

Testene dekker arvereglene, begge målformer, flere generasjoner, valgte og låste fluer, bekreftet omstart, norske feilsider, tastatur og axe. Visningskontrollene omfatter 320 og 744 px, normal tekst og 200 % tekst på start-, resultat- og oppsummeringssiden. De automatiserte testene erstatter ikke en menneskelig skjermlesertest.

## Lisenser og kreditering

- Tekster: Johan Vikan / NDLA, CC BY-SA 4.0, se `LICENSE-CONTENT.md`.
- Fluebilder: Johan Vikan / NDLA, CC BY-SA 4.0, hentet fra johanrei78/bananflueweb og bekreftet 15. desember 2026. Se `LICENSE-CONTENT.md`.
- Kildekode: GPL-3.0, se `LICENSE`.
- Oppstartsillustrasjon «Fluer og arv»: laget med KI i Lovable (OpenAI), CC BY-SA 4.0. Dekorativ, ikke en faglig framstilling av arvefordeling.
- Alle 16 fluebilder (500 × 500 piksler) og oppstartsillustrasjonen er WebP-filer i `src/features/kryss/`, lagret i Git sammen med koden. Bildene følger appens bygg og trenger ikke Lovables bildelager.
- Satoshi følger ikke med appen, fordi NDLA ikke har lisens til å distribuere den. Fonten hentes fra Fontshare slik ndla.no gjør (se avvik i `PROSJEKT.md`). Uten nett til Fontshare vises Arial. `vite.felles.ts` fjerner de lokale Satoshi-reglene i designsystemkopien ved bygging.

Opphav og lisens vises under © i appen. Den tilknyttede designsystemkopien er leverandørkode og skal ikke endres lokalt.

## Kodekontroll av designsystemet

Siste kodekontroll 21.12.2026 rapporterer **0 feil og 2 advarsler**. De tidligere 24 feilene rapporteres ikke lenger; den lokale designsystemkopien bruker nå typealias for de aktuelle typebeskrivelsene. Kontrollregelen er fortsatt aktiv. Ingen feil rapporteres i appens egne filer.

Det vedlagte biblioteket er en lokal React/Tailwind-implementasjon med NDLA-designmanualen som referanse, ikke den offisielle NDLA-pakken. De rapporterte feilene finnes i bibliotekets kode her; kontrollen undersøker ikke kildekoden bak designmanual.ndla.no.

De tidligere 24 feilene gjaldt samme regel: `@typescript-eslint/no-empty-object-type`. Typebeskrivelsene var tomme grensesnitt som bare arvet en annen type uten å legge til egne felt. Tabellen viser den tidligere rapporten, ikke gjeldende feil:

| Fil under designsystemets `components/ui/` | Antall feil | Linjer                                   |
| ------------------------------------------ | ----------: | ---------------------------------------- |
| `alert-dialog.tsx`                         |          10 | 9, 14, 19, 24, 64, 76, 88, 103, 118, 129 |
| `dialog.tsx`                               |           9 | 12, 15, 20, 25, 30, 68, 83, 95, 110      |
| `checkbox.tsx`                             |           1 | 7                                        |
| `input.tsx`                                |           1 | 5                                        |
| `radio-group.tsx`                          |           2 | 7, 10                                    |
| `textarea.tsx`                             |           1 | 5                                        |
| **Totalt**                                 |      **24** |                                          |

Feilene gjaldt skrivemåten i koden og dokumenterte ikke i seg selv funksjonsfeil for eleven. De stoppet tidligere samlet `verify`; denne sperren er nå borte.

De to advarslene gjelder `react-refresh/only-export-components` i `badge.tsx` (linje 36) og `button.tsx` (linje 52): filene eksporterer hjelpeverdier sammen med komponentene. Dette gjelder automatisk oppdatering under utvikling; advarslene stopper ikke kontrollen alene.

Eventuelle videre rettinger skal gjøres og publiseres i designsystemprosjektet. Deretter oppdateres det vedlagte biblioteket i Lovable, og kontrollen kjøres på nytt. Leverandørkopien her skal ikke håndredigeres, og kontrollreglene skal ikke slås av for å skjule feilene.

## Før endelig leveranse

- [x] Fagsjekk av genetisk modell, biologiske forenklinger og fagtekst er gjennomført (17.12.2026).
- [x] Språkvask av bokmål og nynorsk, inkludert feilsider, er gjennomført (17.12.2026).
- [x] Manuell test med tastatur og skjermleser er gjennomført (17.12.2026).
- [x] Ekstern henting av Satoshi er bekreftet godkjent (21.12.2026).
- [x] Hele `verify`-kjeden består (21.12.2026): kodekontroll uten feil, typekontroll, 35 enhetstester, 32 nettlesertester, produksjonsbygg og pakkesikkerhetskontroll. To kodekontrolladvarsler i designsystemet og én ikke-blokkerende advarsel fra byggeverktøyet gjenstår.
- [x] Utvidet `bun audit` av både produksjons- og utviklingspakker finner ingen kjente sårbarheter etter avgrensede sikkerhetsoppdateringer (21.12.2026).
- [x] Rammestørrelse 700 × 900 px og tillatelse til åpning i eget vindu er avklart. Eget-vindu-knappen er kontrollert i NDLA-testinnbyggingen (21.12.2026).
- Endelig statisk NDLA-innbygging, ressursstier, sikkerhetsheadere, driftsoppsett og tekniske avvik må fortsatt kontrolleres hos NDLA; se `PROSJEKT.md`.

Se `NOTES.md` for kontrollresultater og `roadmap.md` for åpne oppgaver.
