import { describe, expect, it } from "vitest";
import { kanÅpneSide } from "./navigasjon";

describe("menytrinn", () => {
  it("åpner bare Velg foreldre ved oppstart og etter tilbakestilling", () => {
    expect(kanÅpneSide("velg", 0, 0)).toBe(true);
    for (const side of ["krysning", "resultater", "oppsummering"] as const) {
      expect(kanÅpneSide(side, 0, 0)).toBe(false);
    }
  });

  it("åpner Krysning når begge foreldrene er valgt", () => {
    expect(kanÅpneSide("krysning", 1, 0)).toBe(false);
    expect(kanÅpneSide("krysning", 2, 0)).toBe(true);
    expect(kanÅpneSide("krysning", 2, 1)).toBe(true);
    expect(kanÅpneSide("krysning", 0, 1)).toBe(false);
    expect(kanÅpneSide("krysning", 1, 1)).toBe(false);
  });

  it("åpner Resultater og Oppsummering først etter en krysning", () => {
    for (const side of ["resultater", "oppsummering"] as const) {
      expect(kanÅpneSide(side, 2, 0)).toBe(false);
      expect(kanÅpneSide(side, 2, 1)).toBe(true);
    }
  });
});
