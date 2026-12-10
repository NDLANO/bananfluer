# Regelverk og kilder

Denne filen er skrevet for mennesker. Den viser hvor reglene i `AGENTS.md` kommer fra. Agenten trenger den ikke for å kode.

Dette er ikke juridisk rådgivning. NDLAs personvernombud og jurister avgjør hvordan regelverket skal tolkes.

## Regelverk og føringer

| Regel | Hva den betyr for koden |
|---|---|
| Personvernforordningen (GDPR) og personopplysningsloven: art. 5, 25, 28, 35 og 44 flg. | Ingen personopplysninger som standard. DPIA før behandling med høy risiko. EØS som standard. |
| Ekomloven § 3-15: samtykke for lagring og lesing på enheten | Bare strengt nødvendig lagring. Ingen sporing. |
| Opplæringslova § 10-1: det beste for eleven. Grunnloven § 104 og barnekonvensjonen art. 3: barnets beste. | Ingen manipulerende design. Læring først. |
| Opplæringslova § 15-3: bokmål og nynorsk til samme tid og samme pris, med unntak | Begge målformer i første versjon (NDLA-praksis, også der loven har unntak) |
| Opplæringslova § 27-1: elever skal ikke utsettes for reklame, heller ikke i læremidler | Ingen reklame, ingen sporing for markedsføring og ingen kommersielle lenker |
| Språklova §§ 9–10: klart språk og offisiell rettskriving | Språkvask og klart språk |
| Likestillings- og diskrimineringsloven § 18 og forskrift om universell utforming av IKT-løsninger | Testing av universell utforming i hver skive |
| Åndsverkloven og Creative Commons-lisenser | Kreditering og lisenssjekk |
| KI-forordningen (ikke innført i Norge ennå): visse bruksområder i utdanning er høyrisiko, og følelsesgjenkjenning i utdanningsinstitusjoner er forbudt | Ingen vurderende KI uten godkjenning |
| Udirs råd om KI og personvern | Ikke samtykke som grunnlag. Ikke modeller som trener på elevdata. |
| Nasjonal anbefaling om KI i skolen (juni 2026) | KI som støtter resonnering |
| Læreplanverket LK20 | Knytt appen til kompetansemål |
| NSMs grunnprinsipper for IKT-sikkerhet v2.1 og Digdirs overordnede arkitekturprinsipper | Sikkerhetskravene i `AGENTS.md` og `docs/agent/sikkerhet.md`. Sikkerhet og personvern fra start. |

## Om NDLA

- NDLA (Nasjonal digital læringsarena) er et interfylkeskommunalt samarbeid som lager fritt tilgjengelige, åpne digitale læremidler for videregående opplæring. Innholdet lages og kvalitetssikres av NDLAs fagmiljøer, der mange også jobber i videregående skole.
- Alle læringsressurser på ndla.no er åpne uten innlogging. Feide-innlogging brukes til Min NDLA og NDLAs prateroboter. Derfor skal appene fungere uten innlogging.
- Det meste av innholdet deles under Creative Commons-lisenser (for eksempel CC BY-SA 4.0). NDLAs egen kode er åpen kildekode på GitHub (`NDLANO`, GPL-3.0).
- NDLA bruker allerede H5P for mye interaktivt innhold, med egen tilgjengelighetsrapport mot WCAG 2.1.

## Personvern

Personvernforordningen gjelder som norsk lov gjennom personopplysningsloven.

**Prinsippene (art. 5) gjelder all behandling:** lovlighet, rettferdighet og åpenhet, formålsbegrensning, dataminimering, riktighet, lagringsbegrensning, integritet og konfidensialitet, og ansvar. **Art. 25** krever innebygd personvern og personvern som standardinnstilling: som standard behandles bare de opplysningene som er nødvendige for formålet.

**Før personopplysninger kan behandles** (ansvaret ligger hos NDLA som behandlingsansvarlig, med råd fra personvernombudet):
- vurdering av personvernkonsekvenser, DPIA (art. 35). Loven krever det når behandlingen kan gi høy risiko, og Udir krever det før bruk av språkmodeller.
- databehandleravtale med leverandører (art. 28)
- oppdatert personvernerklæring og protokoll
- avklart grunnlag for overføring hvis data skal ut av EØS (art. 44 flg.). Velg tjenester i EØS som standard. Datatilsynet anbefaler å ha en plan for å bytte leverandør hvis grunnlaget for overføring til USA faller bort.

**Samtykke.** Udir skriver at skolens bruk av generativ KI ikke kan bygge på samtykke fra elever eller foreldre.

**Informasjonskapsler.** Ekomloven § 3-15 (i kraft fra 1. januar 2025) krever samtykke som oppfyller kravene i personvernforordningen for å lagre eller lese informasjon på brukerens enhet. Unntatt er det som er strengt nødvendig for å levere en tjeneste brukeren uttrykkelig har bedt om. Paragrafen gjelder all lagring på enheten, også når dataene ikke er personopplysninger.

**KI og personvern (Udir):** Ikke bruk språkmodeller som trener på det elever og ansatte skriver. Det eleven skriver, bør ikke enkelt kunne kobles til hvem som skrev det.

## Universell utforming

Likestillings- og diskrimineringsloven § 18 og forskrift om universell utforming av IKT-løsninger. Offentlig sektor skal oppfylle 48 av suksesskriteriene på nivå A og AA i WCAG 2.1, ha tilgjengelighetserklæring på uustatus.no og ha en tilbakemeldingsfunksjon. Erklæringen og tilbakemeldingsfunksjonen er NDLAs ansvar. Uutilsynet fører tilsyn.

