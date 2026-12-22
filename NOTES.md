# Endringsnotat

## Bilder følger Git – 18. desember 2026

- Alle 16 fluebilder på 500 × 500 piksler og oppstartsillustrasjonen ligger nå som faktiske WebP-filer i `src/features/kryss/`. Appen importerer dem direkte, slik at de følger bygget og Git uten avhengighet av Lovables bildelager.
- Ubrukte bildepekere er tatt ut av prosjektet. Bildene i Lovables lager er ikke slettet, siden eldre publiserte versjoner fortsatt kan bruke dem. Det nye prosjektet bruker dem ikke.
- Opphav, lisens, bildekvalitet, genetikk, tekst og utforming er uendret. README og innholdslisensen beskriver de nye filplasseringene.
- Nettleserkontroll bekrefter at alle 17 bilder lastes fra prosjektets egne filer, at fluebildene fortsatt er 500 × 500 piksler, og at foreldre og avkom vises uten Lovable-bildeadresser. Plattformens byggkontroll er grønn.
- `npm run verify` stopper på de samme 24 eksisterende feilene i designsystemkopien; disse må rettes i bibliotekprosjektet. Separat kontroll består: alle 27 enhetstester, begge krysningsprøvene på bokmål og nynorsk og produksjonsbygget. Alle 17 WebP-filer er funnet med identisk filinnhold i `dist/client/assets/`. Lint av de to endrede appfilene er grønn.

## Fluebilder i 500 piksler – 18. desember 2026

- Tilpasser alle 16 fluebildene direkte fra originalenes 1024 × 1024 til 500 × 500 piksler etter brukerens siste ønske, som erstatter 1000-pikslersmålet. Beholder hele motivet, sideforholdet, krediteringen og tapsfri WebP-lagring etter skalering.
- Samlet bildestørrelse går fra 7 448 802 til 2 035 516 byte (omtrent 73 % reduksjon). Oppstartsillustrasjonen er uendret.
- Nye bildepekere erstatter de gamle i appen. De opprinnelige bildene beholdes i bildelageret slik at tidligere versjoner fortsatt virker. Ingen nye avhengigheter, stilendringer eller endringer i genetikk og skjermleseroppførsel.
- Nettleserkontroll bekrefter at alle 16 nye bilder lastes med naturlig størrelse 500 × 500 piksler. Foreldre og avkom er kontrollert etter en krysning, inkludert skjermbilde. Plattformens byggkontroll er grønn, alle 27 enhetstester består, og begge nettlesertestene av flere generasjoner består på bokmål og nynorsk.
- `CHROMIUM_PATH=/usr/bin/chromium npm run verify` stopper på de samme 24 eksisterende `@typescript-eslint/no-empty-object-type`-feilene i den vedlagte designsystemkopien. Ingen av disse filene er endret; feilene må rettes i bibliotekprosjektet og leveres med en oppdatering av designsystemet. Resten av den samlede kontrollen kjøres dermed ikke av `verify`.

## Satoshi hentes fra Fontshare – 17. desember 2026

- NDLA har ikke lisens til å distribuere Satoshi. ndla.no laster fonten med `<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@1&display=swap">` og tillater `*.fontshare.com` i CSP (`style-src`, `font-src`); kontrollert mot ndla.no 17.12.2026. Appen gjør nå det samme i `src/routes/__root.tsx`, med samme adresse slik at nettleserens hurtiglager kan gjenbrukes.
- Slettet `public/fonts/satoshi-*.woff2`. Designsystemkopien har fortsatt filene og egne `@font-face`-regler; den er leverandørkode og er ikke endret. En liten byggeregel i `vite.config.ts` fjerner disse reglene, slik at filene ikke havner i `dist/` (kontrollert: ingen Satoshi-filer i bygget). Bør rettes i designsystemprosjektet, så kan byggeregelen slettes.
- Avvik fra fast regel 2 (ingen tredjepartsressurser) er ført i `PROSJEKT.md`. Besluttet av Johannes Leiknes Nag; godkjenning fra Thomas Bedin er ikke bekreftet. Personvern: elevens IP-adresse går til Fontshare, slik den allerede gjør fra artikkelen rundt.
- Testen for eksterne kall i `tests/e2e/tilgjengelighet.spec.ts` tillater nå bare `api.fontshare.com` og `cdn.fontshare.com` i tillegg til appen selv. Testkravet er endret på grunn av det besluttede avviket.
- Kontroll i nettleser: Satoshi (variabel 300–900) lastes fra Fontshare og brukes i overskriften; ingen lokale Satoshi-regler igjen.

## Språkvaskede tekster – 17. desember 2026

- La inn alle språkvaskede tekster fra `Bananfluer_-_sprakvaska_tekster.pages` i `src/i18n/nb.json` (43 endringer) og `src/i18n/nn.json` (41 endringer), inkludert «med fotledd» / «antenner med fotledd», «svart», «hunn»/«ho», kolon etter overskrifter, små bokstaver i nedtrekksvalg og tabellhoder, ny feilmeldingsmal og oppdaterte dialog- og feilsidetekster.
- Oppdaterte enhetstest og nettlesertester (`BananflueApp.test.tsx`, `kreditering.spec.ts`, `meny.spec.ts`, `valg.spec.ts`) som sjekket konkrete gamle formuleringer.
- Kontroll: alle 27 enhetstester, alle 28 nettlesertester (23 i første samlede kjøring + de 5 rettede i `meny.spec.ts` og `valg.spec.ts`) og lint på appens egne filer består. Samlet `npm run verify` stopper fortsatt på 24 urelaterte `@typescript-eslint/no-empty-object-type`-feil i den oppdaterte kopien av designsystemet under `src/design-system/ndla-designsystem-2be42c/components/ui/`.
- De tre knappetekstene `visning.egetVindu`, `visning.fullskjerm` og `visning.avsluttFullskjerm` er bekreftet på nynorsk av Johannes Leiknes Nag (17.12.2026) og var allerede like i `nn.json`; ingen `TODO(nn-språkvask)` gjenstår for appens egne tekster. Merk også at `melding.harTo` og `melding.motsatt` har stor forbokstav etter «fordi » i `melding.feil` slik de står i språkvaskdokumentet.
- Språkvask er krysset av som gjennomført etter beskjed fra Johannes Leiknes Nag (17.12.2026). Eldre avsnitt nedenfor som nevner `TODO(nn-språkvask)` som åpent, er historikk. Standardtekstene i designsystemkopien (`labels.ts`) er fortsatt merket der, men appen bruker sine egne språkvaskede tekster for knappen. Åpent gjenstår fagsjekk, menneskelig tastatur- og skjermlesertest og NDLA-godkjenning.
- Fagsjekk og manuell test med tastatur og skjermleser er krysset av som gjennomført etter beskjed fra Johannes Leiknes Nag (17.12.2026). Eldre avsnitt nedenfor som nevner `TODO(fagsjekk)` eller skjermlesertest som åpent, er historikk. Åpent gjenstår resterende avklaringer i `PROSJEKT.md`, dokumentasjon av tredjepartsrettigheter (blant annet Satoshi-lisens) og NDLA-godkjenning og hosting.

## Blå streker tilbake – 17. desember 2026

- Gjeninnfører de tydelige topp- og bunnstrekene med `bg-primary` og `h-1` fra designsystemet, slik de var før forsøket med lys lilla innramming. Den lyse lilla topp- og bunnbakgrunnen fjernes.
- Beholder venstreluften i eget vindu og fullskjerm, kompakt iframe-visning og copyrightknappen lengst til høyre. Ingen tekster, fokusregler, komponentutseender eller arveregler endres.
- Nettleserkontroll består på alle tre sider på bokmål og nynorsk ved 1280, 632 og 320 px: begge streker er synlige, lys lilla topp og bunn er fjernet, og det er ingen vannrett rulling.
- Harnessen stoppet først på formatering, som er rettet. Neste kjøring besto 27 enhetstester og 26 av 28 nettlesertester, men to tester av retur fra feilsiden feilet. Begge returer er deretter kontrollert i nettleseren med tastatur, og begge feilsidetestene besto separat uten kode- eller testendringer. Årsaken til den første returfeilen er ikke bekreftet; samlet kontroll kjøres på nytt.
- Ny samlet `CHROMIUM_PATH=/usr/bin/chromium npm run verify` besto: 27 enhetstester, alle 28 nettlesertester, typekontroll, produksjonsbygg og avhengighetskontroll. Ingen lintfeil; to eksisterende advarsler i designsystemkopien. Ingen endring av feilsidene eller testkravene var nødvendig.

## Venstreluft i eget vindu og fullskjerm – 17. desember 2026

- Innholdet får `pl-4 sm:pl-6` fra designsystemets avstandsskala i eget vindu eller fullskjerm, tilsvarende eksisterende høyreavstand. I vanlig iframe beholdes bare det lille tekstinnrykket.
- Visningsformen leses etter at appen er startet i nettleseren og oppdateres ved fullskjermendring. Bakgrunnsflaten går fortsatt helt ut til sidene; ingen komponenter er omskinnet.
- Fire nettlesertester består på bokmål og nynorsk: iframe uten ekstra venstreavstand, åpning i nytt vindu med venstreavstand og faktisk inngang og utgang av fullskjerm. Alle tre sider er også kontrollert ved 1280, 632 og 320 px uten vannrett rulling.
- Samlet `CHROMIUM_PATH=/usr/bin/chromium npm run verify` besto: 27 enhetstester, 28 nettlesertester inkludert tilgjengelighet og 200 % tekst, typekontroll, produksjonsbygg og avhengighetskontroll. Ingen lintfeil; to eksisterende advarsler i designsystemkopien.
- Ingen nye tekster, avhengigheter eller endringer i genetikk og fokusregler. Eksisterende åpne punkter om språkvask, fagsjekk og menneskelig skjermlesertest gjelder fortsatt.

## Hvit flate med lilla over og under – 17. desember 2026

