// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import type { Plugin } from "vite";

// NDLA har ikke lisens til å distribuere Satoshi selv. Designsystemkopien (leverandørkode som
// ikke skal endres lokalt) har egne @font-face-regler med lokale filer. Vi fjerner dem ved bygging,
// slik at filene ikke følger med appen. Fonten hentes fra Fontshare i src/routes/__root.tsx.
const utenLokalSatoshi: Plugin = {
  name: "bananfluer:uten-lokal-satoshi",
  enforce: "pre",
  transform(code, id) {
    if (!/\.css(\?|$)/.test(id) || !code.includes("satoshi-")) return null;
    return code.replace(/@font-face\s*\{[^}]*satoshi-\d+\.woff2[^}]*\}/g, "");
  },
};

export default defineConfig({
  vite: { plugins: [utenLokalSatoshi] },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
