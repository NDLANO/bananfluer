// Genetisk modell overført uendret fra johanrei78/bananflueweb (app.js).
export type Kjonn = "Hunn" | "Hann";
export type Antenner = "Normal" | "Aristapedia";
export type Oye = "Rød" | "Hvit";
export type Kropp = "Grå" | "Sort";
export type Vinge = "Normal" | "Redusert";

export interface Fenotype {
  ant: Antenner;
  oye: Oye;
  kropp: Kropp;
  vinge: Vinge;
}

export interface Individ {
  antenner: [string, string];
  /** Koblede gener kropp-vinge, f.eks. "G-V". */
  haplotyper: [string, string];
  /** Én allel for hann, to for hunn. */
  oyefargeX: string[];
  kjonn: Kjonn;
}

export type Rng = () => number;

/** Rekombinasjonsfrekvens mellom kroppsfarge og vinger. */
export const REKOMBINASJON = 0.2;

const tilfeldigFra = <T>(liste: readonly T[], rng: Rng): T =>
  liste[Math.floor(rng() * liste.length)] as T;

export function lagPForelder(f: Fenotype, kjonn: Kjonn): Individ {
  // AA er letal, så Aristapedia i P-generasjonen er Aa.
  const antenner: [string, string] = f.ant === "Aristapedia" ? ["A", "a"] : ["a", "a"];
  const h = `${f.kropp === "Grå" ? "G" : "g"}-${f.vinge === "Normal" ? "V" : "v"}`;
  const w = f.oye === "Rød" ? "W" : "w";
  return { antenner, haplotyper: [h, h], oyefargeX: kjonn === "Hann" ? [w] : [w, w], kjonn };
}

interface Gamet {
  ant: string;
  haplotype: string;
  X?: string;
  Y?: true;
}

export function lagGamet(ind: Individ, rng: Rng = Math.random): Gamet {
  const ant = tilfeldigFra(ind.antenner, rng);
  const [h1, h2] = ind.haplotyper;
  let haplotype: string;
  if (rng() < REKOMBINASJON) {
    const d1 = h1.split("-");
    const d2 = h2.split("-");
    haplotype = rng() < 0.5 ? `${d1[0]}-${d2[1]}` : `${d2[0]}-${d1[1]}`;
  } else {
    haplotype = tilfeldigFra([h1, h2], rng);
  }
  if (ind.kjonn === "Hann") {
    return rng() < 0.5
      ? { ant, haplotype, X: ind.oyefargeX[0] as string }
      : { ant, haplotype, Y: true };
  }
  return { ant, haplotype, X: tilfeldigFra(ind.oyefargeX, rng) };
}

/** Om lag 150 zygoter (±15). Letale AA fjernes. */
export function kryss(p1: Individ, p2: Individ, rng: Rng = Math.random, baseN = 150): Individ[] {
  const n = baseN + Math.floor(rng() * 31) - 15;
  const avkom: Individ[] = [];
  for (let i = 0; i < n; i++) {
    const g1 = lagGamet(p1, rng);
    const g2 = lagGamet(p2, rng);
    if (g1.ant === "A" && g2.ant === "A") continue;
    const erHann = Boolean(g1.Y || g2.Y);
    avkom.push({
      antenner: [g1.ant, g2.ant],
      haplotyper: [g1.haplotype, g2.haplotype],
      oyefargeX: erHann ? [(g2.Y ? g1.X : g2.X) as string] : [g1.X as string, g2.X as string],
      kjonn: erHann ? "Hann" : "Hunn",
    });
  }
  return avkom;
}

export function fenotype(g: Individ): Fenotype {
  const [h1, h2] = g.haplotyper;
  const hvit = g.oyefargeX.every((a) => a === "w");
  return {
    ant: g.antenner.includes("A") ? "Aristapedia" : "Normal",
    oye: hvit ? "Hvit" : "Rød",
    kropp: h1.includes("G") || h2.includes("G") ? "Grå" : "Sort",
    vinge: h1.includes("V") || h2.includes("V") ? "Normal" : "Redusert",
  };
}

export function bildekode(f: Fenotype): string {
  return [
    f.ant === "Aristapedia" ? "A" : "N",
    f.oye === "Hvit" ? "H" : "R",
    f.vinge === "Redusert" ? "R" : "N",
    f.kropp === "Sort" ? "S" : "G",
  ].join("_");
}

export interface Gruppe {
  fenotype: Fenotype;
  hanner: Individ[];
  hunner: Individ[];
}

/** Grupper avkom etter fenotype, vanligste først. */
export function grupper(avkom: Individ[]): Gruppe[] {
  const map = new Map<string, Gruppe>();
  for (const g of avkom) {
    const f = fenotype(g);
    const key = bildekode(f);
    let gr = map.get(key);
    if (!gr) {
      gr = { fenotype: f, hanner: [], hunner: [] };
      map.set(key, gr);
    }
    (g.kjonn === "Hann" ? gr.hanner : gr.hunner).push(g);
  }
  const total = (x: Gruppe) => x.hanner.length + x.hunner.length;
  return [...map.values()].sort((a, b) => total(b) - total(a));
}

export type ValgFeil = "fullt" | "sammeKjonn";

/** Regel: høyst to foreldre, og de må ha motsatt kjønn. */
export function kanLeggeTil(valgte: Individ[], kjonn: Kjonn): ValgFeil | null {
  if (valgte.length >= 2) return "fullt";
  if (valgte.length === 1 && valgte[0]!.kjonn === kjonn) return "sammeKjonn";
  return null;
}

export { tilfeldigFra };