- Erstatter topp- og bunnstripene med en hvit innholdsflate og lys lilla bakgrunn fra designsystemets `card`- og `muted`-tokens, inspirert av Traktorsimulator.
- Etter brukerens presisering er det ingen sideinnramming, ekstra sidemarg, sidekant eller skygge. Den hvite flaten bruker hele iframe-bredden; tekstinnrykket og eksisterende høyreavstand beholdes.
- Copyrightknappen ligger fortsatt lengst til høyre. Ingen tekster, komponentutseender, fokusregler eller genetikk er endret, og ingen nye avhengigheter er lagt til.
- Nettleserkontroll består på alle tre sider på bokmål og nynorsk ved 1280, 632 og 320 px: full sidebredde, lilla bare over og under og ingen vannrett rulling. Skjermbilder av startsiden, Krysninger og Oppsummering er gjennomgått.
- `CHROMIUM_PATH=/usr/bin/chromium npm run verify` besto: 27 enhetstester og 28 nettlesertester, inkludert tilgjengelighet og 200 % tekst, typekontroll, produksjonsbygg og avhengighetskontroll. Lint har ingen feil og to eksisterende advarsler i designsystemkopien.
- Eksisterende åpne punkter om fagsjekk, nynorsk språkvask og menneskelig skjermlesertest gjelder fortsatt.

## Nye fluebilder

- Erstatt alle 16 fluebilder fra johanrei78/bananflueweb med tapsfri WebP. Filnavn og kobling til egenskaper beholdes; arveregler og gruppering endres ikke.
- Brukeren har bekreftet samme opphav og lisens som tekstinnholdet: Johan Vikan / NDLA, CC BY-SA 4.0. Oppdater begge målformer, lisensdokumentasjon og README.
- Bildene lastes fra appens eget opphav via Lovables bildepekere. Ingen nye avhengigheter eller endringer i utforming.
- Kontrollen i kjørende app består for alle 16 bildevarianter, første krysning, kreditering og 320 px uten vannrett rulling.
- `npm run verify` består med installert Chromium via `CHROMIUM_PATH`: 25 enhetstester, 26 nettlesertester, lint (0 feil, 2 eksisterende advarsler), typekontroll, produksjonsbygg og audit uten sårbarheter. Lisensdialogtesten venter nå på klientens aktive knapp i stedet for networkidle. Ingen endring i appens fokus eller dialogoppførsel.
- Endringen er ikke publisert. Tidligere åpne krav om fagsjekk, nynorsk språkvask, menneskelig skjermlesertest og NDLA-hosting gjelder fortsatt.

## Samme opplesningsgrunnlag i alle egenskapsmenyer

- Brukeren bekrefter at Øyefarge-prøven er best fordi verdien ikke gjentas, og ber om samme løsning i Antenner, Kropp og Vinger. Alle fire standard HTML-menyer bruker nå den synlige feltetiketten som navn og menyens egen valgt-tilstand. Ingen ekstra verdi i navnet eller sluttbeskrivelse.
- Oppdaterte tester for begge målformer før rettelsen; to enhetstester feilet som forventet. Testene krever separat feltnavn og valgt alternativ før og etter endring. Nettlesertestenes menyoppslag følger de nye navnene.
- Utseende, fokusrekkefølge, alternativtekster, arvelogikk og designsystem er uendret. Ingen nye avhengigheter. Faktisk NVDA-opplesning i de tre øvrige menyene må bekreftes av brukeren.
- Kontroll i kjørende app består for alle fire menyer på bokmål og nynorsk ved 1280 og 320 px: Tab-rekkefølge, piltastvalg, valgt verdi, navn uten ekstra verdi og tilbakestilling. Alle 25 enhetstester består.
- `npm run verify` består (exit 0): 25 enhetstester, 24 nettlesertester, typekontroll, produksjonsbygg og sikkerhetskontroll uten sårbarheter. Lint har 0 feil og 2 eksisterende advarsler i designsystemet. Endringen er ikke publisert.

## Avgrenset prøve med Øyefarge og NVDA

- Bare Øyefarge/Augefarge bruker nå den synlige feltetiketten som tilgjengelig navn. Valgt verdi formidles gjennom standard HTML-meny, uten ekstra beskrivelse eller verdi i navnet. De tre andre menyene er uendret, slik at brukeren kan sammenligne.
- Testkravene er endret for denne godkjente prøven. To enhetstester feilet som forventet før rettelsen. Kontrollene krever at navn og valgt alternativ er separate, både før og etter endring på begge målformer.
- Ingen endring av utseende, fokusrekkefølge, alternativtekst, designsystem eller arvelogikk. Ingen nye avhengigheter.
- Faktisk opplesning med NVDA på PC i Chrome, med Tab og NVDA-piltaster, venter på brukeren. Prøven tvinger ikke fram ordet «valgt» eller en bestemt opplesningsrekkefølge.
- Kontroll i kjørende app består på begge målformer ved 1280 og 320 px: Tab til Øyefarge, piltastvalg, separat feltnavn og valgt-tilstand, samt tilbakestilling. `npm run verify` består (exit 0): 25 enhetstester, 24 nettlesertester, typekontroll, produksjonsbygg og sikkerhetskontroll uten sårbarheter. Lint har 0 feil og 2 eksisterende advarsler i designsystemet. Den siste presiseringen av enhetstesten er også kjørt og består. Ikke publisert.

## Fokusmarkering på egenskapsmenyer og NVDA

- Brukeren tester med NVDA på PC og Chrome og melder at valgt verdi ikke leses ved ankomst med verken Tab eller NVDA-piltaster. Gi hver meny et tilgjengelig navn som kombinerer feltetiketten og valgt alternativ fra den samme oversatte teksten. Ikke legg tilbake den ekstra sluttbeskrivelsen. Behold standard HTML-meny og valgt-tilstand; faktisk NVDA-tale må brukeren bekrefte, inkludert eventuell gjentakelse av nettleserens egen verdi.
- Gjenskapt klipping av menyens fokusmarkering ved 1280, 744 og 320 px: første meny starter på x=0 og fokusmarkeringen stikker 2 px utenfor. Gi hele egenskapsrutenettet samme tokenbaserte `px-1` som kortlistene, uten å endre selve menyene eller øvrig venstrekant.
- Felles regel: hele valg- og fokusmarkeringen skal være synlig innenfor appens ramme. Lest alle berørte steder: egenskapsmenyene og kjønn på startsiden, hovedmenyen, valgstatus og krysningvelger på Resultater, foreldre- og avkomkort, avkrysningsboksen og tabellen i Oppsummering, bekreftelser, lisensknappen og feilsidene. Menyer, kjønn, hovedmeny, krysningvelger, valgstatus, avkrysningsboks og tabell trengte plass ved kanten og får tokenbasert `px-1` eller `mx-1`. Kortlistene har allerede plass; knapper i kort, bekreftelser og lisensknappen er allerede plassert innenfor rammen. Feilsiden har `p-4`. Bekreftelsen og starttittelen har ingen ytre fokuslinje i den kjørende appen og er uendret.
- Kontroll i kjørende app består for alle fire egenskapsmenyer, kjønn, hovedmeny, krysningvelger, valgstatus, Oppsummeringsvalg og tabell på begge målformer ved 1280, 744 og 320 px. Valgt verdi inngår i menyens navn før/etter endring og tilbakestilling, uten ekstra beskrivelse. Fokusmarkeringene har plass innenfor rammen; skjermbilde ved 744 px bekrefter hele venstrekanten på Antenner.
- Stilgjennomgang: bare tokenbasert plassering rundt kontroller er endret; ingen nye stilverdier, endring av designsystemets utseende, data eller logikk. Testene får tydeligere menyoppslag fordi navnene nå inkluderer valgt verdi. To enhetstester feilet før navnerettelsen.
- `npm run verify` består (exit 0): 25 enhetstester, 24 nettlesertester, typekontroll, produksjonsbygg og sikkerhetskontroll uten sårbarheter. Lint har 0 feil og 2 eksisterende advarsler i designsystemet. Faktisk opplesning med NVDA/Chrome gjenstår, og endringen er ikke publisert.

## Fjern ekstra opplesning av valgt menyalternativ

- Brukeren bekrefter at menyens egen opplesning nå formidler valgt alternativ, men at den ekstra «Valgt: …»-beskrivelsen gjentar samme tekst til slutt. Fjern bare den ekstra beskrivelsen og de to ubrukte oversettelsene. Behold feltetikett, synlig alternativtekst og standard HTML-menyens valgte tilstand.
- Oppdaterte testen til å kreve ingen ekstra tilgjengelig beskrivelse og korrekt valgt alternativ før endring, etter endring og etter tilbakestilling på begge målformer. Testen feilet før rettelsen fordi den ekstra beskrivelsen fortsatt var til stede. Testkravet er endret for å følge brukerens nye krav, ikke for å skjule en feil.
- Ingen endring av utseende, fokus, arvelogikk eller designsystem. Kontroll i kjørende app består for alle fire menyer på begge målformer: valgt alternativ er bevart, ekstra tilgjengelig beskrivelse er borte, og piltaster og tilbakestilling fungerer.
- `npm run verify` består (exit 0): 25 enhetstester, 24 nettlesertester, typekontroll, produksjonsbygg og sikkerhetskontroll uten sårbarheter. Lint har 0 feil og 2 eksisterende advarsler i designsystemet. Nøyaktig opplesning må prøves med brukerens skjermleser; ikke publisert.

## Mer luft til venstre i grønne statusmerker

- Behold designsystemets avrundede hjørner og øvrige utseende. Juster bare venstre innvendige avstand i de grønne merkene på foreldre og avkom fra tokenklassen `px-3` til `pl-4`; høyre avstand er uendret. Det lilla valgstatusmerket er uendret.
- Dette er brukerens uttrykkelig godkjente avvik fra statusmerkets standardavstand, utført i appen med tokenbasert klasse, uten egne stilverdier eller endring av designsystemets filer.
- Kontrollert i kjørende app på bokmål og nynorsk ved 1280, 744 og 320 px. Venstre avstand er 16 px mot uendret 12 px til høyre; fullt avrundede hjørner er beholdt. Skjermbilde bekrefter tekstplasseringen ved 744 px.
- `npm run verify` består (exit 0): 25 enhetstester, 24 nettlesertester, typekontroll, produksjonsbygg og sikkerhetskontroll uten sårbarheter. Lint har 0 feil og 2 eksisterende advarsler i designsystemet. Endringen er ikke publisert.