Versjon 1.1 av `AGENTS.md` hadde også «Mål: WCAG 2.2 AA der det er mulig». Versjon 1.2 krever WCAG 2.1 A og AA, pluss to navngitte krav fra WCAG 2.2 (2.5.7 og 2.5.8).

## Språk

- Opplæringslova § 15-3: skolen skal bruke læremidler som finnes på bokmål og nynorsk til samme tid og samme pris. Unntak gjelder blant annet læremidler i faget norsk, fag med 300 eller færre elever per årskull, og læremidler der norsk tekst er en mindre del. Appen er en del av læremiddelet.
- Språklova: offentlige organ skal skrive klart og korrekt språk tilpasset målgruppen (§ 9) og følge offisiell rettskriving (§ 10).
- Når målform ikke er avklart, leser appen `?lang=nb|nn` og bruker bokmål hvis parameteren mangler. Det er en midlertidig reserveløsning, ikke en rangering av målformene.

## Opphavsrett

Åndsverkloven gjelder. Det meste av NDLAs innhold har Creative Commons-lisenser, men ikke alt.

## KI i appen

- **KI-forordningen (EUs AI Act)** er ennå ikke innført i Norge. I EU gjelder reglene for høyrisikosystemer i utdanning (vedlegg III) fra 2. desember 2027. `AGENTS.md` ber agenten bygge som om forordningen gjelder.
- Visse bruksområder i utdanning er høyrisiko (vedlegg III nr. 3).
- Forordningen forbyr KI som utleder følelser hos personer i utdanningsinstitusjoner (art. 5 nr. 1 bokstav f). Unntakene gjelder bare medisinske formål og sikkerhetsformål.
- KI som støtter resonnering med hint, motspørsmål og veiledning steg for steg: forskning tyder på at det gir mer varig læring, og det passer med den nasjonale anbefalingen om at elever i videregående bør lære å bruke KI på en hensiktsmessig måte.
- Regler som allerede gjelder, gjelder fullt ut også for KI: personvern, åndsverk og opplæringslova.

## Sikkerhet: hvorfor «statisk først»

Typiske risikoer for små apper som bygges inn i artikler: XSS (skadelig skript i siden), databaser som lekker, nøkler i koden, angrep via npm-pakker, misbruk av meldinger mellom iframe og side, og sporing fra tredjeparter.

Uten backend finnes det ingen database som kan lekke. Eksempel fra virkeligheten: CVE-2025-48757 gjaldt mangelfulle Row Level Security-regler i apper laget med Lovable. Angripere uten innlogging kunne lese og skrive i databasetabeller. Lovable mener at hver kunde selv har ansvaret for reglene. Det er nettopp poenget: sikkerheten er vårt ansvar.

## Kilder

- Personopplysningsloven (med personvernforordningen): https://lovdata.no/dokument/NL/lov/2018-06-15-38
- Opplæringslova: https://lovdata.no/dokument/NL/lov/2023-06-09-30
- Udir om § 15-3 (bokmål og nynorsk i læremidler): https://udir.no/regelverkstolkninger/opplaring/lov-om-grunnskoleopplaringa-og-den-vidaregaande-opplaringa-opplaringslova/fjerde-del--fellesreglar-for-grunnskoleopplaringa-og-den-vidaregaande-opplaringa-for-barn-og-unge/kapittel-15-opplaringssprak-laremiddel-og-skolebibliotek/-15-3-krav-til-rettskriving-og-krav-til-skriftsprak-i-laremiddel
- Språklova: https://lovdata.no/dokument/NL/lov/2021-05-21-42
- Likestillings- og diskrimineringsloven: https://lovdata.no/dokument/NL/lov/2017-06-16-51
- Forskrift om universell utforming av IKT-løsninger: https://lovdata.no/dokument/SF/forskrift/2013-06-21-732
- Åndsverkloven: https://lovdata.no/dokument/NL/lov/2018-06-15-40
- Uutilsynet om kravene i webdirektivet: https://www.uutilsynet.no/webdirektivet-wad/eus-webdirektiv-wad/265
- WCAG 2.1 på norsk: https://www.w3.org/Translations/WCAG21-no-20210618/
- Udir om personvern og KI: https://www.udir.no/kvalitet-og-kompetanse/digitalisering-skole/kunstig-intelligens-i-skolen/personvern-ki/
- Udir om alderstilpasset bruk av KI (samtykke): https://udir.no/api/PdfApi/PrintPageAsPdfDocument/214966
- Regjeringen om KI-forordningen i Norge (høring okt. 2026): https://www.regjeringen.no/no/aktuelt/regjeringen-sender-forenklinger-i-ki-forordningen-pa-horing/id3187283/
- Nasjonal anbefaling om KI i skolen (juni 2026): https://www.regjeringen.no/no/aktuelt/kunstig-intelligens-skal-i-all-hovedsak-ikke-brukes-i-barneskolen/id3166807/
- NSMs grunnprinsipper for IKT-sikkerhet: https://nsm.no/grunnprinsipper-ikt
- Digdirs overordnede arkitekturprinsipper: https://www.digdir.no/digitalisering-og-samordning/overordnede-arkitekturprinsipper/1065
- CVE-2025-48757 (Lovable / Row Level Security): https://nvd.nist.gov/vuln/detail/CVE-2025-48757
- MDN om `frame-ancestors`: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors
- NDLA på GitHub: https://github.com/NDLANO
- NDLAs designmanual: https://designmanual.ndla.no/
- NDLAs designtokens: https://www.npmjs.com/package/@ndla/preset-panda
- NDLAs tilgjengelighetsrapport for H5P: https://explore.ndla.no/h5p-accessibility-report/
- Innlogging på NDLA (åpne ressurser, Feide for Min NDLA og prateroboter): https://support.ndla.no/hc/no/articles/360021744331-P%C3%A5logging-brukernavn-og-passord
