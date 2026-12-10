import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests/e2e",
  workers: 1,
  use: {
    baseURL: "http://localhost:8080",
    launchOptions: { executablePath: process.env["CHROMIUM_PATH"] || undefined },
  },
  webServer: { command: "npm run dev", url: "http://localhost:8080", reuseExistingServer: true },
});