## Valgstatus bare på Resultater og synlig kortkant

- Fjern valgstatusen fra «Velg foreldre». Etter to foreldrevalg får «Gjennomfør krysning» fokus som før. På Resultater får valgstatusen fortsatt fokus, med knappen rett etter i Tab-rekkefølgen.
- Gjenskapt klipping ved 744 px: foreldrekortet starter på x=0 og valgmarkeringen stikker 2 px utenfor. Gi foreldrenes og avkommets kortlister plass med designsystemets tokenbaserte `px-1`; øvrig innhold beholder venstrekanten. Ingen endring i kortenes utseende eller designsystemet, ingen egne stilverdier.
- Oppdatert tester til å kreve fravær av valgstatus på startsiden og bevart fokusflyt på Resultater. De to enhetstestene feilet før rettelsen, som forventet.
- Kontroll i kjørende app består på begge målformer ved 1280, 744 og 320 px: ingen valgstatus på startsiden, knappen får fokus der, status får fokus på Resultater med Tab til knappen, og valgkantene på foreldre og avkom ligger innenfor rammen. Skjermbilde ved 744 px bekrefter hele venstrekanten.
- `npm run verify` består (exit 0): 25 enhetstester, 24 nettlesertester (inkludert 200 % tekst), typekontroll, produksjonsbygg og sikkerhetskontroll uten sårbarheter. Lint har 0 feil og 2 eksisterende advarsler i designsystemet. Manuell skjermlesertest gjenstår; ikke publisert.

## Fokus på valgstatus når begge foreldrene er klare

- Fokus flyttes til «Valgt til neste kryss: 2 av 2», ikke til «Gjennomfør krysning». På startsiden vises den samme valgstatusen når begge foreldrene er valgt; i Resultater brukes den eksisterende teksten.
- Valgstatusen kan fokuseres programmatisk uten å bli et ekstra Tab-stopp. Neste Tab går til «Gjennomfør krysning». Ingen ekstra live-region, nye stilverdier, avhengigheter eller endring i arvelogikk.
- Oppdaterte fokuskrav i enhets- og nettlesertestene på begge målformer, både ved første krysning og ved valg fra foreldre og avkom. Enhetstesten feilet med gammel oppførsel før rettelsen.
- Kontroll i kjørende app består på bokmål og nynorsk ved 1280 og 320 px: fokus går til valgstatusen etter andre valg, neste Tab går til knappen, og Enter gjennomfører første og andre krysning. Designsystemets utseende beholdes uten nye stilverdier eller avvik.
- Samlet `npm run verify` består (exit 0): 25 av 25 enhetstester og 24 av 24 nettlesertester, typekontroll, produksjonsbygg og sikkerhetskontroll. Ingen sårbarheter i 287 kontrollerte pakker. Lint har 0 feil og 2 eksisterende advarsler i designsystemet.
- Manuell skjermlesertest gjenstår. Endringen er ikke publisert.

## Gjeldende valg i nedtrekksmenyer

- Alle fire egenskapsmenyene har en tilgjengelig beskrivelse, «Valgt: …» / «Valt: …», som følger gjeldende verdi og bruker samme oversettelse som alternativet i menyen.
- Behold standard HTML-meny, feltetikett og native valgt-tilstand. Beskrivelsen knyttes med aria-describedby til skjult tekst, uten eget live-signal eller en ekstra stopp i leserekkefølgen. Ingen endring i utseende, modell, designsystem eller avhengigheter.
- Den nye testen feilet først fordi beskrivelsen manglet. Den dekker standardvalg, endring i alle fire menyer og tilbakestilling på begge målformer.
- Alle 25 enhetstester består. Kontroll i kjørende app består på begge målformer for alle menyer, standardvalg, endrede valg og tilbakestilling; piltastene er også kontrollert. Axe finner ingen WCAG A/AA-brudd på startsiden på begge målformer. Plattformens byggkontroll er grønn.
- Samlet kontroll er avsluttet: lint og typekontroll består, 25 enhetstester og 18 av 24 nettlesertester består. De samme seks tidligere feilene gjenstår: to tvetydige oppslag på Forelder 1 og fire tester av vannrett rulling ved 200 % tekst. Produksjonsbygg og audit ble ikke kjørt fordi verify stoppet ved nettlesertestene.
- Stilgjennomgang bekrefter at denne rettelsen ikke legger til eller endrer stilverdier, klasser eller komponentutseende. Den eksisterende className-linjen i diffens kontekst er uendret; hidden er semantisk skjuling av beskrivelsesteksten, ikke en ny stilverdi.
- Manuell skjermlesertest gjenstår: faktisk ordlyd og eventuell gjentakelse fra nettleserens egen verdiopplesning avhenger av skjermleser og innstillinger.

## Fokus på Gjennomfør krysning

- Knappen heter «Gjennomfør krysning» på begge målformer. Synlig tekst gir også skjermlesernavnet.
- Fokus flyttes til knappen når den andre forelderen velges, både på startsiden og i Resultater. Andre oppdateringer flytter ikke fokus tilbake.
- Ingen endring i arvelogikk, stilverdier, designsystem eller avhengigheter. Tester dekker begge valgflyter og målformer. Manuell skjermlesertest gjenstår.
- Kontrollert i kjørende app på begge målformer ved 1280 og 320 px: knappen får fokus, og Enter gjennomfører første og neste krysning.
- Samlet kontroll: lint og typekontroll består, alle 23 enhetstester og 18 av 24 nettlesertester består. Alle fire valgtester med nye fokuskrav består. Seks tidligere testproblemer gjenstår: to tvetydige oppslag på «Forelder 1» og fire visningstester med vannrett rulling ved 200 % tekst. Produksjonsbygg og audit ble ikke kjørt fordi verify stopper ved nettlesertestene. Plattformens byggkontroll er grønn.

## Nummererte bekreftelser uten doble opplesningssignaler

- Bekreftelsen oppgir Forelder 1 eller Forelder 2 på begge målformer.
- Meldingen hadde både en ytre live-region og designsystemets indre alert-rolle. Fjern den indre rollen i appens bruk, uten å endre designsystemet eller utseendet.
- Meldinger etter krysning beholder fokusflytting, men bruker ikke samtidig automatisk live-opplesning.
- Tester dekker nummerering og ett opplesningssignal på begge målformer. Manuell skjermlesertest gjenstår.

## Plassering på resultatsiden

- Endelig `npm run verify` består (exit 0): 20 enhetstester og 24 nettlesertester, inkludert plassering på begge målformer ved 320/744 px og 100/200 % tekst, tastatur og axe. Typekontroll, bygg og sikkerhetskontroll består; lint har 0 feil og 2 eksisterende advarsler i designsystemet.
- Resultatsiden er også kontrollert visuelt i kjørende app ved 744 px: avkomstallet ved krysningknappen, valgstatus og Krysning under begge flueseksjonene, og tydelige kjønnssymboler. Første kontroll hadde avbrudd i sidelasting; senere full kontroll består. Ingen arveregler er endret, og endringene er ikke publisert.

- Kjønnssymbolene bruker Mars/Venus fra det eksisterende ikonbiblioteket, med tydelig strek, tokenbasert størrelse og vanlig tekstfarge. Designsystemet har ingen egne kjønnssymboler. Tekstetiketter beholdes på foreldre, avkom og i kjønnsvalget.

- Flytt avkomstallet rett etter krysningknappene på samme linje når det er plass, med naturlig linjebryting på smal skjerm.
- Plasser «Valgt til neste kryss» og Krysning-knappen nedenfor både foreldre og avkom. Behold låsing, valg og arvelogikk uendret.
- Kontroller plasseringen på begge målformer ved 320 og 744 px, med normal og 200 % tekst, og kjør samlet prosjektkontroll.
- Bare eksisterende designsystemkomponenter og tokenbaserte layoutavstander brukes. Ingen nye avhengigheter eller stilavvik.

## Norske feilsider og kvalitetssjekk

- Endelig npm run verify bestod (exit 0): 20 enhetstester, 24 nettlesertester med tastatur og axe, typekontroll, bygg og sikkerhetskontroll. Lint: 0 feil, 2 eksisterende advarsler i designsystemkopien. Ingen sårbarheter i 287 pakker.
- Testens nye oppslag brukte først en Playwright-valgparameter som Testing Library ikke støtter. Den er fjernet; navn, forventet ny lasting og skjulte feildetaljer er uendret.
- Også kontrollert ved 666 px (forhåndsvisningens bredde). Tabellrulling med piltast fungerer på begge målformer ved 320 px og 200 % tekst.
- Klient-JavaScript i produksjonsbygget: cirka 134,8 kB gzip totalt, under veiledende grense på 200 kB. Ingen nye avhengigheter. Endringene er ikke publisert til NDLA.

- Første samlede kontroll bestod: 18 enhetstester, 24 nettlesertester, typekontroll og bygg. Lint: 0 feil og 2 eksisterende advarsler. Ingen sårbarheter i 287 pakker.
- Etterpå lagt til to tester av den faktiske feilgrensen: Prøv igjen laster ruten på nytt, og interne feildetaljer vises ikke. Begge består. Endelig samlet kontroll består.
- Reservefeilsidens HTML er også prøvd i nettleseren som en simulert 500-respons på begge målformer, med fungerende retur. Ingen virkelig serverfeil er framprovosert.

