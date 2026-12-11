import { oversett, parseLang } from "@/i18n";

/** Minimal reserve ved serverfeil: ingen JavaScript eller stilfiler er nødvendig. */
export function renderErrorPage(requestUrl = "http://localhost/"): string {
  const url = new URL(requestUrl);
  const lang = parseLang(url.searchParams.get("lang"));
  // Bare faste oversettelser og en validert målform settes inn i HTML-en.
  const start = url.pathname.startsWith("/simulering/bananfluer/")
    ? "/simulering/bananfluer/"
    : "/";
  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="utf-8" />
    <title>${oversett(lang, "feil.tittel")}</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
  </head>
  <body>
    <main>
      <h1>${oversett(lang, "feil.tittel")}</h1>
      <p>${oversett(lang, "feil.forklaring")}</p>
      <p><a href="?lang=${lang}">${oversett(lang, "feil.provIgjen")}</a></p>
      <p><a href="${start}?lang=${lang}">${oversett(lang, "feil.start")}</a></p>
    </main>
  </body>
</html>`;
}
