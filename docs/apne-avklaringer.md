# Åpne avklaringer

Denne filen er for den som eier `AGENTS.md`. Agenten trenger den ikke. Her står spørsmål som NDLA må avgjøre. `AGENTS.md` inneholder bare det som er bestemt, så hvert punkt viser hva som gjelder inntil videre.

## Fra versjon 1.1

| Spørsmål | Gjelder inntil videre |
|---|---|
| Hvem eier `AGENTS.md` hos NDLA, og hvor ligger siste versjon? | Ikke fylt ut |
| Finnes det et ESLint-oppsett fra NDLA som små apper skal bruke? | ESLint og Prettier uten NDLA-oppsett |
| Skal små apper bruke samme pakkebehandler som ndla.no? | npm med `package-lock.json` |
| Hvordan merker NDLA bilder laget med KI? | «Illustrasjon laget med KI» i bildetekst eller kreditering |
| Hvilket domene skal appene kjøre fra? Det skal ikke være et underdomene av ndla.no. | Føres opp i `PROSJEKT.md` per prosjekt |
| `@ndla/preset-panda` og `@ndla/primitives` hadde versjon 0.0.x i desember 2026. Er de stabile nok? | Lås versjonen |

## Nye i versjon 1.2

| Spørsmål | Gjelder inntil videre |
|---|---|
| WCAG-nivå. Versjon 1.1 sa både «minimum 2.1 A og AA» og «mål: 2.2 AA der det er mulig». | Regel 6: WCAG 2.1 A og AA, pluss 2.5.7 og 2.5.8 fra WCAG 2.2 |
| Hva er en «stor avhengighet»? | Mer enn 20 kB komprimert i bunten. Tallet er et forslag. |
| Git-konvensjon: grennavn, format på commit-meldinger, og om agenten kan pushe eller opprette PR uten å spørre. | Agenten foreslår en commit når en skive er ferdig |
| Målbare krav for «ikke mye tekst» og «grunnleggende ferdigheter når det er naturlig». | Står uendret i `docs/agent/pedagogikk.md` |

## Forslag som krever arbeid utenfor instruksfilene

- **Mal-repo.** `package.json` med kommandoene og `verify`, ESLint-oppsett, Playwright med axe og nettverkssjekk, og testen for like i18n-nøkler. Da kan agenten lese oppsettet rett ut av repoet.
- **Kodeeksempler i malen.** Oppslag med `t('nøkkel')`, og `postMessage` med sjekk av `event.origin`.
- **Håndheving i CI.** Reglene under kan sjekkes av verktøy, uansett hvilket KI-verktøy brukeren velger:

| Regel | Kan håndheves av |
|---|---|
| Ingen nettverkskall til andre opphav | Playwright-testen, pluss CSP i produksjon |
| Ingen hemmeligheter i repo | Hemmelighetsskanning i pre-commit og CI, for eksempel gitleaks |
| Aldri `innerHTML` eller `eval` med ukjente data | ESLint: `no-eval`, `no-implied-eval`, `react/no-danger` |
| Ingen `any` uten begrunnelse | ESLint: `@typescript-eslint/no-explicit-any` |
| Ingen `console.log` med data | ESLint: `no-console` |
| Under 200 kB komprimert JavaScript | Størrelsessjekk i CI, for eksempel size-limit |