- Plan: oversett både manglende side, uventet feil og enkel reservefeilside til bokmål/nynorsk; behold målform ved retur.
- Som elev vil jeg forstå feil og kunne bruke Resultater og Oppsummering på smal skjerm og med forstørret tekst.
- Filer: rotvisning, feilside, språkfiler, eksisterende test for tilgjengelighet, nye feil-/visningstester og README. Fjern bekreftet ubrukte UI-malfiler og mobilhjelper; ikke rør designsystemkopien eller modellreglene.
- Akseptanse: begge målformer, retur til start, tastatur og axe, 320 px uten siderulling, 200 % tekst uten skjult innhold; tabellen kan rulles vannrett lokalt.
- Ingen nye avhengigheter, elevdata eller nettverkskall. Reservefeilsiden bruker enkel semantisk HTML uten JavaScript eller egen stil, slik at den også fungerer når appens stilfiler ikke kan lastes.
- Visuell kontroll med Python Playwright består på begge målformer ved 320 px med normal og 200 % tekst, og ved 744 px med 200 % tekst. Feilside for ukjent adresse og retur beholder målform.
- Første kontroll avdekket for bred kjønnslinje og overskrifter ved 200 % tekst. Kjønnsvalg kan nå brytes, overskrifter kan bryte lange ord, og eksisterende sm-knappvariant brukes til Legg til forelder og resultatmenyen. Ingen komponent er gitt ny skin eller egne stilverdier.
- Testen for klipping skiller nå mellom faste kontrollhøyder og overskriftenes naturlige linjehøyde; en linjeboks som ikke klipper tekst er ikke en feil. Vannrett overflyt kontrolleres fortsatt for alle tekstelementer.
- Fjernet 46 ubrukte UI-malfiler, ubrukt mobilhjelper og malenes utils. Feilhåndtering og designsystemets egne filer beholdes. Ingen avhengigheter er fjernet i denne skiven.
- TODO(fagsjekk), TODO(nn-språkvask), menneskelig tastatur-/skjermlesertest og NDLA-drift står fortsatt åpne.

## Avklart prosjektbeskrivelse

- Brukeren har fastsatt Biologi 2-målet KM6283, målgruppen (17-årige elever i Biologi 2), læremiddelansvarlig Thomas Bedin og endelig adresse https://statisk.ndla.no/simulering/bananfluer/.
- Ingen begrensning på hvem som kan bygge inn appen. Dette er dokumentert, ikke en endring av driftsoppsett eller sikkerhetsheadere.
- Bare prosjektbeskrivelse og oppgaveliste er endret; appen og publiseringen er urørt. Resterende tomme felt må fortsatt avklares.

## Venstremarg i artikkelrammen

- Endelig npm run verify bestod (exit 0): 15 enhetstester, 14 nettlesertester med axe, typekontroll, bygg og sikkerhetskontroll. Lint: 0 feil og 8 eksisterende advarsler. Ingen sårbarheter i 287 pakker.
- Endringen er ikke publisert. Manuell skjermlesertest, fagsjekk, nynorsk språkvask og endelig NDLA-godkjenning står fortsatt åpne.
- Kontrollert i kjørende app på bokmål og nynorsk ved 744 og 320 px: innhold starter ved venstrekanten, og den samlede tabellen og Ignorer kjønn fungerer fortsatt. Ingen vannrett rulling på siden.
- Stilgjennomgang: kun fjernet ytre venstreavstand og automatisk sentrering; høyreavstanden bruker samme eksisterende token. Ingen overstyrte komponenter eller nye stilverdier.
- Fjern automatisk sentrering og ytre venstreavstand. Behold avstand til høyrekanten og designsystemkomponentenes eget utseende.
- Relevant kompetansemål fra Udir, Biologi 2 (BIO01-02): «gjøre rede for hvordan egenskaper arves, og utforske årsaker til genotypisk og fenotypisk variasjon i populasjoner». Kilde: https://www.udir.no/lk20/bio01-02/kompetansemaal-og-vurdering/kv539?lang=nob
- Faglig forankring er nå fastsatt av brukeren i PROSJEKT.md som KM6283. Appen støtter utforsking av arv, men dekker ikke alle årsaker til variasjon i populasjoner.

## Én samlet oppsummeringstabell

- Før margjusteringen bestod npm run verify: 15 enhetstester og 14 nettlesertester, typekontroll, bygg og sikkerhetskontroll. Lint: 0 feil, 8 eksisterende advarsler.
- Testens tallkontroll velger nå td-cellene eksplisitt fordi nettleseren også eksponerer radgruppeoverskriften som en celle. Alle forventede tall og summer er beholdt.
- Første verify avdekket feil i testens oppslag: krysningens celle er en radgruppeoverskrift (scope=rowgroup), ikke fenotypens radoverskrift. Testen bruker nå denne cellen uten å endre forventet rekkefølge.
- Visuelt kontrollert ved 744 px på begge målformer: én tabell, tre krysninger, felles overskrifter. Også kontrollert ved 320 px uten vannrett rulling på siden. Ignorer kjønn beholder alle krysninger.
- Stilgjennomgang: gjenbruk av tabellens eksisterende tokenbaserte avstander, farger og typografi; kun strukturell vertikal justering. Ingen egne stilverdier eller endring av designsystemkomponenter.
- Liten visningsrettelse: samle alle krysninger i én tabell med én kolonneoverskrift og krysningene i rekkefølge. Behold alle fenotyper, antall, andeler og valget Ignorer kjønn.
- Endrer BananflueApp, begge språkfiler og eksisterende nettlesertester. Ingen endring i arvelogikk, data, nettverkskall eller avhengigheter.
- Akseptanse: én tabell gjennom tre krysninger, korrekt rekkefølge og totalsum per krysning på begge målformer. Kontroller også Ignorer kjønn, tastatur og axe med verify.

## Start på nytt

- Kontrollert: npm run verify bestod med 14 enhetstester og 14 nettlesertester, inkludert advarsel, avbryt, bekreftet tømming, tastatur og axe på begge målformer. Lint: 0 feil og 8 eksisterende advarsler. Sikkerhetskontroll: ingen sårbarheter.
- Nettleserkontroll ved 393 og 744 px: advarselen er synlig uten vannrett rulling. Escape bevarer krysset og returnerer fokus.
- Stilgjennomgang: eksisterende Alert og Button uten overstyrt utseende; kun tokenbaserte avstander og strukturell plassering. Ingen nye avhengigheter. Advarselen er inne i appen og krever ikke tillatelse til nettleserdialog i iframe.
- Den gamle testen for inaktive startmenyknapper er erstattet fordi brukeren ba om å skjule hele menyen. Før implementering feilet testen på synlig meny. Ekstra kontroll av tilbakestilt øyefarge bruker eksisterende select, ikke radio.
- Åpent før publisering: TODO(nn-språkvask), manuell tastatur- og skjermlesertest av et menneske og NDLA-godkjenning. Endringen er ikke publisert.
- Plan: skjul toppmenyen på startsiden, erstatt Velg foreldre med Start på nytt i resultatvisningene og vis en advarsel med Avbryt og bekreftelse før tømming.
- Som elev vil jeg kunne starte en ny simulering uten å slette eksisterende resultater ved et uhell.
- Filer: BananflueApp, begge språkfiler og menytesten. Ingen nye pakker, lagring eller nettverkskall.
- Akseptanse: avbryt bevarer kryss og valg; bekreftelse tømmer alle kryss og gjenoppretter standardvalg, illustrasjon og startside uten meny. Test begge målformer, tastatur og axe, og kjør verify.

## Resultater i NDLA-rammen

- Bekreftet i nettleser på bokmål og nynorsk ved 640, 744, 768, 1047 og 1280 px: avkom står til høyre for foreldrene. Ved 639, 514 og 320 px stables områdene uten vannrett rulling. Valg med tastatur og inaktive valgte knapper er bevart.
- Stilgjennomgang: kun eksisterende tokenbaserte avstander, bildestørrelser og strukturell kolonneplassering. Ingen nye farger eller endring av kortets skin. Kortinnhold kan brytes når teksten ellers ikke får plass.
- npm run verify bestod med 14 enhetstester og 14 nettlesertester, inkludert axe, typekontroll, bygg og sikkerhetskontroll. Første kjøring fant ikke nettleseren; andre kjøring brukte CHROMIUM_PATH til den forhåndsinstallerte Chromium. Ingen nye pakker.
- Liten visningsrettelse: behold foreldre over hverandre til venstre og avkom til høyre fra designsystemets sm-brytepunkt. Bruk lik bredde i mellomstore rammer og eksisterende femkolonnefordeling på større skjermer.
- NDLA-siden er undersøkt: iframe peker på https://bananfluer.lovable.app/?lang=nb; ved 1280 px ytre bredde er rammen 744 × 900 px (HTML oppgir 700 × 900).
- Bare plassering endres; genetikk, valg og designsystemets utseende beholdes. Kontroller begge målformer, 640/744/768/1280 og 320 px, tastaturvalg og eksisterende tilgjengelighetstester.
- Endringene er ikke publisert til adressen NDLA bruker.

## Store venstrestilte foreldrebilder

- `npm run verify` består: 14 enhetstester og 14 nettlesertester med axe, typekontroll, bygg og sikkerhetskontroll. Lint: 0 feil, 8 eksisterende advarsler.
- Visuelt bekreftet på begge målformer ved 1280, 1047, 693 og 320 px: store venstrestilte bilder, foreldre over hverandre, avkom ved siden av når det er plass, tastaturvalg og inaktive valgte knapper uten vannrett rulling.
- Stilgjennomgang: alle nye størrelser, avstander og breddefordelinger bruker tokenbaserte klasser; kortets utseende beholdes uten nye stilverdier.
- Foreldrene beholdes over hverandre. Kortene blir litt bredere med fluebilder til venstre og tekst ved siden av. Bildene bruker samme størrelsestoken som avkom på større skjermer.
- Foreldre får to av fem kolonner, avkom tre. På smal skjerm stables områdene for å bevare lesbar tekst og valgknapper. Bare tokenbasert plassering endres; genetikk og valg beholdes.
- Kontroll: begge målformer ved 1280, 1047, 693 og 320 px, tastaturvalg og hele verify.

## Høye og smale foreldrekort

