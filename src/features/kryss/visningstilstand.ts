import { z } from "zod";
import type { Fenotype, Individ, Kjonn } from "./genetikk";
import type { Side } from "./navigasjon";

export interface Visningstilstand {
  side: Side;
  valg: Fenotype;
  kjonn: Kjonn;
  pForeldre: Individ[];
  neste: Individ[];
  alleKryss: { foreldre: [Individ, Individ]; avkom: Individ[] }[];
  aktiv: number;
  ignorerKjonn: boolean;
  melding?: {
    tekst: string;
    type: "ok" | "feil";
    id: number;
    fokus: boolean | "annet";
    tillegg: string | undefined;
  } | null;
}

export const OVERFORING = "#bananfluer=";
const indeks = z.number().int().min(0).max(200_000);
const par = z.array(indeks).max(2);
const skjema = z.object({
  v: z.literal(1),
  side: z.enum(["velg", "resultater", "oppsummering"]),
  valg: z.object({
    ant: z.enum(["Normal", "Aristapedia"]),
    oye: z.enum(["Rød", "Hvit"]),
    kropp: z.enum(["Grå", "Sort"]),
    vinge: z.enum(["Normal", "Redusert"]),
  }),
  kjonn: z.enum(["Hunn", "Hann"]),
  individer: z.array(z.number().int().min(0).max(511)).max(200_000),
  pForeldre: par,
  neste: par,
  alleKryss: z
    .array(
      z.object({
        foreldre: z.tuple([indeks, indeks]),
        avkom: z.array(indeks).max(165),
      }),
    )
    .max(1000),
  aktiv: indeks,
  ignorerKjonn: z.boolean(),
  melding: z
    .object({
      tekst: z.string().max(2000),
      type: z.enum(["ok", "feil"]),
      id: z.number().finite(),
      fokus: z.union([z.boolean(), z.literal("annet")]),
      tillegg: z.string().max(2000).optional(),
    })
    .nullable()
    .optional(),
});

// Ni biter bevarer hver allel, ikke bare synlig fenotype. Individ-ID-ene er separate:
// to genetisk like fluer må fortsatt være to ulike individer og ha egne valgmarkeringer.
function kode(ind: Individ): number {
  const verdier = [
    ind.antenner[0] === "A",
    ind.antenner[1] === "A",
    ind.haplotyper[0].includes("G"),
    ind.haplotyper[0].includes("V"),
    ind.haplotyper[1].includes("G"),
    ind.haplotyper[1].includes("V"),
    ind.oyefargeX[0] === "W",
    ind.oyefargeX[1] === "W",
    ind.kjonn === "Hann",
  ];
  return verdier.reduce((sum, verdi, i) => sum + (verdi ? 2 ** i : 0), 0);
}

function individ(k: number): Individ {
  const bit = (i: number) => Boolean(k & (2 ** i));
  const kjonn = bit(8) ? "Hann" : "Hunn";
  const x = bit(6) ? "W" : "w";
  return {
    antenner: [bit(0) ? "A" : "a", bit(1) ? "A" : "a"],
    haplotyper: [
      `${bit(2) ? "G" : "g"}-${bit(3) ? "V" : "v"}`,
      `${bit(4) ? "G" : "g"}-${bit(5) ? "V" : "v"}`,
    ],
    oyefargeX: kjonn === "Hann" ? [x] : [x, bit(7) ? "W" : "w"],
    kjonn,
  };
}

export function pakkVisning(tilstand: Visningstilstand): string {
  const ider = new Map<Individ, number>();
  const individer: number[] = [];
  const id = (ind: Individ) => {
    const kjent = ider.get(ind);
    if (kjent !== undefined) return kjent;
    const ny = individer.length;
    ider.set(ind, ny);
    individer.push(kode(ind));
    return ny;
  };
  const data = {
    ...tilstand,
    v: 1,
    pForeldre: tilstand.pForeldre.map(id),
    neste: tilstand.neste.map(id),
    alleKryss: tilstand.alleKryss.map((k) => ({
      foreldre: k.foreldre.map(id),
      avkom: k.avkom.map(id),
    })),
    individer,
  };
  return OVERFORING + encodeURIComponent(JSON.stringify(data));
}

export function lesVisning(hash: string): Visningstilstand | null {
  if (!hash.startsWith(OVERFORING) || hash.length > 2_000_000) return null;
  try {
    const data = skjema.parse(JSON.parse(decodeURIComponent(hash.slice(OVERFORING.length))));
    const individer = data.individer.map(individ);
    const finn = (id: number): Individ => {
      const ind = individer[id];
      if (!ind) throw new Error("Ugyldig individreferanse");
      return ind;
    };
    const pForeldre = data.pForeldre.map(finn);
    const neste = data.neste.map(finn);
    const alleKryss = data.alleKryss.map((k) => ({
      foreldre: [finn(k.foreldre[0]), finn(k.foreldre[1])] as [Individ, Individ],
      avkom: k.avkom.map(finn),
    }));
    const gyldigPar = (p: Individ[]) => p.length < 2 || p[0]!.kjonn !== p[1]!.kjonn;
    if (
      !gyldigPar(pForeldre) ||
      !gyldigPar(neste) ||
      alleKryss.some((k) => !gyldigPar(k.foreldre)) ||
      (alleKryss.length === 0
        ? data.aktiv !== 0 || data.side !== "velg"
        : data.aktiv >= alleKryss.length)
    )
      return null;
    return {
      ...data,
      pForeldre,
      neste,
      alleKryss,
      melding: data.melding ? { ...data.melding, tillegg: data.melding.tillegg } : null,
    };
  } catch {
    return null;
  }
}
