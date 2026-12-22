# Oppgaver

- [x] Bytt Lovable-ikonet til det offisielle NDLA-ikonet fra ndla.no; begge leveranser og hele kvalitetskontrollen består (22.12.2026)

- [x] Bevar hele simuleringen ved åpning i eget vindu og fullskjerm; begge målformer og statisk leveranse består samlet kvalitetskontroll (22.12.2026)

- [x] Bygg statisk leveranse (html, js og css) i dist/statisk og test den på NDLA-stien
- [ ] NDLA: legg dist/statisk på https://statisk.ndla.no/simulering/bananfluer/ og kontroller sikkerhetsheadere (CSP med *.fontshare.com) og innbygging der

- [x] Kjør hele verify-kjeden med produksjonsbygg og sikkerhetskontroll, rett feil og dokumenter resultatet (35 enhetstester, 32 nettlesertester, bygg og sikkerhetskontroll består)

- [x] Lagre alle bilder som WebP-filer i Git og fjern appens bruk av Lovables bildepekere
- [x] Kontroller lokale bilder i appen og kjør kvalitetskontrollen (bilder, tester og bygg består; verify stopper på eksisterende feil i designsystemkopien)

- [x] Bytt alle 16 fluebilder til 500 piksler bredde
- [x] Kontroller bildene i appen og kjør kvalitetskontrollen (verify stopper på eksisterende feil i designsystemkopien; se NOTES.md)

- [x] Gjeninnfør tydelige blå streker og fjern lys lilla topp og bunn
- [x] Kontroller strekene og kjør harnessen

- [x] Gi innholdet venstreluft i eget vindu og fullskjerm, men ikke i vanlig iframe
- [x] Kjør samlet harnesstest for venstreavstanden

- [x] Erstatt stripene med hvit boks og lys lilla over og under, uten sideinnramming eller ekstra sidemarg
- [x] Kontroller innrammingen på tre sider og kjør harnessen

- [x] Erstatt alle 16 fluebilder og oppdater kreditering etter avklaring
- [x] Kontroller nye bilder i appen og kjør kvalitetskontrollen

- [x] Kontroller avgrenset prøve på Øyefarge med tastatur og enhetstester på begge målformer
- [x] Bekreft Øyefarge-prøvens faktiske opplesning med NVDA/Chrome (brukeren foretrekker prøven uten repetert verdi)
- [x] Gi de tre andre egenskapsmenyene samme løsning og kjør kvalitetskontrollen

- [x] Rett klippet fokusmarkering på egenskapsmenyene og kontroller smal skjerm
- [x] Bekreft faktisk opplesning i de tre øvrige menyene med NVDA/Chrome ved Tab og piltaster (manuell skjermlesertest meldt gjennomført 17.12.2026)

- [x] Fjern valgstatus fra startsiden, behold fokus på resultatsidens valgstatus
- [x] Kontroller og rett klipping av valgmarkeringen på foreldre og avkom i iframe
- [x] Kjør samlet kvalitetskontroll for rettelsene

- [x] Flytt avkomstall og krysningsvalg på Resultater og kontroller smal visning og 200 % tekst
- [x] Gjør symbolene for hann og hunn tydeligere og kontroller visningen

- [x] Norske feilsider på begge målformer og kontroll av retur
- [x] Kontroller Resultater og Oppsummering ved 320 px og 200 % tekst
- [x] Fjern ubrukte malfiler og revider README
- [x] Kjør samlet prosjektkontroll for forbedringene
- [x] Samle oppsummeringen i én tabell og kontrollere begge målformer
- [x] Fjern unødvendig venstremarg i iframe-visningen
- [x] Finn relevant kompetansemål i Biologi 2 fra Udir
- [x] Vis alle krysninger samtidig i Oppsummering uten krysningknapper
- [x] Krediter BioRender som opphaver til fluebildene
- [x] Skjul startmenyen og test bekreftet omstart på begge målformer
- [x] Tilpass resultatvisningen til NDLA-rammen og test begge målformer
- [x] Kontroller innbyggingen på ed.test.ndla.no/preview/42636/nb
- [x] Gi stablede foreldrekort store venstrestilte bilder og litt mer bredde
- [x] Lag og kontroller en liten oppstartsillustrasjon nederst, som i Populasjonsgenetikk
- [x] Test ulike egenskaper gjennom flere generasjoner og kontroller resultatfordelingen
- [x] Gjør andre valg av samme kjønn utilgjengelige og test at motsatt kjønn fortsatt kan velges
- [x] Marker valgte foreldre og avkom til neste kryss, og test begge målformer
- [x] La lokal Krysning utføre direkte og kontroller første og senere kryss på begge målformer
- [x] Åpne Resultater automatisk etter krysning og test begge målformer
- [x] Behold menyen uten nummerering, med Resultater og Oppsummering inaktive ved oppstart
- [x] Flytt Krysning til foreldrevalget og resultatene, og skjul Legg til forelder etter to valg
- [x] Høyrestill foreldreknappene og kontroller begge målformer
- [x] Rett formateringsfeil i egne filer og kontroller uten å endre designsystemkopien
- [x] Flytt foreldreknappene til høyre for kjønn og kontroller begge målformer og smal skjerm
- [x] Forklar hvilke eksisterende formateringsfeil som stopper verify
- [x] Kontroller streker og copyrightknapp som i Populasjonsgenetikk
- [x] Sett opp NDLA-designsystemet
- [x] Bygg appen fra github.com/johanrei78/bananflueweb
- [x] Før inn KM6283, målgruppe, Thomas Bedin, endelig adresse og fri innbygging i PROSJEKT.md
- [ ] Kontroller innbyggingen teknisk og bekreft driftsoppsett og tekniske avvik for statisk NDLA-leveranse (venter på NDLA; øvrige felt i PROSJEKT.md er utfylt)
- [x] Sett opp test:e2e og verify
- [x] Kreditering i appen (samme opphav og lisens som prosjektet Populasjonsgenetikk)

- [x] Legg til Angre hann / Angre hunn ved valgstatus, med uendret krysningshistorikk
- [x] Test angre fra foreldre og avkom på begge målformer og kontroller smal visning (35 enhetstester og 32 nettlesertester består; verify stopper på eksisterende designsystemfeil)

- [x] Bekreft at begge angreknappene blir stående på Krysninger når Gjennomfør krysning vises (nettleser og tester på begge målformer)

- [x] Før inn godkjenningen av ekstern Satoshi og ferdigstill prosjektbeskrivelsen med dokumenterte opplysninger
- [x] Sjekk designsystemets kodekontroll på nytt: 24 feil og 2 advarsler, ingen feil i appens egne filer
- [x] Bekreft rettede typebeskrivelser i designsystemkopien: typealias er på plass, og kodekontrollen finner ikke lenger de 24 feilene

- [x] Før inn bekreftet NDLA-rammestørrelse: 700 px bredde og 900 px høyde

- [x] Dokumenter tillatelse til å åpne appen ut av rammen i eget vindu

- [x] Kontroller «Åpne i eget vindu» i faktisk NDLA-testinnbygging: nytt vindu med startsiden og fullskjermknappen er bekreftet

- [x] Gjør lisensboksen til en liten overlay ved copyrightknappen, som i Populasjonsgenetikk, og test begge målformer