- `npm run verify` består: 14 enhetstester og 14 nettlesertester med axe, typekontroll, bygg og sikkerhetskontroll. Lint: 0 feil og 8 eksisterende advarsler.
- Bekreftet på begge målformer ved 1280, 1047, 693 og 320 px: avkomsområdet er dobbelt så bredt som foreldreområdet fra sm-brytepunktet; kortene har bilde over teksten. Valg med tastatur og inaktive valgte knapper fungerer, uten vannrett rulling.
- Stilgjennomgang: plassering bruker designsystemets tokenbaserte klasser; kortets indre avstander og utseende beholdes. Ingen nye farger, størrelsesverdier eller stilavvik.
- Brukeren presiserte at foreldrekortene skal være høye og smale, ikke horisontale. Foreldrene får én kolonne og avkommet to, med bilde over teksten i foreldrekortene.
- Bare plassering og tokenbasert bildestørrelse endres. Valg, markering, knappetilstander og genetisk modell beholdes. Kontroller begge målformer ved 1280, 1047, 693 og 320 px og kjør verify.

## Kompakte foreldre i Resultater

- `npm run verify` består etter begge endringene: 14 enhetstester, 14 nettlesertester med axe, typekontroll, produksjonsbygg og sikkerhetskontroll. Lint: 0 feil, 8 eksisterende advarsler. JavaScript: omtrent 136 kB gzip totalt; illustrasjonen er en separat bildefil.
- Bekreftet visuelt på begge målformer ved 1280, 693 og 320 px: avkom til høyre når det er plass, kompakte foreldrekort, tastaturvalg med inaktive valgte knapper og ingen vannrett rulling.
- Stilgjennomgang: alle nye størrelser, avstander og farger kommer fra designsystemets tokenbaserte klasser. Kortets utseende beholdes; CardHeader brukes til innhold med plassering uten å overstyre farger, typografi eller indre avstander.
- Mål: Som elev ser jeg foreldrene i kompakte, horisontale kort til venstre og avkommet til høyre når det er plass. På mobil stables innholdet.
- Plan: Komponer eksisterende kort med mindre fluebilde og tekst ved siden av, behold alle egenskaper og valgtilstander, og del Resultater i to områder. Ingen endring i arvelogikk eller valg.
- Test: Begge målformer, 1280, 693 og 320 px, tastaturvalg, inaktive valgte knapper, ingen vannrett rulling og axe i eksisterende tester.

## Illustrasjon nederst ved oppstart

- Illustrasjonen er laget med KI i Lovable (OpenAI), komprimert til 24,7 kB WebP og lastes fra appens eget opphav via en prosjektbundet asset-peker. Separat kreditering under © på begge målformer; bilde og tekst deler CC BY-SA 4.0.
- Plassert i ledig rom over bunnstreken, som referanseprosjektet, uten å øke sidens høyde. Skjules etter første kryss og vises igjen etter tilbakestilling. Dekorativt bilde har tom alt-tekst og skjules for skjermlesere.
- Bekreftet visuelt og lastet uten feil på begge målformer ved 1280, 693 og 320 px. Den nye testen feilet først fordi bildet manglet.
- Mål: Som elev ser jeg en liten illustrasjon av fluer og arv i det ledige rommet nederst før første kryss, som i Populasjonsgenetikk.
- Endrer bare visning, oversettelser og kreditering; arvelogikken beholdes. Ingen nye avhengigheter eller eksterne kjøretidskall.
- Plan: Lag en dekorativ illustrasjon, plasser den over bunnstreken før første kryss, og krediter KI-opphav på begge målformer. Kontroller smal skjerm, sidebytte, tilbakestilling og eksisterende tilgjengelighetstester.
- TODO(fagsjekk): Illustrasjonen er dekorativ, ikke en modell for arvefordeling. TODO(nn-språkvask) og menneskelig skjermlesertest gjenstår.

## Kompakt topp på resultatsidene

- `npm run verify` består med 14 enhetstester og 14 nettlesertester med tilgjengelighetssjekk, typekontroll, produksjonsbygg og sikkerhetskontroll. Ingen nye stilverdier eller endring av genetisk modell.
- Bekreftet i forhåndsvisningen på bokmål og nynorsk ved 1280, 517 og 320 px: Resultater og Oppsummering er uten appens hovedtittel og ingress, mens begge vises igjen på Velg foreldre. Ingen vannrett rulling.
- Appens hovedtittel og ingress vises bare på Velg foreldre. Menyen beholdes på alle sider. Resultater og Oppsummering bruker egne overskrifter som hovedoverskrift; underoverskriftene beholder logisk rekkefølge uten endret utseende.
- Testen feilet først fordi appens tittel fortsatt var synlig i Resultater. Nettlesertestene kontrollerer begge målformer, begge resultatsider og retur til Velg foreldre.

## Inaktiv knapp etter valg

- `npm run verify` består med 14 enhetstester, 14 nettlesertester med tilgjengelighetssjekk, typekontroll, produksjonsbygg og sikkerhetskontroll.
- Bekreftet i forhåndsvisningen på bokmål og nynorsk ved 1280, 830 og 320 px. Valgt foreldreknapp og avkomknapp blir inaktive; tekst og markering består, og motsatt kjønn kan fortsatt velges.
- Også den valgte knappens handling blir utilgjengelig etter valg, for både foreldre og avkom og begge kjønn. Valgt tilstand, kortmarkering og tekst beholdes. Bruker designsystemets innebygde inaktive tilstand uten stilendringer.
- Testen feilet først fordi valgt foreldreknapp fortsatt var aktiv. Nettlesertestene krever nå inaktive valgte knapper, også etter sidebytte, mens motsatt kjønn fortsatt kan velges.

## Kontroll av flere generasjoner

- Testet alle fire egenskaper med ulike P-foreldre, og valgt faktiske avkom gjennom tre kryss på begge målformer. Kort, kjønnstall og tabellsummer stemmer, og tidligere kryss er bevart.
- Én kjøring på bokmål ga 152, 135 og 143 avkom med henholdsvis 4, 8 og 4 fenotyper. Nynorsk ga 152, 141 og 149 avkom med 4, 8 og 2 fenotyper. Dette er tilfeldige eksempler, ikke faste forventninger.
- Ny reproduserbar modelltest kontrollerer X-bundet øyefarge, dominant kropp/vinge i F1, fordeling i F2 med modellens kobling og rekombinasjon, og stabil recessiv fenotype i F3. Den genetiske modellen er ikke endret.
- `npm run verify` består med 14 enhetstester og 14 nettlesertester, typekontroll, produksjonsbygg og sikkerhetskontroll. Lint har 0 feil og 8 eksisterende advarsler.
- Dette er kontroll av den implementerte modellen, ikke faglig godkjenning av alle biologiske forenklinger. Fagsjekk, nynorsk-språkvask og menneskelig skjermlesertest står fortsatt åpne. Appen simulerer utvalgte foreldrepar, ikke fri utvikling av en hel bestand.

## Synlige valg til neste kryss

- Valgte knapper bruker designsystemets default-variant og aria-pressed. Hele kortet markeres med temaets primary-token rundt kortet; kortets egen utforming er urørt. Tekstetikett angir valgt kjønn. Andre fluer av samme kjønn blir utilgjengelige, og når to er valgt blir alle øvrige valg utilgjengelige.
- Kontrollerte foreldre og avkom med tastatur på bokmål og nynorsk ved 1280, 564 og 320 px: markeringene er synlige, motsatt kjønn kan velges, og ingen vannrett rulling. Nye tester kontrollerer også sidebytte, tømming etter kryss og axe.
- Mål: Eleven skal se hvilken forelder eller hvilket kjønn i en avkomgruppe som er valgt, ikke bare antallet. Endrer resultatkort og oversettelser i BananflueApp og legger til nettlesertester.
- Bruk designsystemets knappvarianter, en tokenbasert markering rundt hele kortet og en tekstetikett. Behold reglene for valg og den genetiske modellen. Ingen nye nettverkskall, data eller avhengigheter.
- Akseptanse: Bare valgte individer markeres; begge kjønn kan markeres i samme gruppe; markeringen består ved sidebytte og tømmes ved utført kryss. Kontroller foreldre, avkom, tastatur, begge målformer og axe.

## Direkte krysning

- Kontrollert i forhåndsvisningen på bokmål og nynorsk etter første og andre krysning: ett trykk gir ett kryss og viser nyeste resultat. `npm run verify` består med typekontroll, 13 enhetstester, 8 nettlesertester med axe, produksjonsbygg og sikkerhetskontroll. Lint har 0 feil og 8 eksisterende advarsler.
- Den lokale Krysning-knappen utfører nå krysningen og åpner Resultater direkte, både fra foreldrevalget og fra Resultater. Det overflødige mellomsteget er fjernet. Den genetiske modellen og knappenes utseende er uendret.
- Regresjonstesten feilet først på begge målformer: ett trykk ga ingen resultatvelger. Testen krever nå ett kryss per trykk, nyeste kryss valgt og automatisk resultatvisning etter første og andre krysning, med tastatur.

## Automatisk resultatvisning

- Etter en utført krysning åpnes Resultater automatisk, med det nyeste krysset valgt og statusmeldingen beholdt. Gjelder også senere generasjoner og begge målformer.
- Nettlesertestene kontrollerer overgangen uten å trykke på Resultater.
- Bekreftet i forhåndsvisningen etter første og andre kryss på begge målformer. `npm run verify` består med 14 enhetstester, 8 nettlesertester, typekontroll, produksjonsbygg og sikkerhetskontroll; lint har 0 feil og 8 eksisterende advarsler.

## Meny og lokal krysningsknapp

