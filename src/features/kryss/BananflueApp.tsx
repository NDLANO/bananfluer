import { Fragment, useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Copyright, Mars, Venus } from "lucide-react";
import {
  Alert,
  AlertDescription,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardFooter,
  Checkbox,
  FullscreenButton,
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
import { lesVisning, OVERFORING, pakkVisning } from "./visningstilstand";
import illustrasjon from "./fluer-og-arv.webp";
import { fluebilder } from "./fluebilder";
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
  const [bekreftÅpen, setBekreftÅpen] = useState(false);
  const [romsligVisning, setRomsligVisning] = useState(false);
  const startKnapp = useRef<HTMLButtonElement>(null);
  const avbrytKnapp = useRef<HTMLButtonElement>(null);
  const omstartDialog = useRef<HTMLDialogElement>(null);
  const fokusTittel = useRef(false);
  const omstartId = useId();
  const lisensKnapp = useRef<HTMLButtonElement>(null);
  const lisensDialog = useRef<HTMLDialogElement>(null);
  const lisensLukk = useRef<HTMLButtonElement>(null);
  const lisensPanelId = useId();
  // Fokus flyttes straks, ikke i close-hendelsen: den kommer forsinket og kunne ta fokus
  // fra «Lukk» hvis boksen ble åpnet igjen med en gang.
  const lukkLisens = () => {
    lisensDialog.current?.close();
    lisensKnapp.current?.focus();
  };
  const meldingRef = useRef<HTMLDivElement>(null);
  const valgstatusRef = useRef<HTMLDivElement>(null);
  const startKryssKnapp = useRef<HTMLButtonElement>(null);
  const angretValg = useRef(false);

  useEffect(() => {
    if (!window.location.hash.startsWith(OVERFORING)) return;
    const tilstand = lesVisning(window.location.hash);
    // Fragmentet brukes bare til overføring; ingen simulering lagres på server eller enhet.
    window.history.replaceState(
      window.history.state,
      "",
      window.location.pathname + window.location.search,
    );
    if (!tilstand) return;
    setSide(tilstand.side);
    setValg(tilstand.valg);
    setKjonn(tilstand.kjonn);
    setPForeldre(tilstand.pForeldre);
    setNeste(tilstand.neste);
    setAlleKryss(tilstand.alleKryss);
    setAktiv(tilstand.aktiv);
    setIgnorerKjonn(tilstand.ignorerKjonn);
    setMelding(tilstand.melding ?? null);
  }, []);

  useEffect(() => {
    const oppdaterVisning = () => {
      setRomsligVisning(window.self === window.top || document.fullscreenElement !== null);
    };
    oppdaterVisning();
    document.addEventListener("fullscreenchange", oppdaterVisning);
    return () => document.removeEventListener("fullscreenchange", oppdaterVisning);
  }, []);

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
    if (angretValg.current) {
      angretValg.current = false;
      return;
    }
    if (neste.length === 1) document.querySelector<HTMLElement>("[data-sist-valgt]")?.focus();
  }, [neste]);

  const valgtMerke = (kjonn: Kjonn, sist: boolean, lesAlltid = false) => (
    <div
      tabIndex={sist ? -1 : undefined}
      data-sist-valgt={sist ? "" : undefined}
      aria-hidden={sist || lesAlltid ? undefined : true}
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
    const dialog = omstartDialog.current;
    if (!dialog) return;
    if (bekreftÅpen && !dialog.open) {
      dialog.showModal();
      avbrytKnapp.current?.focus();
    } else if (!bekreftÅpen && dialog.open) {
      dialog.close();
    }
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
    fokusTittel.current = true;
  };

  // After a menu choice, move focus to the new page's h1 so the page name is announced.
  useEffect(() => {
    if (!fokusTittel.current) return;
    fokusTittel.current = false;
    document.getElementById(side === "oppsummering" ? "h-opp" : "h-res")?.focus();
  }, [side]);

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
    // Close first, so the dialog's focus return cannot override the focus set below.
    if (omstartDialog.current?.open) omstartDialog.current.close();
    setPForeldre([]);
    setNeste([]);
    setAlleKryss([]);
    setAktiv(0);
    setValg(STANDARD);
    setKjonn("Hunn");
    setIgnorerKjonn(false);
    setBekreftÅpen(false);
    setSide("velg");
    // Focus the confirmation, placed above «Velg foreldre».
    vis(t("melding.tilbakestilt"), "ok", true);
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

  const angreNeste = (kjønn: Kjonn) => {
    angretValg.current = true;
    setNeste(neste.filter((ind) => ind.kjonn !== kjønn));
    vis(t("melding.angretNeste", { kjonn: t(`kjonn.${kjønn}` as Key) }), "ok", true);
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
      src={fluebilder[bildekode(f)]}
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
                <div className="@xs:col-start-2">
                  {valgtMerke(ind.kjonn, ind === sistValgt, true)}
                </div>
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
              {valgt && valgtMerke(ind.kjonn, ind === sistValgt, true)}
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
    <div data-testid="app-frame" className="flex min-h-screen bg-background">
      <div
        data-testid="app-surface"
        className={`flex w-full flex-1 flex-col gap-6 bg-card py-6 pr-4 sm:pr-6${romsligVisning ? " pl-4 sm:pl-6" : ""}`}
      >
        <div
          data-testid="top-stripe"
          aria-hidden="true"
          className="h-1 w-full shrink-0 bg-primary"
        />
        <header className="flex flex-col gap-4 pl-0.5">
          {side === "velg" && (
            <div className="flex flex-col gap-1">
              <h1 className="break-words font-display text-3xl font-bold sm:text-4xl">
                {t("app.tittel")}
              </h1>
              <p className="text-muted-foreground">{t("app.ingress")}</p>
            </div>
          )}
          {side !== "velg" && (
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <nav aria-label={t("nav.label")} className="flex flex-wrap gap-2">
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
              <div className="ml-auto">
                <Button ref={startKnapp} variant="ghost" onClick={() => setBekreftÅpen(true)}>
                  {t("nav.startPaNytt")}
                </Button>
              </div>
            </div>
          )}
        </header>

        <main className="flex flex-1 flex-col gap-6 pl-0.5">
          <dialog
            ref={omstartDialog}
            role="alertdialog"
            aria-labelledby={`${omstartId}-tittel`}
            aria-describedby={`${omstartId}-forklaring`}
            onCancel={(event) => {
              event.preventDefault();
              avbrytOmstart();
            }}
            className="fixed m-auto w-full max-w-md rounded-md border border-border bg-popover p-6 text-popover-foreground shadow-hard backdrop:bg-foreground/50"
          >
            <h2 id={`${omstartId}-tittel`} className="mb-4 font-display text-xl font-semibold">
              {t("omstart.advarsel")}
            </h2>
            <p id={`${omstartId}-forklaring`} className="leading-relaxed">
              {t("omstart.forklaring")}
            </p>
            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <Button ref={avbrytKnapp} variant="outline" onClick={avbrytOmstart}>
                {t("omstart.avbryt")}
              </Button>
              <Button onClick={tilbakestill}>{t("omstart.bekreft")}</Button>
            </div>
          </dialog>
          {side === "velg" && (
            <section className="flex flex-col gap-5" aria-labelledby="h-velg">
              {melding?.fokus === true && meldingsfelt}
              <div>
                <h2 id="h-velg" className="break-words font-display text-2xl font-semibold">
                  {t("velg.tittel")}
                </h2>
                <p className="text-muted-foreground">{t("velg.ingress")}</p>
              </div>
              {melding?.fokus !== true && meldingsfelt}
              <div className="grid grid-cols-1 gap-4 px-1 sm:grid-cols-2 lg:grid-cols-4">
                {FELT.map((felt) => (
                  <div key={felt.id} className="flex flex-col gap-1.5">
                    <label htmlFor={felt.id} className="text-sm font-semibold">
                      {t(felt.label)}
                    </label>
                    <div className="relative">
                      <select
                        id={felt.id}
                        value={valg[felt.key]}
                        onChange={(e) => setValg({ ...valg, [felt.key]: e.target.value })}
                        className="h-11 w-full appearance-none rounded-md border border-input bg-card pl-3 pr-9 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {felt.valg.map((v) => (
                          <option key={v} value={v}>
                            {t(`valg.${felt.key}.${v}` as Key)}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-foreground"
                        aria-hidden="true"
                      />
                    </div>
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
                  {pForeldre.length < 2 && <Button onClick={leggTil}>{t("velg.leggTil")}</Button>}
                  {neste.length === 2 && (
                    <Button ref={startKryssKnapp} onClick={utfør}>
                      {t("nav.krysning")}
                    </Button>
                  )}
                  <Button variant="outline" onClick={tilbakestill}>
                    {t("velg.tilbakestill")}
                  </Button>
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
              <h1
                id="h-res"
                tabIndex={-1}
                className="break-words font-display text-2xl font-semibold"
              >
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
                    {(["Hann", "Hunn"] as const).map(
                      (kjønn) =>
                        neste.some((ind) => ind.kjonn === kjønn) && (
                          <Button
                            key={kjønn}
                            variant="secondary"
                            size="sm"
                            onClick={() => angreNeste(kjønn)}
                          >
                            {t(kjønn === "Hann" ? "resultater.angreHann" : "resultater.angreHunn")}
                          </Button>
                        ),
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-3 px-1">
                    <Kryssvelger />
                    <p aria-hidden="true">
                      {t("resultater.status", { nr: aktiv + 1, antall: gjeldende.avkom.length })}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 items-start gap-6">
                    <section
                      className="flex min-w-0 flex-col gap-4"
                      aria-labelledby="h-res-foreldre"
                    >
                      <h2 id="h-res-foreldre" className="font-display text-xl font-semibold">
                        {t("resultater.foreldreBrukt", { nr: aktiv + 1 })}
                      </h2>
                      <div className="grid grid-cols-1 gap-4 px-1 sm:grid-cols-2">
                        {gjeldende.foreldre.map((p, i) => {
                          const erHunn = p.kjonn === "Hunn";
                          const valgt = neste.includes(p);
                          return (
                            <ForelderKort key={i} ind={p} nr={i + 1} valgt={valgt} kompakt>
                              {!valgt && (
                                <Button
                                  size="sm"
                                  variant={valgt ? "default" : "secondary"}
                                  aria-pressed={valgt}
                                  disabled={kanLeggeTil(neste, p.kjonn) !== null}
                                  aria-label={t(
                                    erHunn
                                      ? "resultater.velgHunnLabel"
                                      : "resultater.velgHannLabel",
                                    { beskrivelse: beskriv(fenotype(p)) },
                                  )}
                                  onClick={() => {
                                    if (!valgt) velgNeste(p);
                                  }}
                                >
                                  {t(erHunn ? "resultater.velgHunn" : "resultater.velgHann")}
                                </Button>
                              )}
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
                                hunnValgt || hannValgt
                                  ? "rounded-lg ring-2 ring-primary"
                                  : undefined
                              }
                            >
                              <Card className="h-full">
                                <CardContent className="flex h-full flex-col items-center gap-3 p-5 text-center">
                                  <Flue f={g.fenotype} />
                                  <h3 className="font-display text-base font-semibold leading-tight">
                                    {b}
                                  </h3>
                                  <p className="font-display text-2xl font-bold">
                                    {t("resultater.antall", {
                                      antall: g.hanner.length + g.hunner.length,
                                    })}
                                  </p>
                                  <p className="text-sm text-muted-foreground">
                                    {symbol("Hann")}{" "}
                                    {t("resultater.hanner", { antall: g.hanner.length })}
                                    {" · "}
                                    {symbol("Hunn")}{" "}
                                    {t("resultater.hunner", { antall: g.hunner.length })}
                                  </p>
                                  {hunnValgt &&
                                    valgtMerke("Hunn", !!sistValgt && g.hunner.includes(sistValgt))}
                                  {hannValgt &&
                                    valgtMerke("Hann", !!sistValgt && g.hanner.includes(sistValgt))}
                                  <div className="mt-auto flex flex-wrap justify-center gap-2">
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
                                </CardContent>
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
              <h1
                id="h-opp"
                tabIndex={-1}
                className="break-words font-display text-2xl font-semibold"
              >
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
                      aria-labelledby="ignorer-tekst"
                    />
                    <span id="ignorer-tekst" aria-hidden="true">
                      {t("oppsummering.ignorer")}
                    </span>
                  </label>
                  {alleKryss.map((k, i) => {
                    const tot = k.avkom.length;
                    const fenotyper = grupper(k.avkom);
                    const hid = `h-oppsummering-${i}`;
                    return (
                      <div key={i} className="flex flex-col gap-2">
                        <h2 id={hid} className="mx-1 font-display text-lg font-semibold">
                          {t("oppsummering.krysningTittel", { nr: i + 1, antall: tot })}
                        </h2>
                        <div
                          role="region"
                          aria-label={t("oppsummering.tabellNavn", { nr: i + 1 })}
                          tabIndex={0}
                          className="mx-1 overflow-x-auto rounded-md border border-border bg-card"
                        >
                          <table className="w-full text-left text-sm">
                            <thead className="bg-muted">
                              <tr>
                                {(ignorerKjonn
                                  ? (["tabell.fenotype", "tabell.antall", "tabell.andel"] as const)
                                  : ([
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
                            <tbody>
                              {fenotyper.map((g) => {
                                const n = g.hanner.length + g.hunner.length;
                                return (
                                  <tr
                                    key={bildekode(g.fenotype)}
                                    className="border-t border-border"
                                  >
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
                          </table>
                        </div>
                      </div>
                    );
                  })}
                </>
              )}
            </section>
          )}
          {side === "velg" && alleKryss.length === 0 && pForeldre.length === 0 && (
            <div aria-hidden="true" className="relative min-h-0 flex-1 overflow-hidden">
              <img
                data-testid="start-illustration"
                src={illustrasjon}
                alt=""
                width={1200}
                height={319}
                fetchPriority="high"
                className="pointer-events-none absolute inset-0 size-full object-contain object-bottom"
              />
            </div>
          )}
        </main>
        <footer className="sticky bottom-0 z-10 mt-auto shrink-0 bg-background">
          <div className="flex w-full items-center justify-end gap-2">
            <div data-testid="bottom-stripe" aria-hidden="true" className="h-1 flex-1 bg-primary" />
            <FullscreenButton
              onClickCapture={(event) => {
                if (window.self === window.top) return;
                // Behold bibliotekets knapp og fullskjermhandling, men ta med tilstanden
                // når iframe-handlingen ellers ville åpnet en tom startsimulering.
                event.preventDefault();
                event.stopPropagation();
                const url = new URL(window.location.href);
                url.hash = pakkVisning({
                  side,
                  valg,
                  kjonn,
                  pForeldre,
                  neste,
                  alleKryss,
                  aktiv,
                  ignorerKjonn,
                  melding,
                });
                window.open(url.href, "_blank", "noopener");
              }}
              embeddedLabel={t("visning.egetVindu")}
              fullscreenLabel={t("visning.fullskjerm")}
              exitLabel={t("visning.avsluttFullskjerm")}
            />
            <Button
              ref={lisensKnapp}
              type="button"
              variant="outline"
              size="icon"
              onClick={() => {
                lisensDialog.current?.show();
                // Eksplisitt fokus: autofocus-attributtet finnes ikke når siden tegnes i nettleseren.
                lisensLukk.current?.focus();
              }}
            >
              <Copyright aria-hidden="true" />
              <span className="sr-only">{t("kreditering.knapp")}</span>
            </Button>
          </div>
          <dialog
            ref={lisensDialog}
            aria-labelledby={`${lisensPanelId}-tittel`}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.preventDefault();
                lukkLisens();
              }
            }}
            className="absolute bottom-full right-0 top-auto left-auto m-0 mb-2 w-full max-w-xs border-0 bg-background p-0 text-foreground"
          >
            <Card>
              <CardHeader>
                <h2 id={`${lisensPanelId}-tittel`} className="font-display text-xl font-semibold">
                  {t("kreditering.knapp")}
                </h2>
                {(["kreditering", "kreditering.illustrasjon"] as const).map((key) => (
                  <p key={key} className="mt-2 leading-relaxed">
                    {t(key)
                      .split("CC BY-SA")
                      .map((text, index) => (
                        <Fragment key={index}>
                          {index > 0 && (
                            <a
                              href="https://creativecommons.org/licenses/by-sa/4.0/deed.no"
                              className="text-primary underline"
                            >
                              CC BY-SA
                            </a>
                          )}
                          {text}
                        </Fragment>
                      ))}
                  </p>
                ))}
              </CardHeader>
              <CardFooter>
                <Button ref={lisensLukk} variant="outline" onClick={() => lukkLisens()}>
                  {t("kreditering.lukk")}
                </Button>
              </CardFooter>
            </Card>
          </dialog>
        </footer>
      </div>
    </div>
  );
}
