import { describe, expect, it } from "vitest";
import { fenotype, grupper, kanLeggeTil, kryss, lagPForelder, type Fenotype } from "./genetikk";

const vill: Fenotype = { ant: "Normal", oye: "Rød", kropp: "Grå", vinge: "Normal" };
const mutant: Fenotype = { ant: "Aristapedia", oye: "Hvit", kropp: "Sort", vinge: "Redusert" };

describe("genetisk modell", () => {
  it("setter Aristapedia i P-generasjonen til Aa", () => {
    expect(lagPForelder(mutant, "Hunn").antenner).toEqual(["A", "a"]);
  });

  it("fjerner letale AA-avkom", () => {
    const a = lagPForelder({ ...vill, ant: "Aristapedia" }, "Hunn");
    const b = lagPForelder({ ...vill, ant: "Aristapedia" }, "Hann");
    const avkom = kryss(a, b);
    expect(avkom.every((g) => !(g.antenner[0] === "A" && g.antenner[1] === "A"))).toBe(true);
    // Aa x Aa gir 2/3 Aristapedia blant levende
    const andel = avkom.filter((g) => fenotype(g).ant === "Aristapedia").length / avkom.length;
    expect(andel).toBeGreaterThan(0.45);
  });

  it("gir 135–165 zygoter før letale fjernes", () => {
    for (let i = 0; i < 20; i++) {
      const n = kryss(lagPForelder(vill, "Hunn"), lagPForelder(vill, "Hann")).length;
      expect(n).toBeGreaterThanOrEqual(135);
      expect(n).toBeLessThanOrEqual(165);
    }
  });

  it("X-bundet: hvit hunn x rød hann gir hvite hanner og røde hunner", () => {
    const avkom = kryss(lagPForelder({ ...vill, oye: "Hvit" }, "Hunn"), lagPForelder(vill, "Hann"));
    for (const g of avkom) {
      expect(fenotype(g).oye).toBe(g.kjonn === "Hann" ? "Hvit" : "Rød");
    }
  });

  it("koblede gener rekombinerer om lag 20 % i testkryss", () => {
    const f1: ReturnType<typeof lagPForelder> = {
      antenner: ["a", "a"],
      haplotyper: ["G-V", "g-v"],
      oyefargeX: ["W", "W"],
      kjonn: "Hunn",
    };
    const tester = lagPForelder({ ...vill, kropp: "Sort", vinge: "Redusert" }, "Hann");
    let rek = 0,
      tot = 0;
    for (let i = 0; i < 40; i++) {
      for (const g of kryss(f1, tester)) {
        const f = fenotype(g);
        tot++;
        if ((f.kropp === "Grå") !== (f.vinge === "Normal")) rek++;
      }
    }
    expect(rek / tot).toBeGreaterThan(0.17);
    expect(rek / tot).toBeLessThan(0.23);
  });

  it("grupperer avkom med vanligste fenotype først", () => {
    const g = grupper(kryss(lagPForelder(vill, "Hunn"), lagPForelder(mutant, "Hann")));
    const tot = g.map((x) => x.hanner.length + x.hunner.length);
    expect([...tot].sort((a, b) => b - a)).toEqual(tot);
  });

  it("tillater høyst to foreldre med motsatt kjønn", () => {
    const hunn = lagPForelder(vill, "Hunn");
    expect(kanLeggeTil([], "Hunn")).toBeNull();
    expect(kanLeggeTil([hunn], "Hunn")).toBe("sammeKjonn");
    expect(kanLeggeTil([hunn], "Hann")).toBeNull();
    expect(kanLeggeTil([hunn, lagPForelder(vill, "Hann")], "Hann")).toBe("fullt");
  });
});

// Fast frø gjør generasjonskontrollen reproduserbar uten å endre appens tilfeldighet.
function frøetTilfeldighet(frø: number) {
  let tilstand = frø;
  return () => {
    tilstand = (Math.imul(1664525, tilstand) + 1013904223) >>> 0;
    return tilstand / 4294967296;
  };
}

it("viderefører arv fra ulike P-foreldre gjennom F1, F2 og F3", () => {
  const rng = frøetTilfeldighet(2026);
  const recessiv: Fenotype = { ant: "Normal", oye: "Hvit", kropp: "Sort", vinge: "Redusert" };
  const f1 = kryss(lagPForelder(recessiv, "Hunn"), lagPForelder(vill, "Hann"), rng, 20000);
  for (const ind of f1) {
    expect(fenotype(ind)).toEqual({
      ...vill,
      oye: ind.kjonn === "Hann" ? "Hvit" : "Rød",
    });
    expect([...ind.haplotyper].sort()).toEqual(["G-V", "g-v"]);
  }
  const hunn = f1.find((ind) => ind.kjonn === "Hunn");
  const hann = f1.find((ind) => ind.kjonn === "Hann");
  if (!hunn || !hann) throw new Error("F1 må ha begge kjønn");
  const f2 = kryss(hunn, hann, rng, 20000);
  const andel = (regel: (f: Fenotype) => boolean) =>
    f2.filter((ind) => regel(fenotype(ind))).length / f2.length;
  // X-bundet Ww × w og koblede GV/gv-gener med modellens rekombinasjon på 0,2.
  expect(andel((f) => f.oye === "Hvit")).toBeCloseTo(0.5, 1);
  expect(andel((f) => f.kropp === "Sort")).toBeCloseTo(0.25, 1);
  expect(andel((f) => f.vinge === "Redusert")).toBeCloseTo(0.25, 1);
  expect(andel((f) => f.kropp === "Sort" && f.vinge === "Redusert")).toBeCloseTo(0.16, 1);
  expect(andel((f) => f.kropp === "Grå" && f.vinge === "Normal")).toBeCloseTo(0.66, 1);
  const erRecessiv = (ind: (typeof f2)[number]) =>
    JSON.stringify(fenotype(ind)) === JSON.stringify(recessiv);
  const f2Hunn = f2.find((ind) => ind.kjonn === "Hunn" && erRecessiv(ind));
  const f2Hann = f2.find((ind) => ind.kjonn === "Hann" && erRecessiv(ind));
  if (!f2Hunn || !f2Hann) throw new Error("F2 må ha recessive individer av begge kjønn");
  const f3 = kryss(f2Hunn, f2Hann, rng);
  expect(f3.length).toBeGreaterThanOrEqual(135);
  expect(f3.length).toBeLessThanOrEqual(165);
  for (const ind of f3) expect(fenotype(ind)).toEqual(recessiv);
  expect(grupper(f3)).toHaveLength(1);
});
