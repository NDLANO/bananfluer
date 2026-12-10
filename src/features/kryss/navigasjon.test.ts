import { describe, expect, it } from "vitest";
import { kanÅpneSide } from "./navigasjon";

describe("menytrinn", () => {
  it("åpner bare Velg foreldre ved oppstart og etter tilbakestilling", () => {
    expect(kanÅpneSide("velg", 0)).toBe(true);
    for (const side of ["resultater", "oppsummering"] as const) {
      expect(kanÅpneSide(side, 0)).toBe(false);
    }
  });

  it("åpner Resultater og Oppsummering først etter en krysning", () => {
    for (const side of ["resultater", "oppsummering"] as const) {
      expect(kanÅpneSide(side, 0)).toBe(false);
      expect(kanÅpneSide(side, 1)).toBe(true);
    }
  });
});
