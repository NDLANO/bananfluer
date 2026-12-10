# Om instruksfilene

Denne filen er for mennesker som bruker eller vedlikeholder instruksen. Agenten trenger den ikke.

## Filene

| Fil | Hva den er | Hvem leser den |
|---|---|---|
| `AGENTS.md` | Felles instruks. Lik i alle NDLA-repo. | Agenten, i hver økt |
| `PROSJEKT.md` | Det som gjelder for ett prosjekt. Fylles ut per repo. | Agenten, i hver økt |
| `CLAUDE.md` | Tillegg som bare gjelder Claude Code. Importerer de to over. | Claude Code |
| `docs/agent/*.md` | Detaljer agenten leser når oppgaven krever det | Agenten, ved behov |
| `docs/regelverk.md` | Lovgrunnlag og kilder | Mennesker |
| `docs/apne-avklaringer.md` | Spørsmål NDLA må avgjøre | Eieren av instruksen |

## Slik bruker du dem

- Kopier `AGENTS.md`, `CLAUDE.md` og mappen `docs/` uendret til rota i repoet. Da kan alt byttes ut i sin helhet når det kommer en ny versjon.
- Fyll ut `PROSJEKT.md`. Alt som gjelder bare ett prosjekt, skrives der.
- Instruksen gjelder for alle KI-kodeagenter. Verktøy som ikke leser `AGENTS.md` selv, skal få innholdet limt inn i verktøyets egne prosjektinstrukser. Filene under `docs/agent/` må fortsatt ligge i repoet, ellers mangler agenten detaljene.
- Start en ny økt når du bytter oppgave. Da begynner agenten med ren kontekst.

## Gjennomgang

Instruksen gjennomgås når KI-loven blir vedtatt, og minst én gang i året. Datoer og lovstatus står i `docs/regelverk.md`.

## Endringslogg

**1.2 · desember 2026**
- `AGENTS.md` er kortet ned fra om lag 350 til om lag 180 linjer. Detaljer om sikkerhet, personvern, opphavsrett, pedagogikk, KI i appen og migrering er flyttet til `docs/agent/` og leses ved behov.
- «Regelverk og føringer» og «Kilder» er flyttet til `docs/regelverk.md`.
- Kommandoene står tidlig. Ny samlekommando: `npm run verify`.
- «Ferdig» er kortet ned fra elleve til fem punkt. Resten sjekkes av `verify`.
- Regel 6 sier WCAG-nivået ett sted og krever en tastaturtest i Playwright.
- Regel 11 «Bevis før ferdig» er slått sammen med «Bevis, ikke påstå» og «Ferdig».
- «Bygg aldri følelsesgjenkjenning» er løftet inn i regel 5.
- Nytt begrep: endringsnotat. Det er PR-beskrivelsen, eller `NOTES.md` når det ikke finnes en PR.
- Henvisninger bruker navn på seksjoner, ikke nummer.
- `CLAUDE.md` importerer `PROSJEKT.md`.
- Åpne spørsmål er flyttet til `docs/apne-avklaringer.md`.
- «Teknisk standard» krever NDLAs designsystem og lenker til designmanualen.

**1.1 · desember 2026**
- Kapittel 13 «Prosjektspesifikt» er flyttet til `PROSJEKT.md`.

**1.0 · desember 2026**
- Første versjon.
