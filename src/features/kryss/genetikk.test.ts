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
