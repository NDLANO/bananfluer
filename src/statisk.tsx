// Inngang for den statiske leveransen (html, js og css uten server). Se vite.statisk.config.ts.
import { Component, StrictMode, type ReactNode } from "react";
import { createRoot } from "react-dom/client";

import "./styles.css";
import { BananflueApp } from "@/features/kryss/BananflueApp";
import { oversett, parseLang, type Lang } from "@/i18n";

/** Viser en norsk feilmelding i stedet for en tom side hvis appen krasjer. */
class Feilgrense extends Component<{ lang: Lang; children: ReactNode }, { feil: boolean }> {
  override state = { feil: false };

  static getDerivedStateFromError() {
    return { feil: true };
  }

  override render() {
    if (!this.state.feil) return this.props.children;
    const { lang } = this.props;
    return (
      <main className="flex min-h-screen flex-col justify-center gap-4 p-4">
        <h1 className="break-words font-display text-2xl font-semibold">
          {oversett(lang, "feil.tittel")}
        </h1>
        <p>{oversett(lang, "feil.forklaring")}</p>
        <p>
          <a className="text-primary underline" href={`?lang=${lang}`}>
            {oversett(lang, "feil.provIgjen")}
          </a>
        </p>
      </main>
    );
  }
}

const lang = parseLang(new URLSearchParams(window.location.search).get("lang"));
document.documentElement.lang = lang;
document.title = oversett(lang, "app.tittel");

const rot = document.getElementById("app");
if (rot) {
  createRoot(rot).render(
    <StrictMode>
      <Feilgrense lang={lang}>
        <BananflueApp lang={lang} />
      </Feilgrense>
    </StrictMode>,
  );
}
