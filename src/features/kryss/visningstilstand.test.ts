import { expect, it } from "vitest";
import { kryss, lagPForelder } from "./genetikk";
import { lesVisning, OVERFORING, pakkVisning, type Visningstilstand } from "./visningstilstand";

function eksempel(): Visningstilstand {
  const valg = { ant: "Aristapedia", oye: "Hvit", kropp: "Sort", vinge: "Redusert" } as const;
  const hunn = lagPForelder(valg, "Hunn");
  const hann = lagPForelder({ ...valg, ant: "Normal", oye: "Rød" }, "Hann");
  const avkom = kryss(hunn, hann, () => 0.6);
  return {
    side: "resultater",
    valg,
    kjonn: "Hann",
    pForeldre: [hunn, hann],
    neste: [avkom[0]!, hunn],
    alleKryss: [{ foreldre: [hunn, hann], avkom }],
    aktiv: 0,
    ignorerKjonn: true,
    melding: {
      tekst: "Utført: hunn er valgt til neste krysning.",
      type: "ok",
      id: 1,
      fokus: "annet",
      tillegg: undefined,
    },
  };
}

it("bevarer feltene, alle genotyper og identiteten til valgte fluer uten ny beregning", () => {
  const original = eksempel();
  const kopi = lesVisning(pakkVisning(original));
  expect(kopi).toMatchObject(original);
  expect(kopi!.neste[0]).toBe(kopi!.alleKryss[0]!.avkom[0]);
  expect(kopi!.neste[1]).toBe(kopi!.alleKryss[0]!.foreldre[0]);
  expect(kopi!.pForeldre[0]).toBe(kopi!.alleKryss[0]!.foreldre[0]);
  expect(kopi!.alleKryss[0]!.avkom[0]).not.toBe(kopi!.alleKryss[0]!.avkom[1]);
});

it("bevarer oppsummering, aktive tidligere kryss og valg av totalvisning", () => {
  const original = eksempel();
  original.side = "oppsummering";
  original.alleKryss.push(original.alleKryss[0]!);
  expect(lesVisning(pakkVisning(original))).toMatchObject(original);
});

it("bevarer uferdig valg på startsiden", () => {
  const original = eksempel();
  original.side = "velg";
  original.alleKryss = [];
  original.pForeldre = [original.pForeldre[0]!];
  original.neste = [];
  expect(lesVisning(pakkVisning(original))).toMatchObject(original);
});

it("bevarer alle kombinasjoner av alleler for hunner og hanner", () => {
  for (const kjonn of ["Hunn", "Hann"] as const) {
    for (let k = 0; k < (kjonn === "Hunn" ? 256 : 128); k++) {
      const bit = (i: number) => Boolean(k & (2 ** i));
      const ind = {
        kjonn,
        antenner: [bit(0) ? "A" : "a", bit(1) ? "A" : "a"] as [string, string],
        haplotyper: [
          `${bit(2) ? "G" : "g"}-${bit(3) ? "V" : "v"}`,
          `${bit(4) ? "G" : "g"}-${bit(5) ? "V" : "v"}`,
        ] as [string, string],
        oyefargeX:
          kjonn === "Hann" ? [bit(6) ? "W" : "w"] : [bit(6) ? "W" : "w", bit(7) ? "W" : "w"],
      };
      const original = eksempel();
      original.side = "velg";
      original.alleKryss = [];
      original.pForeldre = [ind];
      original.neste = [];
      expect(lesVisning(pakkVisning(original))!.pForeldre[0]).toEqual(ind);
    }
  }
});

it("avviser ugyldige fragmenter, referanser og aktive kryss", () => {
  expect(lesVisning("#annet")).toBeNull();
  expect(lesVisning(OVERFORING + "%ugyldig")).toBeNull();
  const original = eksempel();
  original.aktiv = 2;
  expect(lesVisning(pakkVisning(original))).toBeNull();
  const hash = pakkVisning(eksempel());
  const data = JSON.parse(decodeURIComponent(hash.slice(OVERFORING.length)));
  data.neste = [199999];
  expect(lesVisning(OVERFORING + encodeURIComponent(JSON.stringify(data)))).toBeNull();
});