- Nummereringen er droppet etter brukerens siste ønske. Menyen inneholder Velg foreldre, Resultater og Oppsummering. Bare Velg foreldre er aktiv ved oppstart og etter tilbakestilling.
- Legg til forelder skjules etter to valg. Krysning vises ved siden av Tilbakestill når to foreldre er klare. Den åpner den eksisterende krysningsvisningen.
- Ved valg av to foreldre i Resultater vises også en lokal Krysning-knapp, slik at flere generasjoner fortsatt kan utforskes. Resultater og Oppsummering åpnes etter første krysning.
- Bruker designsystemets innebygde inaktive knappetilstand, uten nye stilverdier eller endring av genetisk modell.
- `npm run verify` består (exit 0): 14 enhetstester, 8 nettlesertester, typekontroll, produksjonsbygg og sikkerhetskontroll. Lint har 0 feil og 8 eksisterende advarsler.
- Begge målformer er kontrollert i forhåndsvisningen gjennom to kryss og tilbakestilling, med ingen vannrett rulling ved 320 px. Lokal knapp og skjult Legg til forelder er kontrollert visuelt.

## Høyrestilte foreldreknapper

- Knappene høyrestilles mot samme høyrekant som feltene. Kjønn står til venstre når skjermen har plass; på smal skjerm står knappene høyrestilt under kjønn.
- Bruker tokenbasert avstand og strukturell plassering, uten å endre knappenes utseende eller funksjon.
- Kontrollen består på begge målformer ved 1280, 808, 640 og 320 px: knapper og felt har samme høyrekant, ingen vannrett rulling, og begge knapper virker med tastatur. Visningen er også kontrollert visuelt ved 808 px.

## Formateringskontroll

- Retter formateringen i appens egne filer uten å endre innhold, visning eller genetisk modell.
- Innkopiert designsystem og bibliotekdokumentasjon unntas fra Prettier. Bare formateringsregelen i ESLint unntas for designsystemets kode; øvrige kodekontroller beholdes.
- Dette retter kontrolloppsettet i appen, ikke formateringen i selve designsystemprosjektet. Ingen nye avhengigheter.
- Typekontrollskriptet bruker plattformens pålagte `oj typecheck -b --noEmit` i stedet for `tsc`, slik at verify kan kjøre i dette miljøet.
- Sikkerhetskontrollen bruker `bun audit --omit=dev --audit-level=high`, fordi prosjektets låsefil styres av Bun. Samme alvorlighetsgrense og utelatelse av utviklingspakker beholdes.
- `npm run verify` består (exit 0): lint har 0 feil og 8 eksisterende advarsler, typekontroll består, 11 enhetstester og 6 nettlesertester består, produksjonsbygg består, og sikkerhetskontrollen finner ingen sårbarheter i 287 kontrollerte pakker. Designsystemets filer er urørt.

## Hardt mellomrom i prosentvisning

- Alle prosentceller i oppsummeringstabellen bruker hardt mellomrom mellom tall og prosenttegn, på begge målformer. Ingen stilverdier eller beregninger er endret.
- Visningstesten kontrollerer tegnet ved 320 og 744 piksler og med 100 og 200 prosent tekststørrelse.

## Kompakt plassering av foreldreknapper

- «Legg til forelder» og «Tilbakestill» ligger til høyre for kjønn når skjermen har plass. På smale skjermer ligger de under, uten endring av leserekkefølge eller funksjon.
- Bare plassering er endret, med designsystemets tokenbaserte avstander. Ingen nye avhengigheter.
- Nettleserkontroll består på bokmål og nynorsk ved 1280, 808, 640 og 320 px: knappene ligger ved siden av kjønn fra 640 px, ingen vannrett rulling, og begge knapper virker med tastatur. Byggkontrollen er grønn.
- `npm run verify` stopper fortsatt i lint: 21 formateringsfeil (13 i designsystemet, 8 i øvrig kode) og 8 advarsler om automatisk oppdatering under utvikling. Resten av kjeden kjøres ikke. Disse filene er ikke endret i denne plassjusteringen.

## Streker og copyrightknapp

- Samme innramming som Populasjonsgenetikk: primærfarget toppstrek og bunnstrek, med ©-knapp nederst til høyre.
- Knappen åpner et kort med eksisterende opphav og lisens på bokmål og nynorsk. Escape lukker kortet og returnerer fokus til knappen.
- NDLA-komponentene beholder eget utseende; plassering og streker bruker temaets tokenbaserte klasser. Ingen nye avhengigheter eller eksterne kall.
- Nettlesertest dekker åpning, lukking, fokusretur, axe og 320 px bredde på begge målformer. Testen ventet først ikke på klientkoden; den venter nå på at sidelastingen er ferdig før tastaturtrykk.
- Manuell skjermlesertest og språkvask gjenstår som før.
- Verifisert: 6 nettlesertester og 11 enhetstester består, og plattformens siste byggkontroll er grønn. Åpent copyrightkort er også kontrollert visuelt ved 808 px bredde.
- `npm run verify` stopper i lint på eksisterende formateringsfeil, blant annet i den skrivebeskyttede designsystemkopien. Disse filene er ikke endret; full verify er derfor ikke grønn. Resten av verify-kjeden ble ikke kjørt av denne kommandoen.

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

## Omstart som overlay – 16. desember 2026

- Omstartsdialogen beholder native `alertdialog`, Avbryt, Escape og eksisterende fokusstyring.
- Bakgrunnslaget bruker `backdrop:bg-foreground/50` og dialogen `shadow-hard`, som i Populasjonsgenetikk (a194d046). Siden er synlig bak dialogen, men kan ikke betjenes før dialogen lukkes.
- Fargen og skyggen kommer fra NDLA-designsystemet. Halv gjennomsiktighet er et bevisst avvik etter brukerens ønske om samme overlay som referanseprosjektet; designsystemet definerer ikke en egen dialogbakgrunn.
- Ingen nye tekster, avhengigheter eller endringer i genetikkmodellen.
- Nettleserkontroll på bokmål og nynorsk ved 1280, 632 og 320 px: bakgrunnslaget er halvgjennomsiktig, dialogen passer i bredden, Avbryt får fokus, Escape returnerer fokus til Start på nytt, og bekreftet omstart fokuserer tilbakestillingsmeldingen. Visningen er også kontrollert i skjermbilder.
- Faktisk opplesning i NVDA må fortsatt kontrolleres av et menneske.
- `npm run verify` besto: lint uten feil (to eksisterende Fast Refresh-advarsler), typesjekk, 25 enhetstester, 26 nettlesertester med tilgjengelighetskontroller, produksjonsbygg og avhengighetskontroll uten funn på høy alvorlighet.

## Mangler i designsystemet: dialog

Det vedlagte NDLA-designsystemet har ingen dialogkomponent (den eldre pakken `@ndla/primitives` hadde en). Lisensdialogen («Opphav og lisens») bruker derfor nettleserens egen `<dialog>` med farger, kantlinje, radius og knapper fra designsystemet. Det samme gjelder Betongblanding. Bakgrunnen bak dialogen er ikke definert i designsystemet. Forslag til eierne av designsystemet: legg til en tilgjengelig dialogkomponent (modal, fokushåndtering, Escape, fokusretur og dempet bakgrunn).

## Lite venstreinnrykk – 16. desember 2026

- Tekstområdet i header og hovedinnhold får `pl-0.5` fra den tokenbaserte avstandsskalaen (2 px ved vanlig tekststørrelse).
- Stripene øverst og nederst beholder plassering og bredde. Ingen komponenter er omskinnet; ingen tekst eller logikk er endret.
- Nettleserkontroll ved 1280, 632 og 320 px bekrefter 2 px innrykk, uendret start på begge stripene og ingen vannrett rulling. Krysninger og Oppsummering er også kontrollert med samme innrykk. Plattformens byggkontroll er grønn.
- Hele `npm run verify` besto med `CHROMIUM_PATH=/usr/bin/chromium`: 25 enhetstester, 26 nettlesertester, lint, typesjekk, produksjonsbygg og avhengighetskontroll. Første kjøring stoppet fordi testmiljøets standardsti til Chromium ikke fantes.

## Knapp for eget vindu og fullskjerm – 16. desember 2026

- Lagt til designsystemets `FullscreenButton` i bunnlinjen ved siden av «Opphav og lisens». Ingen stiloverstyringer eller nye avhengigheter.
- Tekster lagt til i `src/i18n/nb.json` og `src/i18n/nn.json` (`visning.egetVindu`, `visning.fullskjerm`, `visning.avsluttFullskjerm`). `TODO(nn-språkvask)` for de tre nye nynorsktekstene.
- I iframe viser knappen ikon for å åpne i eget vindu og åpner samme adresse med valgt målform i ny fane. I eget vindu viser den fullskjermikon og veksler mellom fullskjerm og vanlig visning.
- Dekket av enhetstester (`src/features/kryss/BananflueApp.test.tsx`) og nettlesertester (`tests/e2e/kreditering.spec.ts`) på bokmål og nynorsk, inkludert visuell kontroll i eget vindu og i iframe.

## Direkte sammenligning av beregningene mot originalen – 18. desember 2026

Ekstra sluttkontroll. Ingen endring i appen eller i `src/features/kryss/genetikk.ts`.

- Originalen: `app.js` fra johanrei78/bananflueweb, commit `fe9653e` (sha256 `b71dcd1e…`), funksjonene `lagPForelder`, `lagGamet`, `kryss`, `genotypeTilFenotype` og `phenotypeToImageCode` kjørt uendret.
- Begge versjoner fikk nøyaktig samme rekke tilfeldige tall (samme frø), og resultatene ble sammenlignet individ for individ, inkludert antall tilfeldige tall som ble brukt.
- Omfang: alle 32 P-foreldre (16 fenotyper × 2 kjønn), 57 600 enkeltgameter fra alle mulige genotyper, og 12 800 krysninger: alle 256 foreldrekombinasjoner, begge foreldrerekkefølger, fem frø og fem generasjoner videre med tilfeldig valgte avkom. Til sammen 1 824 540 avkom med genotype, kjønn, fenotype og bildekode.
- Resultat: 0 avvik. Levende avkom per krysning lå mellom 89 og 165 (lavest der begge foreldre har Aristapedia og AA-avkom faller bort).
- Kontroll av selve kontrollen: da rekombinasjonen i en kopi av originalen ble endret fra 0,2 til 0,25, ga sammenligningen 116 452 avvik.
- Sammenligningen ble kjørt som et engangsskript utenfor repoet, fordi originalens kode ikke er lagt inn her. Den dekker beregningene, ikke hvordan appen viser resultatene (det dekkes av nettlesertestene).

