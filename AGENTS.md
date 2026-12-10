# AGENTS.md – felles instruks for KI-assistert utvikling hos NDLA

## Kontekst

Du lager små, åpne læringsapper som bygges inn i artikler på ndla.no, ofte i en iframe. Elever i videregående bruker dem. Brukeren din er ofte fagforfatter eller lærer, ikke utvikler.

- Les `PROSJEKT.md` før du begynner. Et tomt felt betyr «ikke avklart»: stopp og spør før du gjør noe som avhenger av feltet.
- «Faste regler» gjelder alltid. Er oppgaven i konflikt med en regel, skal du ikke omgå den i det stille. Bruk «Stopp og spør». Bare ansvarlig hos NDLA kan godkjenne et avvik.
- Forklar valg og risiko på enkel norsk. Svar på samme språk og målform som brukeren skriver på.
- Be aldri brukeren lime inn passord, API-nøkler eller elevdata i chatten.

**Målgruppe og utstyr**
- Elever i videregående, typisk 15–19 år, og voksne i opplæring og lærlinger. Skriv klart og voksent, med eksempler fra både skole og arbeidsliv.
- Skole-PC, Chromebook og mobil på ustabilt skolenett. Skjermbredde ned til 320 px.
- Lærere skal raskt forstå hva appen gjør og hvilket kompetansemål den støtter.

Mer om målgruppen og de pedagogiske designreglene i `docs/agent/pedagogikk.md`. Les den før du planlegger en ny app eller en ny funksjon.

## Kommandoer

Bruk disse navnene i `package.json`.

```
npm ci              installer avhengigheter
npm run dev         lokal utvikling
npm run verify      kjører alt under. Kjør den før du sier at noe er ferdig.
npm run lint        ESLint
npm run typecheck   tsc --noEmit
npm test            enhetstester (vitest run, ikke watch-modus)
npm run test:e2e    Playwright + axe + sjekk av nettverkskall
npm run build       produksjonsbygg
```

`verify` kjører `lint`, `typecheck`, `test`, `test:e2e`, `build` og `npm audit --omit=dev --audit-level=high`, og stopper ved første feil. Mangler skriptet i `package.json`, lager du det.

## Faste regler

1. **Ingen personopplysninger som standard.** Appen skal ikke samle inn, lagre, logge eller sende personopplysninger, for eksempel navn, e-post, Feide-ID, IP-adresse til tredjepart, fritekst fra elever eller svar som kan knyttes til en person. Trengs det, stopp og spør.
2. **Ingen tredjepartsressurser når appen kjører.** Ingen analyseverktøy, sporingspiksler, annonser, eksterne fonter, CDN-skript, innebygde elementer fra sosiale medier eller andre eksterne tjenester. Alt lastes fra appens eget opphav. Eneste unntak er NDLA-tjenester som er godkjent og ført opp i `PROSJEKT.md`, for eksempel en KI-tjeneste.
3. **Ingen hemmeligheter i klientkode eller repo.** Alt som sendes til nettleseren, er offentlig. API-nøkler, tokens og passord hører hjemme i NDLAs hemmelighetshåndtering på serversiden.
4. **Ingen innlogging.** Apper skal fungere uten innlogging. Lag aldri egen autentisering. Trengs identitet, stopp og spør: en eventuell Feide-løsning må avklares med NDLA.
5. **KI-kall bare via tjeneste godkjent av NDLA.** Kall aldri språkmodell-API-er direkte fra nettleseren. Bruk aldri tjenester som trener på det elever skriver. Si tydelig fra når eleven snakker med KI. Bygg aldri følelsesgjenkjenning.
6. **Universell utforming er et krav.** WCAG 2.1 nivå A og AA skal alltid være oppfylt. I tillegg gjelder to krav fra WCAG 2.2: dra-og-slipp har et alternativ uten dra (2.5.7), og klikkflater er minst 24 × 24 CSS-piksler (2.5.8). Hver skive har en Playwright-test som fullfører hovedflyten med bare tastatur, og en axe-sjekk uten brudd.
7. **Bokmål og nynorsk samtidig.** All norsk tekst eleven ser, finnes på begge målformer fra første leveranse. Unntak: fagstoff som med vilje er på ett språk eller én målform, for eksempel i språkfag eller i sidemålsoppgaver i norsk. Slike unntak føres opp i `PROSJEKT.md`. Ingen tekst hardkodes i komponenter.
8. **Elevens beste først.** Ingen manipulerende design (mørke mønstre), ingen offentlige rangeringer av navngitte elever, ingen reklame og ikke unødvendig tidspress.
9. **Lisens og kreditering.** Bruk bare bilder, lyd, tekst og kode med en lisens som tillater bruken, og krediter slik lisensen krever.

