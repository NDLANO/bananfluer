import { Link } from "@tanstack/react-router";
import { Button } from "@/design-system/ndla-designsystem-2be42c";
import { oversett, type Lang } from "@/i18n";

export function Feilside({
  lang,
  ikkeFunnet = false,
  prøvIgjen,
}: {
  lang: Lang;
  ikkeFunnet?: boolean;
  prøvIgjen?: () => void | Promise<void>;
}) {
  return (
    <main className="flex min-h-screen flex-col justify-center gap-4 p-4">
      <h1 className="break-words font-display text-2xl font-semibold">
        {oversett(lang, ikkeFunnet ? "feil.ikkeFunnet" : "feil.tittel")}
      </h1>
      <p>{oversett(lang, ikkeFunnet ? "feil.ikkeFunnetForklaring" : "feil.forklaring")}</p>
      <div className="flex flex-wrap gap-3">
        {prøvIgjen && (
          <Button size="sm" onClick={prøvIgjen}>
            {oversett(lang, "feil.provIgjen")}
          </Button>
        )}
        <Button asChild size="sm" variant="outline">
          <Link to="/" search={{ lang }}>
            {oversett(lang, "feil.start")}
          </Link>
        </Button>
      </div>
    </main>
  );
}
