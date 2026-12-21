// Statisk leveranse til NDLA: ren html, js og css i dist/statisk, uten server.
// Relative stier («./») gjør at mappen kan legges hvor som helst, også under
// /simulering/bananfluer/. Lovable-forhåndsvisningen bruker fortsatt vite.config.ts.
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

import { utenLokalSatoshi } from "./vite.felles";

const sti = (relativ: string) => fileURLToPath(new URL(relativ, import.meta.url));

export default defineConfig({
  root: sti("./statisk"),
  base: "./",
  publicDir: sti("./public"),
  plugins: [utenLokalSatoshi, react(), tailwindcss()],
  resolve: { alias: { "@": sti("./src") } },
  build: { outDir: sti("./dist/statisk"), emptyOutDir: true },
  preview: { port: 4173, strictPort: true },
});
