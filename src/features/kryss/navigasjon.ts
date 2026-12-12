export type Side = "velg" | "resultater" | "oppsummering";

/** Menytrinn åpnes når eleven har innhold å arbeide med. */
export function kanÅpneSide(side: Side, kryss: number): boolean {
  if (side === "velg") return true;
  return kryss > 0;
}