## Plan: angre foreldrevalg – 18. desember 2026

Som elev vil jeg kunne angre valgt hann eller hunn til neste krysning uten å endre gjennomførte krysninger. Endring i BananflueApp, begge tekstfiler og tester. Bruk designsystemets Button uten stiloverstyring. Knappene vises bare for valgte kjønn ved valgstatusen. Angre fjerner bare riktig individ, oppdaterer valgmarkering og tilgjengelige valg, og skjuler Gjennomfør krysning når færre enn to er valgt. Bekreftelsen får fokus slik at den fjernede knappen ikke etterlater fokus uten mål. Ingen nye avhengigheter, lagring eller modellendringer. Test begge kjønn, begge kilder, begge målformer, historikk, nytt valg, tastatur og smal bredde.

### Angrevalg: gjennomført og kontrollert

- «Angre hann» og «Angre hunn» vises ved valgstatusen bare når det aktuelle kjønnet er valgt. På nynorsk: «Angre hann» og «Angre ho». Designsystemets eksisterende sekundærknapp, liten variant, uten overstyring av utseendet; ingen nye stilverdier.
- Bare det aktuelle valget fjernes. Den andre forelderen beholdes, korrekt kjønn kan velges på nytt, og Gjennomfør krysning skjules til to er valgt igjen. Eksisterende forskjell mellom skjult foreldreknapp og inaktiv avkomsknapp beholdes.
- Angre gir én fokusert bekreftelse med «Utført», uten samtidig automatisk live-opplesning. Førstevalgseffekten får ikke flytte fokus til den gjenværende forelderens merke etter angre.
- 8 nye enhetstester feilet først på manglende angreknapp. Etter endringen består alle 35 enhetstester. Testene dekker begge kjønn, begge kilder, begge målformer, nytt valg, fokus og uendret avkom.
- Python Playwright: begge målformer og kilder består med tastatur, nytt valg og uendret historikk. Skjermbilder ved 1280, 530 og 320 piksler; ingen vannrett rulling. Med ett valg står angreknappen ved siden av valgstatusen ved 530 piksler; på smale skjermer brytes rekken ved behov. Gjennomfør krysning beholdes som første Tab-stopp etter valgstatusen.
- Appens endrede filer består lint. Plattformens siste typekontroll er grønn. `npm run verify` stopper fremdeles på 24 eksisterende `no-empty-object-type`-feil i den vedlagte designsystemkopien. Ingen leverandørfiler eller beregninger er endret. Designsystemet må oppdateres med rettingene fra bibliotekprosjektet for at samlet kontroll skal bli grønn.
- TODO(nn-språkvask): de tre nye tekstnøklene for angre; manuell NVDA-stikkprøve av den nye bekreftelsen gjenstår.

- Alle 32 nettlesertester består, inkludert 4 nye tastatur-/axe-tester av angrevalg og eksisterende generasjons-, valg-, meny- og 200 %-tester.

## Begge angreknapper ved to valg – 18. desember 2026

Brukeren presiserte at begge angreknappene skal bli stående på Krysninger når Gjennomfør krysning vises, ikke på startsiden. Dette var allerede oppførselen etter forrige endring. Ingen endring i appens funksjon eller utseende er nødvendig. Testene har nå eksplisitte kontroller av at alle tre knappene vises samtidig. 16 relevante enhetstester og 4 nettlesertester med axe består. Python Playwright bekrefter samme oppførsel med valg fra både foreldre og avkom, på begge målformer, ved 1280, 530 og 320 piksler. Smal bredde kan bryte knapper til neste linje, men skjuler dem ikke. Plattformens typekontroll er grønn. Samlet verify stopper på de samme 24 eksisterende designsystemfeilene.

## Prosjektbeskrivelse og designsystemkontroll – 21. desember 2026

Johannes Leiknes Nag bekreftet at ekstern henting av Satoshi er godkjent. Godkjenningen er ført inn i PROSJEKT.md, README og prosjektminnet; ingen ny godkjenning av dette valget etterspørres.

Prosjektbeskrivelsen er fylt ut med verifiserte opplysninger om målform (?lang=nb|nn, bokmål som standard), ingen målformsunntak, minnebasert simulering uten innlogging eller lagring av elevsvar, ingen KI-kall, bilder i Git, GPL-3.0 for kode og CC BY-SA 4.0 for innhold. Personvernfeltet skiller mellom simuleringens egne data, Fontshare-forespørsler og drifts-/plattformlogging. Nåværende Lovable-oppsett og tekniske avvik er dokumentert uten å fremstille dem som godkjent statisk NDLA-drift.

Endelige iframe-attributter, rammehøyde, ressursstier, sikkerhetsheadere, driftslogging og tekniske avvik venter på NDLA. Spørsmål om iframe-attributter og høyde er stilt til brukeren; ingen verdier er funnet på.

Ny `npm run lint` finner 24 feil og 2 advarsler, alle i leverandørkopien av designsystemet. Feilene er `@typescript-eslint/no-empty-object-type`: AlertDialog 10, Dialog 9, Checkbox 1, Input 1, RadioGroup 2 og Textarea 1. De tomme grensesnittene utvider bare en annen type. Anbefalt retting i bibliotekprosjektet er typealias der ingen nye felt tilføyes. Badge og Button har hver én `react-refresh/only-export-components`-advarsel. Ingen feil rapporteres i appens egne filer. Leverandørfiler og kontrollregler er urørt. Appens funksjon, stil og beregninger er ikke endret.

## Bekreftet rammestørrelse – 21. desember 2026

Johannes Leiknes Nag oppgir 700 px bredde og 900 px høyde for innbyggingen. Dette er ført inn i PROSJEKT.md og prosjektminnet. Sandbox- og allow-attributter er ikke oppgitt og står fortsatt åpne. Ingen appkode eller utforming er endret; størrelsen settes i artikkelen.

## Åpning ut av rammen er tillatt – 21. desember 2026

Johannes Leiknes Nag bekrefter at appen har tillatelse til å åpne ut av rammen via knappen nederst. Tillatelsen er avklart og skal ikke etterspørres igjen. Konkrete iframe-attributter er ikke dokumentert; dette er et teknisk kontrollpunkt for endelig innbygging, ikke en åpen godkjenning. Ingen appkode er endret eller ny nettlesertest kjørt.

## Kontroll av eget vindu i NDLA-innbyggingen – 21. desember 2026

Python Playwright åpnet https://ed.test.ndla.no/preview/42636/nb og klikket «Åpne i eget vindu» i den faktiske iframen. Nytt vindu åpnet https://bananfluer.lovable.app/?lang=nb; «Velg foreldre:» og «Åpne i fullskjerm» var synlige. Skjermbilde bekrefter startsiden. Iframen har ingen sandbox-attributt og allow="autoplay; encrypted-media; fullscreen". Målt ytre iframe ved 1280 px nettleserbredde: 744 × 956,5625 px; dette erstatter ikke brukerens oppgitte artikkelinnstilling 700 × 900 px. En ressursforespørsel på vertssiden ga HTTP 400 uten å hindre vindusåpningen. Fullskjerm ble ikke aktivert i denne kontrollen. Ingen appkode er endret.

## Lisensnavn og lenke – 21. desember 2026

CC BY-SA bruker kort bindestrek på begge målformer. Begge forekomstene i lisensdialogen lenker til https://creativecommons.org/licenses/by-sa/4.0/deed.no. Lenker bruker designsystemets primary-token og understreking. Første test viste at nye lenker tok startfokus; autoFocus på Lukk bevarer eksisterende fokusoppførsel. Begge relevante nettlesertester med tastatur og axe består, og plattformens byggkontroll er grønn. Ingen beregninger er endret.

## Liten lisensoverlay som i Populasjonsgenetikk – 21. desember 2026

Leste referanseprosjektets faktiske lisenskort: plassert rett over copyrightknappen, max-w-xs, uten mørk bakgrunn over hele appen. Bananfluer bruker samme plassering og designsystemets Card, CardHeader og CardFooter i en ikke-modal native dialog. Lukk, Escape, fokusretur og de nye lisenslenkene beholdes. Dialogens plassering er appens layout; kortets utseende kommer fra designsystemet uten overstyring. Begge målformers tastatur-/axe-tester består. Python Playwright bekrefter liten boks over knappen ved 1280, 700 og 320 px; skjermbilde ved 700 × 900 viser bakgrunnen uendret.

## Kort kreditering av oppstartsillustrasjonen – 21. desember 2026

Teksten er forkortet til «Oppstartsillustrasjon: KI-generert i Lovable» på begge målformer etter brukerens ønske. Lisenslenken for tekst og fluebilder er beholdt. Nettlesertestens forventede antall lisenslenker er endret fra to til én fordi illustrasjonsteksten ikke lenger inneholder lisensnavnet.

## Gjennomgang av ubrukt kode – 21. desember 2026

Kontrollerte appens 23 TypeScript-filer utenfor designsystemkopien, importreferanser, eksporterte funksjoner, språkoppføringer og konfigurasjon. Ekstra lint med no-unused-vars finner én ubrukt import: CardDescription i BananflueApp. Den er fjernet. nav.velg er fjernet fra begge målformer: menyen itererer bare resultater og oppsummering, mens startsiden bruker velg.tittel. Andre dynamiske tekstnøkler er bevart. Alle appens kildefiler har inngang via kjøring, tester eller plattformkonvensjoner; ingen sikre foreldreløse kodefiler funnet. Genetikkmodellen, feilhåndtering, plattformoppsett og leverandørkopien er urørt. Avhengigheter er ikke fjernet på grunnlag av bare manglende appimport: designsystem og byggeoppsett kan bruke dem.

