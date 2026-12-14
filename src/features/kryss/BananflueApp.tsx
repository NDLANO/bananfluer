import { useEffect, useId, useRef, useState } from "react";
import { Copyright, Mars, Venus } from "lucide-react";
import {
  Alert,
  AlertDescription,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  Checkbox,
  RadioGroup,
  RadioGroupItem,
} from "@/design-system/ndla-designsystem-2be42c";
import { oversett, type Key, type Lang } from "@/i18n";
import {
  bildekode,
  fenotype,
  grupper,
  kanLeggeTil,
  kryss,
  lagPForelder,
  tilfeldigFra,
  type Fenotype,
  type Individ,
  type Kjonn,
} from "./genetikk";

import { kanÅpneSide, type Side } from "./navigasjon";
import illustrasjon from "./fluer-og-arv.webp.asset.json";
const SIDER: Side[] = ["resultater", "oppsummering"];
type Melding = {
  tekst: string;
  type: "ok" | "feil";
  id: number;
  /** true: focus the message; "annet": something else gets focus, so stay silent. */
  fokus: boolean | "annet";
  tillegg: string | undefined;
} | null;

const STANDARD: Fenotype = { ant: "Normal", oye: "Rød", kropp: "Grå", vinge: "Normal" };

const FELT = [
  { id: "antenner", key: "ant", label: "felt.antenner", valg: ["Normal", "Aristapedia"] },
  { id: "oyefarge", key: "oye", label: "felt.oyefarge", valg: ["Rød", "Hvit"] },
  { id: "kropp", key: "kropp", label: "felt.kropp", valg: ["Grå", "Sort"] },
  { id: "vinger", key: "vinge", label: "felt.vinger", valg: ["Normal", "Redusert"] },
] as const;

