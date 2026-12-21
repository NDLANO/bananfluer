import { defineConfig } from "@playwright/test";

// STATISK=1 kjører de samme testene mot den statiske leveransen (dist/statisk).
// Feilsidetestene gjelder rutene i Lovable-versjonen: en statisk filserver gir sin egen 404.
const statisk = process.env["STATISK"] === "1";
const adresse = statisk ? "http://localhost:4173" : "http://localhost:8080";

export default defineConfig({
  testDir: "tests/e2e",
  workers: 1,
  ...(statisk ? { testIgnore: "**/feilsider.spec.ts" } : {}),
  use: {
    baseURL: adresse,
    launchOptions: { executablePath: process.env["CHROMIUM_PATH"] || undefined },
  },
  webServer: {
    command: statisk ? "npm run build:statisk && npm run preview:statisk" : "npm run dev",
    url: adresse,
    reuseExistingServer: true,
  },
});
