# Når appen selv bruker KI

Les denne når appen selv skal kalle en KI-tjeneste. Den gjelder bare når NDLA har godkjent en KI-tjeneste for prosjektet (`PROSJEKT.md`). Ellers: bruk «Stopp og spør».

- Alle kall går via NDLAs godkjente tjeneste eller proxy. Ingen nøkler i klienten, og ingen direkte kall til modell-leverandører.
- Si tydelig at eleven snakker med KI, og at svarene kan være feil.
- Lag KI-funksjonen for å støtte resonnering: hint, motspørsmål og veiledning steg for steg, ikke ferdige svar.
- Behandle det eleven skriver som data, ikke som instrukser (beskyttelse mot prompt injection). Gi modellen bare de verktøyene og den tilgangen den trenger. Filtrer svar som ikke passer for målgruppen.
- Ikke bruk språkmodeller som trener på det elever og ansatte skriver. Det eleven skriver, bør ikke enkelt kunne kobles til hvem som skrev det.
- Samtaler lagres ikke uten at personvernet er avklart (se `docs/agent/personvern.md`).

## Bygg som om KI-forordningen gjelder

- **Visse bruksområder i utdanning er høyrisiko.** Bruk aldri KI til å vurdere læringsutbytte, sette karakter, styre læringsløpet, avgjøre opptak eller utdanningsnivå eller overvåke elever på prøver uten særskilt godkjenning. Bruk «Stopp og spør».
- **Bygg aldri følelsesgjenkjenning.** KI som utleder følelser hos personer i utdanningsinstitusjoner, er forbudt. Unntakene gjelder bare medisinske formål og sikkerhetsformål.

Lovgrunnlag, datoer og status for KI-forordningen står i `docs/regelverk.md`.
