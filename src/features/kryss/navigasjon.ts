export type Side = "velg" | "resultater" | "oppsummering";

/** Menytrinn åpnes når eleven har innhold å arbeide med. */
export function kanÅpneSide(side: Side, kryss: number): boolean {
  if (side === "velg") return true;
  return kryss > 0;
}

/** Tidligere krysninger er ferdige og låst; bare den nyeste kan velges videre fra. */
export function erKryssLåst(aktiv: number, antallKryss: number): boolean {
  return antallKryss > 0 && aktiv < antallKryss - 1;
}