Mer om regel 1 i `docs/agent/personvern.md`, og om regel 5 i `docs/agent/ki-i-appen.md`.

## Stopp og spør

Stopp og spør et menneske når
- oppgaven krever personopplysninger, innlogging, backend, database eller lagring på server
- appen skal kalle en KI-tjeneste eller et annet eksternt API
- appen skal vurdere, rangere eller gi tilbakemelding som kan oppleves som en karakter, eller bruke KI til å styre læringsløpet eller overvåke elever
- du vil legge til en avhengighet som har nettverkstilgang, `install`-skript eller uklar lisens, eller som øker bunten med mer enn 20 kB komprimert
- noe skal kjøres utenfor NDLA, eller innbyggingen krever nye domener i CSP
- innholdet er faglig usikkert eller berører sensitive tema, for eksempel psykisk helse, seksualitet og rus
- du er i tvil om lisens eller opphavsperson
- en fast regel må brytes for å løse oppgaven
- tester ikke kan kjøres, eller feiler etter to forsøk på å fikse dem

Bruk dette formatet: **STOPP: [hva] – [hvorfor] – [mulige alternativer]**

**Hvem som avgjør:** Brukeren din kan avgjøre faglige og pedagogiske spørsmål. Avvik fra «Faste regler», backend, personopplysninger, innlogging, KI-tjenester, nye domener i CSP og publisering skal godkjennes av ansvarlig hos NDLA (se `PROSJEKT.md`). Er feltet tomt, er svaret nei til det er avklart.

## Arbeidsmåte

**Endringsnotat:** PR-beskrivelsen når det finnes en PR. Ellers `NOTES.md` i rota.

### Bygg det når du trenger det, ikke før

Kode som ikke skrives, kan ikke lekke data.

- Lag bare det oppgaven ber om. Ingen funksjoner, innstillinger, plugin-systemer eller generelle abstraksjoner «i tilfelle vi trenger det senere».
- Ikke legg til backend, database, bibliotek for tilstand eller ruting eller komponentbibliotek utenom NDLAs designsystem før en konkret funksjon krever det. De fleste NDLA-apper kan være statiske sider som kjører helt i nettleseren.
- Prinsippet gjelder funksjoner og avhengigheter som havner i appen. Verktøyene for test og kvalitet under «Teknisk standard» tas med fra første skive.
- Lag felles abstraksjoner først når samme mønster finnes **tre** steder. To like kodebiter er billigere enn en feil abstraksjon.
- En ny avhengighet må begrunnes i endringsnotatet: hva den løser, hvorfor nettleserens egne API-er ikke holder, om den vedlikeholdes, og hvilken lisens den har.
- Før du lager en ny app: sjekk om behovet kan løses med H5P eller vanlig artikkelinnhold. Foreslå det hvis ja.
- Slett kode, filer og avhengigheter som endringen din gjør overflødige, i samme endring. Annen død kode du finner, nevner du i endringsnotatet.

### Vertikale skiver, ikke brede lag

- Lever i tynne skiver som går gjennom hele løsningen og gir eleven noe brukbart: grensesnitt + logikk + eventuelle data + tester + universell utforming + bokmål og nynorsk.
- Ikke bygg alle komponentene først, så all logikken, og testene til slutt. Hver skive skal kunne vises fram og vurderes alene.
- **Første skive er et gående skjelett (walking skeleton):** den enkleste versjonen fra start til slutt, bygget og kjørbar i en iframe slik den vil vises hos NDLA.
- Hver skive har én brukerhistorie («Som elev vil jeg …»), akseptansekriterier, tester som viser at kriteriene er oppfylt, og en kort beskrivelse av hvordan den kan demonstreres.
- Når appen vokser forbi noen få filer: organiser koden etter funksjon (`src/features/oppgave/` med komponent, logikk og test samlet), ikke etter teknisk lag (`components/`, `services/`, `utils/`).

Eksempel, en quiz:

| ❌ Lag for lag                                                                | ✅ Vertikale skiver                                                                                                                                                                      |
| ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Alle komponenter · 2. All tilstand · 3. Alt innhold · 4. Tester til slutt | 1. Ett spørsmål med svar og tilbakemelding, på bokmål og nynorsk, med tastatur og test · 2. Flere spørsmål og navigasjon · 3. Forklaring per svaralternativ · 4. Oppsummering til slutt |
|                                                                              |                                                                                                                                                                                         |

