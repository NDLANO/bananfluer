import { describe, expect, it } from "vitest";
import { erKryssLåst, kanÅpneSide } from "./navigasjon";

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

describe("låsing av ferdige krysninger", () => {
  it("holder den nyeste krysningen åpen og låser tidligere krysninger", () => {
    expect(erKryssLåst(0, 1)).toBe(false);
    expect(erKryssLåst(0, 2)).toBe(true);
    expect(erKryssLåst(1, 2)).toBe(false);
    expect(erKryssLåst(0, 3)).toBe(true);
    expect(erKryssLåst(1, 3)).toBe(true);
    expect(erKryssLåst(2, 3)).toBe(false);
  });
});
