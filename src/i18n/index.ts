import nb from "./nb.json";
import nn from "./nn.json";

export type Lang = "nb" | "nn";
export type Key = keyof typeof nb;
const ordbok: Record<Lang, Record<Key, string>> = { nb, nn };

/** ?lang=nb|nn, bokmål når parameteren mangler eller er ugyldig. */
export function parseLang(v: unknown): Lang {
  return v === "nn" ? "nn" : "nb";
}

export function oversett(lang: Lang, key: Key, params?: Record<string, string | number>): string {
  let s = ordbok[lang][key];
  if (params) for (const [k, v] of Object.entries(params)) s = s.replaceAll(`{${k}}`, String(v));
  return s;
}
