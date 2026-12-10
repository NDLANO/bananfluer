export type Side = "velg" | "krysning" | "resultater" | "oppsummering";

/** Menytrinn åpnes når eleven har innhold å arbeide med. */
export function kanÅpneSide(side: Side, nesteForeldre: number, kryss: number): boolean {
  if (side === "velg") return true;
  if (side === "krysning") return nesteForeldre === 2;
  return kryss > 0;
}