export function BananflueApp({ lang }: { lang: Lang }) {
  const t = (k: Key, p?: Record<string, string | number>) => oversett(lang, k, p);
  const beskriv = (f: Fenotype) =>
    t("beskr.mal", {
      ant: t(`beskr.ant.${f.ant}` as Key),
      oye: t(`beskr.oye.${f.oye}` as Key),
      vinge: t(`beskr.vinge.${f.vinge}` as Key),
      kropp: t(`beskr.kropp.${f.kropp}` as Key),
    });

  const [side, setSide] = useState<Side>("velg");
  const [valg, setValg] = useState<Fenotype>(STANDARD);
  const [kjonn, setKjonn] = useState<Kjonn>("Hunn");
  const [pForeldre, setPForeldre] = useState<Individ[]>([]);
  const [neste, setNeste] = useState<Individ[]>([]);
  const [alleKryss, setAlleKryss] = useState<{ foreldre: [Individ, Individ]; avkom: Individ[] }[]>(
    [],
  );
  const [aktiv, setAktiv] = useState(0);
  const [ignorerKjonn, setIgnorerKjonn] = useState(false);
  const [melding, setMelding] = useState<Melding>(null);
  const [lisensÅpen, setLisensÅpen] = useState(false);
  const [bekreftÅpen, setBekreftÅpen] = useState(false);
  const startKnapp = useRef<HTMLButtonElement>(null);
  const avbrytKnapp = useRef<HTMLButtonElement>(null);
  const startTittel = useRef<HTMLHeadingElement>(null);
  const lisensKnapp = useRef<HTMLButtonElement>(null);
  const lisensPanelId = useId();
  const meldingRef = useRef<HTMLDivElement>(null);
  const valgstatusRef = useRef<HTMLDivElement>(null);
  const startKryssKnapp = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (neste.length === 2) (valgstatusRef.current ?? startKryssKnapp.current)?.focus();
  }, [neste.length]);

  useEffect(() => {
    if (melding?.fokus === true) {
      meldingRef.current?.focus();
    }
  }, [melding]);

  // After the first choice the chosen button is disabled, so focus its green label (runs after the message effect).
  useEffect(() => {
    if (neste.length === 1) document.querySelector<HTMLElement>("[data-sist-valgt]")?.focus();
  }, [neste]);

  const valgtMerke = (kjonn: Kjonn, sist: boolean) => (
    <div
      tabIndex={sist ? -1 : undefined}
      data-sist-valgt={sist ? "" : undefined}
      aria-hidden={sist ? undefined : true}
    >
      <Badge variant="success" className="pl-4">
        {sist && <span className="sr-only">{t("melding.ok", { tekst: "" })}</span>}
        {t("resultater.valgtIndivid", { kjonn: t(`kjonn.${kjonn}` as Key) })}
      </Badge>
    </div>
  );
  // Use one announcement channel: live updates, or focus after a crossing.
  const meldingsfelt = (
    <div aria-live={melding?.fokus ? "off" : "polite"} aria-atomic="true">
      {melding && (
        <div key={melding.id} ref={meldingRef} tabIndex={-1}>
          <Alert role="none" variant={melding.type === "ok" ? "success" : "destructive"}>
            <AlertDescription>
              {melding.tekst}
              {melding.tillegg && <span className="sr-only"> {melding.tillegg}</span>}
            </AlertDescription>
          </Alert>
        </div>
      )}
    </div>
  );
  const sistValgt = neste.length === 1 ? neste[0] : undefined;

  useEffect(() => {
    if (bekreftÅpen) avbrytKnapp.current?.focus();
  }, [bekreftÅpen]);

  const avbrytOmstart = () => {
    setBekreftÅpen(false);
    startKnapp.current?.focus();
  };

  const vis = (
    tekst: string,
    type: "ok" | "feil",
    fokus: boolean | "annet" = false,
    tillegg?: string,
  ) =>
    setMelding({
      tillegg,
      tekst: t(type === "ok" ? "melding.ok" : "melding.feil", { tekst }),
      type,
      id: Date.now(),
      fokus,
    });

  const gåTil = (s: Side) => {
    if (!kanÅpneSide(s, alleKryss.length)) return;
    setMelding(null);
    setBekreftÅpen(false);
    setSide(s);
  };

  const leggTil = () => {
    const feil = kanLeggeTil(pForeldre, kjonn);
    if (feil) return vis(t(feil === "fullt" ? "melding.bareTo" : "melding.motsattP"), "feil");
    const ny = [...pForeldre, lagPForelder(valg, kjonn)];
    setPForeldre(ny);
    if (ny.length === 2) setNeste(ny);
    vis(
      t("melding.lagtTil", { nr: ny.length }),
      "ok",
      false,
      ny.length < 2 ? t("melding.fortsattPaKnapp", { knapp: t("velg.leggTil") }) : undefined,
    );
  };

  const tilbakestill = () => {
    setPForeldre([]);
    setNeste([]);
    setAlleKryss([]);
    setAktiv(0);
    setValg(STANDARD);
    setKjonn("Hunn");
    setIgnorerKjonn(false);
    setLisensÅpen(false);
    setBekreftÅpen(false);
    setSide("velg");
    requestAnimationFrame(() => startTittel.current?.focus());
    vis(t("melding.tilbakestilt"), "ok");
  };

  const utfør = () => {
    if (neste.length !== 2) return vis(t("melding.manglerForeldre"), "feil");
    const foreldre: [Individ, Individ] = [neste[0]!, neste[1]!];
    const ny = [...alleKryss, { foreldre, avkom: kryss(foreldre[0], foreldre[1]) }];
    setAlleKryss(ny);
    setAktiv(ny.length - 1);
    setNeste([]);
    setSide("resultater");
    vis(t("melding.kryssFerdig", { nr: ny.length }), "ok", true);
  };

  const velgNeste = (ind: Individ) => {
    const feil = kanLeggeTil(neste, ind.kjonn);
    if (feil) return vis(t(feil === "fullt" ? "melding.harTo" : "melding.motsatt"), "feil");
    setNeste([...neste, ind]);
    // The chosen button becomes disabled; focus moves to the green label or the selection status instead.
    vis(t("melding.valgtNeste", { kjonn: t(`kjonn.${ind.kjonn}` as Key) }), "ok", "annet");
  };

  const symbol = (k: Kjonn) => {
    const Ikon = k === "Hunn" ? Venus : Mars;
    return <Ikon aria-hidden="true" className="inline-block size-5 align-middle text-foreground" />;
  };

  const Flue = ({
    f,
    størrelse = "w-32",
    beskrevet = false,
  }: {
    f: Fenotype;
    størrelse?: string;
    beskrevet?: boolean;
  }) => (
    <img
      src={`/images/${bildekode(f)}.webp`}
      alt={beskrevet ? t("bilde.alt", { beskrivelse: beskriv(f) }) : ""}
      width={320}
      height={320}
      loading="lazy"
      className={`${størrelse} aspect-square h-auto`}
    />
  );

  const ForelderKort = ({
    ind,
    nr,
    valgt = false,
    kompakt = false,
    children,
  }: {
    ind: Individ;
    nr: number;
    valgt?: boolean;
    kompakt?: boolean;
    children?: React.ReactNode;
  }) => {
    const f = fenotype(ind);
    const Heading = side === "velg" ? "h4" : "h3";
    return (
      <div className={valgt ? "h-full rounded-lg ring-2 ring-primary" : "h-full"}>
        <Card className="@container h-full">
          {kompakt ? (
            /* Heading comes first in reading order; the grid still shows the image on the left. */
            <CardHeader className="grid grid-cols-1 content-start @xs:grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-2">
              <Heading className="@xs:col-start-2 @xs:row-start-1 font-display text-base font-semibold">
                {t("forelder.nr", { nr })} <span aria-hidden="true">{symbol(ind.kjonn)}</span>
                <span className="sr-only">({t(`kjonn.${ind.kjonn}` as Key)})</span>
              </Heading>
              <div className="@xs:col-start-1 @xs:row-span-4 @xs:row-start-1 @xs:self-center">
                <Flue f={f} størrelse="w-20 sm:w-32" beskrevet />
              </div>
              <p aria-hidden="true" className="@xs:col-start-2 text-sm text-muted-foreground">
                {beskriv(f)}
              </p>
              {valgt && (
                <div className="@xs:col-start-2">{valgtMerke(ind.kjonn, ind === sistValgt)}</div>
              )}
              {children && <div className="@xs:col-start-2">{children}</div>}
            </CardHeader>
          ) : (
            <CardContent className="flex flex-col items-center gap-3 p-5 text-center">
              <Heading className="font-display text-base font-semibold">
                {t("forelder.nr", { nr })} <span aria-hidden="true">{symbol(ind.kjonn)}</span>
                <span className="sr-only">({t(`kjonn.${ind.kjonn}` as Key)})</span>
              </Heading>
              <Flue f={f} beskrevet />
              <p aria-hidden="true" className="text-sm text-muted-foreground">
                {beskriv(f)}
              </p>
              {valgt && valgtMerke(ind.kjonn, ind === sistValgt)}
              {children}
            </CardContent>
          )}
        </Card>
      </div>
    );
  };

  const Kryssvelger = () => (
    <div role="group" aria-label={t("resultater.velgKryss")} className="flex flex-wrap gap-2">
      {alleKryss.map((k, i) => (
        <Button
          key={i}
          size="sm"
          variant={i === aktiv ? "default" : "outline"}
          aria-label={t("resultater.status", { nr: i + 1, antall: k.avkom.length })}
          aria-pressed={i === aktiv}
          onClick={() => setAktiv(i)}
        >
          {t("resultater.kryss", { nr: i + 1 })}
        </Button>
      ))}
    </div>
  );

  const prosent = (n: number, tot: number) =>
    `${((n * 100) / tot).toFixed(1).replace(".", ",")}\u00a0%`;
  const gjeldende = alleKryss[aktiv];

  return (
    <div className="flex min-h-screen max-w-5xl flex-col gap-6 py-6 pr-4 sm:pr-6">
      <div aria-hidden="true" className="h-1 w-full shrink-0 bg-primary" />
      <header className="flex flex-col gap-4">
        {side === "velg" && (
          <div className="flex flex-col gap-1">
            <h1
              ref={startTittel}
              tabIndex={-1}
              className="break-words font-display text-3xl font-bold sm:text-4xl"
            >
              {t("app.tittel")}
            </h1>
            <p className="text-muted-foreground">{t("app.ingress")}</p>
          </div>
        )}
        {side !== "velg" && (
          <nav aria-label={t("nav.label")} className="flex flex-wrap gap-2 px-1">
            <Button
              ref={startKnapp}
              variant="ghost"
              aria-expanded={bekreftÅpen}
              onClick={() => setBekreftÅpen(true)}
            >
              {t("nav.startPaNytt")}
            </Button>
            {SIDER.map((s) => (
              <Button
                key={s}
                size="sm"
                variant={s === side ? "default" : "ghost"}
                aria-current={s === side ? "page" : undefined}
                disabled={!kanÅpneSide(s, alleKryss.length)}
                onClick={() => gåTil(s)}
              >
                {t(`nav.${s}` as Key)}
              </Button>
            ))}
          </nav>
        )}
      </header>

      <main className="flex flex-1 flex-col gap-6">
        {bekreftÅpen && (
          <Alert
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.preventDefault();
                avbrytOmstart();
              }
            }}
          >
            <AlertDescription>
              <p>{t("omstart.advarsel")}</p>
              <p>{t("omstart.forklaring")}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button ref={avbrytKnapp} variant="outline" onClick={avbrytOmstart}>
                  {t("omstart.avbryt")}
                </Button>
                <Button onClick={tilbakestill}>{t("omstart.bekreft")}</Button>
              </div>
            </AlertDescription>
          </Alert>
        )}
        {side === "velg" && (
          <section className="flex flex-col gap-5" aria-labelledby="h-velg">
            <div>
              <h2 id="h-velg" className="break-words font-display text-2xl font-semibold">
                {t("velg.tittel")}
              </h2>
              <p className="text-muted-foreground">{t("velg.ingress")}</p>
            </div>
            {meldingsfelt}
            <div className="grid grid-cols-1 gap-4 px-1 sm:grid-cols-2 lg:grid-cols-4">
              {FELT.map((felt) => (
                <div key={felt.id} className="flex flex-col gap-1.5">
                  <label htmlFor={felt.id} className="text-sm font-semibold">
                    {t(felt.label)}
                  </label>
                  <select
                    id={felt.id}
                    value={valg[felt.key]}
                    onChange={(e) => setValg({ ...valg, [felt.key]: e.target.value })}
                    className="h-11 rounded-md border border-input bg-card px-3 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {felt.valg.map((v) => (
                      <option key={v} value={v}>
                        {t(`valg.${felt.key}.${v}` as Key)}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-5 px-1 sm:flex-row sm:items-end">
              <fieldset className="flex flex-col gap-2">
                <legend className="mb-1 text-sm font-semibold">{t("felt.kjonn")}</legend>
                <RadioGroup
                  value={kjonn}
                  onValueChange={(v) => setKjonn(v as Kjonn)}
                  className="flex flex-wrap gap-6"
                >
                  {(["Hunn", "Hann"] as const).map((k) => (
                    <label key={k} className="flex min-h-6 cursor-pointer items-center gap-2">
                      <RadioGroupItem value={k} aria-labelledby={`kjonn-tekst-${k}`} />
                      <span id={`kjonn-tekst-${k}`} aria-hidden="true">
                        {t(`kjonn.${k}` as Key)}
                      </span>{" "}
                      <span aria-hidden="true">{symbol(k)}</span>
                    </label>
                  ))}
                </RadioGroup>
              </fieldset>
              <div className="flex flex-wrap justify-end gap-3 sm:ml-auto">
                {pForeldre.length < 2 && (
                  <Button size="sm" onClick={leggTil}>
                    {t("velg.leggTil")}
                  </Button>
                )}
                <Button variant="outline" onClick={tilbakestill}>
                  {t("velg.tilbakestill")}
                </Button>
                {neste.length === 2 && (
                  <Button ref={startKryssKnapp} onClick={utfør}>
                    {t("nav.krysning")}
                  </Button>
                )}
              </div>
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold">{t("velg.valgte")}</h3>
              {pForeldre.length === 0 ? (
                <p className="text-muted-foreground">{t("velg.ingen")}</p>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {pForeldre.map((p, i) => (
                    <ForelderKort key={i} ind={p} nr={i + 1} />
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {side === "resultater" && (
          <section className="flex flex-col gap-5" aria-labelledby="h-res">
            <h1 id="h-res" className="break-words font-display text-2xl font-semibold">
              {t("resultater.tittel")}
            </h1>
            {meldingsfelt}
            {!gjeldende ? (
              <p>{t("resultater.ingen")}</p>
            ) : (
              <>
                <div className="flex flex-wrap items-center gap-3 px-1">
                  <div ref={valgstatusRef} tabIndex={-1}>
                    <Badge variant="secondary">
                      {neste.length === 2 && <span className="sr-only">{melding?.tekst} </span>}
                      {t("resultater.valgtTilNeste", { antall: neste.length })}
                    </Badge>
                  </div>
                  {neste.length === 2 && <Button onClick={utfør}>{t("nav.krysning")}</Button>}
                </div>
                <div className="flex flex-wrap items-center gap-3 px-1">
                  <Kryssvelger />
                  <p aria-hidden="true">
                    {t("resultater.status", { nr: aktiv + 1, antall: gjeldende.avkom.length })}
                  </p>
                </div>
                <div className="grid grid-cols-1 items-start gap-6">
                  <section className="flex min-w-0 flex-col gap-4" aria-labelledby="h-res-foreldre">
                    <h2 id="h-res-foreldre" className="font-display text-xl font-semibold">
                      {t("resultater.foreldreBrukt", { nr: aktiv + 1 })}
                    </h2>
                    <div className="grid grid-cols-1 gap-4 px-1 sm:grid-cols-2">
                      {gjeldende.foreldre.map((p, i) => {
                        const erHunn = p.kjonn === "Hunn";
                        const valgt = neste.includes(p);
                        return (
                          <ForelderKort key={i} ind={p} nr={i + 1} valgt={valgt} kompakt>
                            <Button
                              size="sm"
                              variant={valgt ? "default" : "secondary"}
                              aria-pressed={valgt}
                              disabled={kanLeggeTil(neste, p.kjonn) !== null}
                              aria-label={t(
                                erHunn ? "resultater.velgHunnLabel" : "resultater.velgHannLabel",
                                { beskrivelse: beskriv(fenotype(p)) },
                              )}
                              onClick={() => {
                                if (!valgt) velgNeste(p);
                              }}
                            >
                              {t(erHunn ? "resultater.velgHunn" : "resultater.velgHann")}
                            </Button>
                          </ForelderKort>
                        );
                      })}
                    </div>
                  </section>
                  <section className="flex min-w-0 flex-col gap-4" aria-labelledby="h-res-avkom">
                    <h2 id="h-res-avkom" className="font-display text-xl font-semibold">
                      {t("resultater.avkom", { nr: aktiv + 1 })}
                    </h2>
                    <ul className="grid grid-cols-1 gap-4 px-1 sm:grid-cols-2">
                      {grupper(gjeldende.avkom).map((g) => {
                        const b = beskriv(g.fenotype);
                        const hunnValgt = g.hunner.some((ind) => neste.includes(ind));
                        const hannValgt = g.hanner.some((ind) => neste.includes(ind));
                        return (
                          <li
                            key={bildekode(g.fenotype)}
                            className={
                              hunnValgt || hannValgt ? "rounded-lg ring-2 ring-primary" : undefined
                            }
                          >
                            {/* Same layout as the parent cards: heading first, image on the left. */}
                            <Card className="@container h-full">
                              <CardHeader className="grid h-full grid-cols-1 content-start @xs:grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-2">
                                <h3 className="@xs:col-start-2 @xs:row-start-1 font-display text-base font-semibold">
                                  {b}
                                </h3>
                                <div className="@xs:col-start-1 @xs:row-span-6 @xs:row-start-1 @xs:self-center">
                                  <Flue f={g.fenotype} størrelse="w-20 sm:w-32" />
                                </div>
                                <p className="@xs:col-start-2 text-sm">
                                  {t("resultater.antall", {
                                    antall: g.hanner.length + g.hunner.length,
                                  })}
                                </p>
                                <p className="@xs:col-start-2 text-sm text-muted-foreground">
                                  {symbol("Hann")}{" "}
                                  {t("resultater.hanner", { antall: g.hanner.length })}
                                  {" · "}
                                  {symbol("Hunn")}{" "}
                                  {t("resultater.hunner", { antall: g.hunner.length })}
                                </p>
                                {hunnValgt && (
                                  <div className="@xs:col-start-2">
                                    {valgtMerke(
                                      "Hunn",
                                      !!sistValgt && g.hunner.includes(sistValgt),
                                    )}
                                  </div>
                                )}
                                {hannValgt && (
                                  <div className="@xs:col-start-2">
                                    {valgtMerke(
                                      "Hann",
                                      !!sistValgt && g.hanner.includes(sistValgt),
                                    )}
                                  </div>
                                )}
                                <div className="@xs:col-start-2 flex flex-wrap gap-2">
                                  <Button
                                    size="sm"
                                    variant={hunnValgt ? "default" : "secondary"}
                                    aria-pressed={hunnValgt}
                                    disabled={
                                      g.hunner.length === 0 || kanLeggeTil(neste, "Hunn") !== null
                                    }
                                    aria-label={t("resultater.velgHunnLabel", { beskrivelse: b })}
                                    onClick={() => {
                                      if (!hunnValgt)
                                        velgNeste(tilfeldigFra(g.hunner, Math.random));
                                    }}
                                  >
                                    {t("resultater.velgHunn")}
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant={hannValgt ? "default" : "secondary"}
                                    aria-pressed={hannValgt}
                                    disabled={
                                      g.hanner.length === 0 || kanLeggeTil(neste, "Hann") !== null
                                    }
                                    aria-label={t("resultater.velgHannLabel", { beskrivelse: b })}
                                    onClick={() => {
                                      if (!hannValgt)
                                        velgNeste(tilfeldigFra(g.hanner, Math.random));
                                    }}
                                  >
                                    {t("resultater.velgHann")}
                                  </Button>
                                </div>
                              </CardHeader>
                            </Card>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                </div>
              </>
            )}
          </section>
        )}

        {side === "oppsummering" && (
          <section className="flex flex-col gap-5" aria-labelledby="h-opp">
            <h1 id="h-opp" className="break-words font-display text-2xl font-semibold">
              {t("oppsummering.tittel")}
            </h1>
            {meldingsfelt}
            {alleKryss.length === 0 ? (
              <p>{t("resultater.ingen")}</p>
            ) : (
              <>
                <label className="mx-1 flex min-h-6 cursor-pointer items-center gap-2">
                  <Checkbox
                    checked={ignorerKjonn}
                    onCheckedChange={(v) => setIgnorerKjonn(v === true)}
                  />
                  {t("oppsummering.ignorer")}
                </label>
                <div
                  role="region"
                  aria-label={t("oppsummering.caption")}
                  tabIndex={0}
                  className="mx-1 overflow-x-auto rounded-md border border-border bg-card"
                >
                  <table className="w-full text-left text-sm">
                    <caption className="sr-only">{t("oppsummering.caption")}</caption>
                    <thead className="bg-muted">
                      <tr>
                        {(ignorerKjonn
                          ? ([
                              "tabell.krysning",
                              "tabell.fenotype",
                              "tabell.antall",
                              "tabell.andel",
                            ] as const)
                          : ([
                              "tabell.krysning",
                              "tabell.fenotype",
                              "tabell.antall",
                              "tabell.andel",
                              "tabell.antallHanner",
                              "tabell.andelHanner",
                              "tabell.antallHunner",
                              "tabell.andelHunner",
                            ] as const)
                        ).map((kol) => (
                          <th key={kol} scope="col" className="p-3 font-semibold">
                            {t(kol)}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    {alleKryss.map((k, i) => {
                      const tot = k.avkom.length;
                      const fenotyper = grupper(k.avkom);
                      return (
                        <tbody key={i}>
                          {fenotyper.map((g, rad) => {
                            const n = g.hanner.length + g.hunner.length;
                            return (
                              <tr key={bildekode(g.fenotype)} className="border-t border-border">
                                {rad === 0 && (
                                  <th
                                    scope="rowgroup"
                                    rowSpan={fenotyper.length}
                                    className="p-3 align-top font-semibold"
                                  >
                                    {t("resultater.status", { nr: i + 1, antall: tot })}
                                  </th>
                                )}
                                <th scope="row" className="p-3 font-normal">
                                  {beskriv(g.fenotype)}
                                </th>
                                <td className="p-3 tabular-nums">{n}</td>
                                <td className="p-3 tabular-nums">{prosent(n, tot)}</td>
                                {!ignorerKjonn && (
                                  <>
                                    <td className="p-3 tabular-nums">{g.hanner.length}</td>
                                    <td className="p-3 tabular-nums">
                                      {prosent(g.hanner.length, tot)}
                                    </td>
                                    <td className="p-3 tabular-nums">{g.hunner.length}</td>
                                    <td className="p-3 tabular-nums">
                                      {prosent(g.hunner.length, tot)}
                                    </td>
                                  </>
                                )}
                              </tr>
                            );
                          })}
                        </tbody>
                      );
                    })}
                  </table>
                </div>
              </>
            )}
          </section>
        )}
        {side === "velg" && alleKryss.length === 0 && (
          <div aria-hidden="true" className="relative min-h-0 flex-1 overflow-hidden">
            <img
              data-testid="start-illustration"
              src={illustrasjon.url}
              alt=""
              width={1200}
              height={319}
              fetchPriority="high"
              className="pointer-events-none absolute inset-0 size-full object-contain object-bottom"
            />
          </div>
        )}
      </main>
      <footer
        className="sticky bottom-0 z-10 mt-auto shrink-0 bg-background"
        onKeyDown={(e) => {
          if (e.key === "Escape" && lisensÅpen) {
            setLisensÅpen(false);
            lisensKnapp.current?.focus();
          }
        }}
      >
        <div className="relative flex w-full items-center gap-2">
          <div aria-hidden="true" className="h-1 flex-1 bg-primary" />
          <Button
            ref={lisensKnapp}
            type="button"
            variant="outline"
            size="icon"
            aria-expanded={lisensÅpen}
            aria-controls={lisensPanelId}
            onClick={() => setLisensÅpen((åpen) => !åpen)}
          >
            <Copyright aria-hidden="true" />
            <span className="sr-only">{t("kreditering.knapp")}</span>
          </Button>
          {lisensÅpen && (
            <Card id={lisensPanelId} className="absolute right-0 bottom-full mb-2 w-full max-w-xs">
              <CardHeader>
                <CardDescription>{t("kreditering")}</CardDescription>
                <CardDescription>{t("kreditering.illustrasjon")}</CardDescription>
              </CardHeader>
            </Card>
          )}
        </div>
      </footer>
    </div>
  );
}
