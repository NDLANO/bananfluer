# Apper som er laget i en app-bygger

Les denne når du overtar en app som er laget i Lovable eller en lignende tjeneste.

Appen skal eksporteres til et NDLA-repo. Før du endrer noe annet, gjør du dette og viser resultatet:

1. Let etter nøkler og hemmeligheter i koden og i git-historikken. Finner du noe, må nøkkelen byttes ut. Det er ikke nok å slette den. Si fra.
2. List alle nettverkskall til andre opphav (Supabase, analyseverktøy, fonter, CDN).
3. Har appen database: sjekk RLS-reglene og om den samler inn personopplysninger.
4. Lag en plan i skiver for å oppfylle «Faste regler» i `AGENTS.md`. Backend som fulgte med generatoren, fjernes eller godkjennes særskilt. Tailwind og shadcn som allerede er i bruk, kan du foreslå å beholde som avvik i `PROSJEKT.md`. Ikke skriv om alt på én gang.

Se også «Hvis backend er godkjent» i `docs/agent/sikkerhet.md`.
