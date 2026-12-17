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
Innbygging hos NDLA (sandbox- og allow-attributter, høydemelding):
Hvordan appen får målform (nb/nn):
Unntak fra bokmål og nynorsk (hva og hvorfor):

Behandler appen personopplysninger?   Nei / Ja: 
Godkjente NDLA-tjenester på andre opphav (f.eks. KI-tjeneste):
Lisens for koden:

Avvik fra AGENTS.md (hva, begrunnelse og hvem som godkjente): Skrifttypen Satoshi hentes fra Fontshare (`api.fontshare.com` og `cdn.fontshare.com`) mens appen kjører, på samme måte som ndla.no. Begrunnelse: NDLA har ikke lisens til å distribuere Satoshi selv, og artikkelen rundt iframen henter allerede fonten derfra. Elevens IP-adresse sendes dermed til Fontshare. Besluttet av Johannes Leiknes Nag 17.12.2026; godkjenning fra ansvarlig hos NDLA (Thomas Bedin) er ikke bekreftet. CSP for appen må tillate `*.fontshare.com` i `style-src` og `font-src`.
Andre kommandoer:
```