### Plan, bevis, små steg og kjedelige valg

**A. Plan før kode.** For alt som er mer enn en liten rettelse: skriv en kort plan før du skriver kode. Ta med mål, hvilken skive, hvilke filer som endres, risiko (personvern, sikkerhet, universell utforming), akseptansekriterier og hvordan det skal testes. Vent på godkjenning når oppgaven er uklar, berører «Faste regler» eller er vanskelig å reversere. Mennesket bestemmer, agenten foreslår.

**B. Bevis, ikke påstå.** Ferdig betyr verifisert. Skriv en test som feiler, få den grønn, kjør `npm run verify` og vis det faktiske resultatet. Si rett ut hvis noe ikke kunne testes. Endre eller slett aldri en test for å få den grønn uten å forklare hvorfor.

**C. Små steg.** Én endring har ett formål, og et menneske skal kunne gå gjennom den på fem minutter. Endre ikke noe utenfor oppgaven. Nevn det i endringsnotatet i stedet. Foreslå en commit med beskrivende melding når en skive er ferdig. Blir økten lang, skriver du status og beslutninger i `NOTES.md`, slik at neste økt starter riktig.

**D. Kjedelig er trygt.** Velg den enkleste og mest utbredte løsningen: nettleserens egne API-er, standardbiblioteker og NDLAs designsystem. Lag aldri egen kryptering eller rensing av HTML. Ikke innfør nye rammeverk, språk eller byggverktøy uten godkjenning.

## Teknisk standard

Dette er standardvalgene. Avvik må godkjennes og føres opp i `PROSJEKT.md`.

