import { createFileRoute } from "@tanstack/react-router";
import { BananflueApp } from "@/features/kryss/BananflueApp";
import { oversett, parseLang } from "@/i18n";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { lang?: "nb" | "nn" } =>
    search["lang"] === "nn" || search["lang"] === "nb" ? { lang: search["lang"] } : {},
  head: ({ match }) => {
    const lang = parseLang(match.search.lang);
    return {
      meta: [
        { title: oversett(lang, "app.tittel") },
        { name: "description", content: oversett(lang, "app.ingress") },
        { property: "og:title", content: oversett(lang, "app.tittel") },
        { property: "og:description", content: oversett(lang, "app.ingress") },
      ],
    };
  },
  component: Index,
});

function Index() {
  const { lang } = Route.useSearch();
  return <BananflueApp lang={parseLang(lang)} />;
}