Kontrollresultat: appens lint med ekstra kontroll av ubrukte variabler er grønn; alle 35 enhetstester består, inkludert genetikk og begge målformer. Plattformens byggkontroll er grønn. npm run verify stopper fortsatt på 24 kjente feil og 2 advarsler i designsystemkopien. Ingen nye feil i appens egne filer.

## README: designsystemfeil og innbyggingsstatus – 21. desember 2026

README beskriver nå den tidligere rapporten med 24 kodekontrollfeil, filer, antall og linjer, samt de to advarslene. Ny kontroll under README-oppdateringen viser 0 feil og 2 advarsler; designsystemkopien bruker nå typealias, og kontrollregelen er fortsatt aktiv. Typekontrollen og alle 35 enhetstester består. Første verify-kjøring stoppet fordi Playwrights forventede nettleser ikke var installert; ny nettleserkontroll kjøres med CHROMIUM_PATH=/usr/bin/chromium. Det er presisert at feilene gjaldt den lokale designsystemimplementasjonen, ikke en kontroll av designmanual.ndla.no. Leverandørkopien og kontrollreglene er ikke endret i denne oppgaven. Innbyggingsstatusen er oppdatert fra PROSJEKT.md med avklart rammestørrelse og kontrollert åpning i eget vindu, uten å fremstille testinnbyggingen som endelig NDLA-drift. Bare dokumentasjon er endret.

## Full verify og avhengighetskontroll – 21. desember 2026

Testkommandoene er begrenset til to arbeidere for å redusere minnebelastningen. README viser CHROMIUM_PATH for den installerte nettleseren. Verify kjøres i en arbeidskopi utenfor repoet slik at test- og produksjonsfiler ikke skrives i prosjektet mens bakgrunnsjobben kjører.

Produksjonsscannen fant to moderate varsler via semver 6.3.1. En utvidet bun audit av hele pakketreet fant også høye varsler i Playwright og ws og et lavt varsel i minimatch. Avgrensede oppdateringer: @playwright/test 1.55.1 (laveste rettede versjon), semver 6.3.2 / 7.8.6, ws 8.23.4 og minimatch 11.0.19. Transitive pakker er oppdatert innenfor eksisterende versjonskrav uten nye overrides. Ingen nye avhengigheter er lagt til, ingen installasjonsskript kjøres, og appens genetikkmodell og designsystemkode er urørt. Playwright er eksisterende testverktøy (Apache-2.0), ikke en ny kjøretidsressurs. Etter oppdateringene finner bun audit ingen kjente sårbarheter i 549 pakker; produksjonsscannen måler 54 produksjonsavhengigheter.

Sluttresultat: CHROMIUM_PATH=/usr/bin/chromium npm run verify avsluttet med kode 0 etter 1 minutt og 32 sekunder. Lint: 0 feil, 2 advarsler i designsystemets Badge og Button. Typekontroll består. Alle 35 enhetstester og 32 nettlesertester består. Produksjonsbygget består. Verify-kjedens bun audit finner ingen kjente sårbarheter i 287 pakker; separat utvidet audit finner ingen i 549 pakker. Testene er uendret. Første kjøring ble avbrutt i én nettlesertest mens pakkeendringer og automatisk omstart pågikk; ny kjøring med ferdig oppdatert oppsett består uten å svekke testen.

Produksjonsbygget gir én ikke-blokkerende advarsel: inlineDynamicImports ignoreres fordi codeSplitting er angitt. Vite-oppsettet i appen setter ingen av disse valgene; de kommer fra byggeverktøyet, og plattformens pålagte byggoppsett er ikke overstyrt for å skjule advarselen. Designsystemets to kodekontrolladvarsler er også beholdt uten å håndredigere leverandørkoden. Endelig statisk NDLA-drift og tilhørende avklaringer står fortsatt åpne i PROSJEKT.md.

## Statisk leveranse – 21. desember 2026

Brukerhistorie: Som NDLA-drift vil jeg ha appen som ren html, js og css, slik at den kan legges på statisk hosting uten server.

`npm run build:statisk` (vite.statisk.config.ts, statisk/index.html, src/statisk.tsx) lager dist/statisk med index.html, ett skript, ett stilark, bilder og fonter. Relative stier, ingen innebygde skript, ingen ruter- eller serverkode. JavaScript er ca. 90 kB komprimert. Målform, dokumentets lang og tittel settes fra ?lang i nettleseren. En enkel feilgrense viser norsk feilmelding. Lovable-forhåndsvisningen beholder TanStack Start fordi plattformen krever det; appkoden er felles. Satoshi-regelen er flyttet til vite.felles.ts og brukes av begge bygg. Ingen nye avhengigheter.

Kontrollert: åpnet fra en ren filserver under /simulering/bananfluer/ med ?lang=nn: ingen feilende forespørsler, bare Fontshare som eksternt opphav. Hele verify består, nå også med test:e2e:statisk: lint 0 feil og 2 advarsler, typekontroll, 35 enhetstester, 32 nettlesertester (Lovable-versjon), 30 nettlesertester mot statisk bygg (feilsidetestene utelatt: filserveren eier 404), produksjonsbygg og bun audit.

Feil funnet og rettet underveis: «Lukk» i lisensboksen fikk fokus via autofocus-attributtet fra servervisningen, som ikke finnes i statisk bygg; fokus settes nå eksplisitt. Fokus tilbake til ©-knappen ble satt i dialogens forsinkede close-hendelse og kunne ta fokus fra «Lukk» ved rask gjenåpning; fokus flyttes nå straks ved lukking. Testen krever nå fokus på «Lukk» også ved andre åpning.

Åpent: NDLA må legge mappen på endelig adresse og sette sikkerhetsheadere (CSP med *.fontshare.com i style-src og font-src). 404-side og headere følger ikke med i mappen. robots.txt fra Lovable-oppsettet kopieres med av bygget og kan utelates.

## Bevar simuleringen ved visningsbytte – 22. desember 2026

Plan: Overfør en validert, kompakt kopi av tilstanden i URL-fragmentet ved åpning i eget vindu. Fragmentet sendes ikke til serveren og fjernes etter innlesing. Behold identiteten til hvert individ, slik at valgmarkeringer og genotype følger samme flue. Ingen server, lagring, nye avhengigheter eller endringer i genetikkmodellen. Fullskjerm bruker fortsatt designsystemets knapp på samme dokument. Endrer BananflueApp, legger til overføringslogikk med enhetstester og nettlesertester for felt, historikk, aktive kryss, neste foreldrevalg og oppsummering på begge målformer. Kjør samlet kontroll mot begge innganger.

Sluttkontroll: Hele `CHROMIUM_PATH=/usr/bin/chromium npm run verify` avsluttet med kode 0 etter 3 minutter og 12 sekunder. Kodekontroll: 0 feil, 2 kjente advarsler i designsystemet. Typekontroll, 39 enhetstester i arbeidskopien, 36 nettlesertester i Lovable-versjonen, produksjonsbygg og 34 nettlesertester mot det statiske bygget består. Sikkerhetskontrollen finner ingen kjente sårbarheter i 287 pakker. Etter at kontrollkopien ble laget, ble en ekstra enhetstest av alle 384 kombinasjoner av kjønn og alleler lagt til; ny kjøring av samtlige enhetstester i prosjektet gir 40 bestått. Ingen appkode ble endret etter kontrollkopien. Den nye vindusoverføringen er testet med feltverdier, uferdig foreldrevalg, flere kryss, tidligere aktivt kryss, valgt avkom, videre krysning, oppsummering, totalvisning, fullskjerm og retur, på begge målformer. Designsystemets utseende og genetikkmodellen er uendret. Sluttkontroll av publisert NDLA-innbygging gjenstår hos NDLA.

## NDLA-ikon i nettleserfanen – 22. desember 2026

Byttet Lovables standardikon til NDLAs originale «N»-ikon fra https://ndla.no/static/favicon-prod-32x32.png, bekreftet i head på den offisielle artikkelen brukeren oppga. Ikonet ligger lokalt i public/ndla-favicon.png og følger Git og statisk leveranse; ingen nye eksterne forespørsler, avhengigheter eller stilendringer. Både src/routes/__root.tsx og statisk/index.html bruker den nye filen, og det gamle public/favicon.ico er fjernet. README og kildeinformasjon er oppdatert. Nettleserkontroll bekrefter at forhåndsvisningen peker på den lokale filen og mottar nøyaktig de originale bildebytene. Plattformens byggkontroll består. Hele verify-kjeden avsluttet med kode 0 etter 2 minutter og 58 sekunder: 40 enhetstester, 36 nettlesertester i Lovable, 34 mot statisk leveranse, typekontroll og produksjonsbygg består; sikkerhetskontrollen finner ingen sårbarheter i 287 pakker. Kodekontroll har 0 feil og de to kjente designsystemadvarslene. Kontroll av dist/statisk bekrefter originalt ikon, relativ lokal sti og ingen gammel favicon.ico. Den oppdaterte statiske mappen må legges på NDLAs server for at endringen skal vises der; eksisterende utleverte ZIP-filer er ikke oppdatert.

## Oppstartsillustrasjon etter foreldrevalg – 22. desember 2026

Oppstartsillustrasjonen vises bare når ingen foreldre er valgt. Den fjernes etter første valg, i stedet for å krympe, og kommer tilbake etter tilbakestilling. Ingen stilverdier, designsystemkomponenter eller beregninger er endret. Enhetstester dekker skjuling og tilbakestilling på begge målformer; menytesten kontrollerer skjuling etter første valg i begge leveranser.

Kontroll: Nettlesertest av begge målformer bekrefter at illustrasjonen forsvinner etter første forelder og kommer tilbake etter Tilbakestill. Plattformens byggkontroll består. Hele verify-kjeden avsluttet med kode 0 etter 3 minutter og 9 sekunder: 42 enhetstester, 36 nettlesertester i Lovable og 34 mot statisk leveranse består, sammen med typekontroll og produksjonsbygg. Sikkerhetskontrollen finner ingen sårbarheter i 287 pakker. Kodekontrollen har 0 feil og 2 kjente advarsler i designsystemet.