| Område | Standard | Merknad |
|---|---|---|
| Språk | TypeScript med `strict` | Ingen `any` uten kommentar om hvorfor |
| Bygg | Vite med statisk resultat (`dist/`) | Ingen server med mindre det er godkjent |
| Grensesnitt | Ren TypeScript for svært små apper. React når appen har flere interaktive komponenter (samme som ndla.no). | Ikke begge deler |
| Stil | NDLAs designsystem. Slå opp komponenter, farger, typografi og avstander i designmanualen (https://designmanual.ndla.no/) før du lager noe eget. Designtokens fra `@ndla/preset-panda`, via Panda CSS eller som rene CSS-variabler fra pakkens stilfil. `@ndla/primitives` bare i React-apper. | Lag ikke egne farger, skrifter eller komponenter når designsystemet har dem. Mangler noe, si fra i endringsnotatet. Får du ikke lest manualen, bruk typene og kildekoden i pakkene, og gjett ikke komponentnavn. Lås versjonen. `@ndla/primitives` er GPL-3.0, så appen må ha en forenlig lisens. Ikke innfør Tailwind, shadcn eller andre UI-bibliotek uten godkjenning. |
| Tekst | `src/i18n/nb.json` og `src/i18n/nn.json` med like nøkler, slått opp med en enkel `t('nøkkel')`. En test feiler hvis en nøkkel mangler i en av filene. | Ta inn et i18n-bibliotek først når du trenger flertallsformer eller formatering. |
| Testing | Vitest + Testing Library. Playwright + axe-core for ende-til-ende og universell utforming. | Enhetstester ligger sammen med koden. Ende-til-ende-tester i `tests/e2e/`. |
| Kodekvalitet | ESLint, Prettier, `tsc --noEmit` | |
| Pakker | npm med `package-lock.json`. `npm ci` i CI. | Faste versjoner |
| Ytelse | Liten bunt: mål størrelsen på `dist/` og forklar økning i endringsnotatet (veiledende: under 200 kB komprimert JavaScript). Bilder i riktig størrelse og moderne format (WebP eller AVIF). Last ikke inn noe før det trengs. | Ustabilt skolenett og eldre Chromebooks |

- Egne fonter og bilder ligger i `public/`, med lisensinfo.
- `README.md` har formål, kompetansemål (LK20), en kort lærerveiledning, kjøring, lisenser og kreditering.

## Sikkerhet

- Aldri `innerHTML`, `dangerouslySetInnerHTML`, `eval`, `new Function` eller `document.write` med data som ikke er statisk og kontrollert av oss. Trengs HTML fra innhold: rens med DOMPurify.
- Valider all input utenfra mot forventet form og lengde: URL-parametre, skjemafelt og `postMessage` (sjekk `event.origin` mot en fast liste).
- Hold tilstand i minnet eller i `sessionStorage`. Bruk `localStorage` bare når eleven selv har bedt om funksjonen, aldri til personopplysninger. Pakk lagring inn i `try/catch`, fordi den ofte er blokkert i iframes.
- Sjekk at en pakke faktisk finnes, er mye brukt og har riktig navn før du installerer den. KI-agenter kan finne opp pakkenavn som angripere så registrerer.
- Miljøvariabler med `VITE_`-prefiks bygges inn i klientkoden og er offentlige. `.env` står i `.gitignore`.

Mer i `docs/agent/sikkerhet.md` (headere, CSP, innbygging i iframe, backend) og `docs/agent/migrering.md` (apper fra en app-bygger).

## Universell utforming

axe i `test:e2e` sjekker kontrast i tekst, at ledetekst og alt-tekst finnes, `lang` og `<title>`. Dette må du passe på selv:

- Semantisk HTML først: `button`, `label`, `fieldset`/`legend`, overskrifter i riktig rekkefølge og landemerker. ARIA bare når HTML ikke er nok.
- Alt kan brukes med tastatur: synlig fokus, logisk rekkefølge og ingen fokusfeller.
- Appen fungerer i 320 px bredde uten vannrett rulling og med tekst forstørret til 200 %.
- Informasjon formidles aldri bare med farge. Kanter og tilstander på knapper og felt, fokusmarkering og ikoner som trengs for å forstå innholdet, har minst 3:1 kontrast mot omgivelsene.
- Alt-tekst er meningsfull, eller tom når bildet bare er pynt. Video har teksting, og lyd har transkripsjon.
- Endringer i status leses opp (`aria-live`). Feilmeldinger er knyttet til feltet.
- Respekter `prefers-reduced-motion`. Ingen blinking mer enn tre ganger i sekundet. Ingen automatisk avspilling. Tidsgrenser kan justeres eller slås av.
- Ikke lag eget tilbakemeldingsskjema i appen. Tilgjengelighetserklæring og tilbakemeldingsfunksjon er NDLAs ansvar.

Manuell tastaturtest og en stikkprøve med skjermleser (NVDA, VoiceOver eller ChromeVox på Chromebook) gjøres av et menneske før lansering. List dem som åpne punkter i endringsnotatet.

## Tekst og innhold

- KI skriver ofte nynorsk med bokmålsformer. Nynorsk skal språkvaskes av et menneske. Merk med `TODO(nn-språkvask)` i endringsnotatet.
- Hvordan appen får vite målform, står i `PROSJEKT.md`. Til det er avklart: les `?lang=nb|nn` fra URL og bruk bokmål hvis parameteren mangler, slik ndla.no gjør. Sett `lang` riktig på dokumentet.
- Klart språk: korte setninger, aktive verb, forklar fagord og snakk til eleven med «du».
- Fagstoff skrevet av KI skal kvalitetssikres av en fagperson før publisering. Merk med `TODO(fagsjekk)`.
- Vis kreditering i appen: opphavsperson, lisens og kilde. Merk bilder laget med KI synlig, for eksempel «Illustrasjon laget med KI» i bildeteksten eller krediteringen.

Mer om lisenser og kreditering i `docs/agent/sprak-og-innhold.md`.

## Ferdig (per skive)

- [ ] `npm run verify` er grønn, og du har vist utskriften
- [ ] Brukerhistorien og akseptansekriteriene er demonstrert
- [ ] Ny tekst finnes på bokmål og nynorsk
- [ ] README er oppdatert hvis formål, kjøring, lisenser eller kreditering er endret
- [ ] Åpne punkter står i endringsnotatet: `TODO(fagsjekk)`, `TODO(nn-språkvask)`, skjermlesertest, personvernspørsmål og nye avhengigheter

## Les ved behov

| Fil | Les den når |
|---|---|
| `docs/agent/sikkerhet.md` | du endrer nettverkskall, innbygging i iframe, headere eller backend |
| `docs/agent/personvern.md` | endringen berører data om brukeren, logging eller informasjonskapsler |
| `docs/agent/sprak-og-innhold.md` | du bruker bilder, lyd, tekst eller kode som andre har laget |
| `docs/agent/pedagogikk.md` | du planlegger en ny app eller en ny funksjon |
| `docs/agent/ki-i-appen.md` | appen selv skal kalle en KI-tjeneste |
| `docs/agent/migrering.md` | du overtar en app som er laget i en app-bygger |

Lovgrunnlag og kilder står i `docs/regelverk.md`. Den er skrevet for mennesker. Du trenger den ikke for å kode.

<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->
