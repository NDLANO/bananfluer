import type { Plugin } from "vite";

// NDLA har ikke lisens til å distribuere Satoshi selv. Designsystemkopien (leverandørkode som
// ikke skal endres lokalt) har egne @font-face-regler med lokale filer. Vi fjerner dem ved bygging,
// slik at filene ikke følger med appen. Fonten hentes fra Fontshare.
export const utenLokalSatoshi: Plugin = {
  name: "bananfluer:uten-lokal-satoshi",
  enforce: "pre",
  transform(code, id) {
    if (!/\.css(\?|$)/.test(id) || !code.includes("satoshi-")) return null;
    return code.replace(/@font-face\s*\{[^}]*satoshi-\d+\.woff2[^}]*\}/g, "");
  },
};
