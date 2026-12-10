import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const eksterneKall: string[] = [];

test.beforeEach(async ({ page }) => {
  page.on("request", (r) => {
    const u = new URL(r.url());
    if (!["localhost", "127.0.0.1"].includes(u.hostname) && u.protocol.startsWith("http"))
      eksterneKall.push(r.url());
  });
});

async function axe(page: Page) {
  // Vent til fargeoverganger på knapper er ferdige, ellers måler axe kontrast midt i overgangen.
  await page.waitForFunction(() => document.getAnimations().length === 0);
  const res = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(res.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual(
    [],
  );
}

async function trykk(page: Page, navn: string, exact = true) {
  const knapp = page.getByRole("button", { name: navn, exact });
  for (let i = 0; i < 80; i++) {
    if (
      await knapp
        .first()
        .evaluate((el) => el === document.activeElement)
        .catch(() => false)
    )
      break;
    await page.keyboard.press("Tab");
  }
  await expect(knapp.first()).toBeFocused();
  await page.keyboard.press("Enter");
}

for (const lang of ["nb", "nn"]) {
  test(`hovedflyt med bare tastatur og axe (${lang})`, async ({ page }) => {
    await page.goto(`/?lang=${lang}`);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.locator("h1")).toBeVisible();
    await axe(page);

    if (lang === "nb") {
      await trykk(page, "Legg til forelder");
      await expect(page.getByText("Forelder 1")).toBeVisible();
      // Bytt kjønn til hann med piltast i radiogruppen
      await page.getByRole("radio", { name: /Hann/ }).focus();
      await page.keyboard.press("Space");
      await expect(page.getByRole("radio", { name: /Hann/ })).toBeChecked();
      await trykk(page, "Legg til forelder");
      await expect(page.getByText("Forelder 2")).toBeVisible();
      await axe(page);

      await trykk(page, "Krysning");
      await trykk(page, "Utfør krysning");
      await expect(page.getByText(/Krysning 1/).first()).toBeVisible();
      await axe(page);

      await trykk(page, "Resultater");
      await expect(page.getByRole("heading", { name: "Avkom" })).toBeVisible();
      await axe(page);

      await trykk(page, "Oppsummering");
      await expect(page.getByRole("table")).toBeVisible();
      await axe(page);
    }
  });
}

test("ingen kall til andre opphav", async () => {
  expect(eksterneKall).toEqual([]);
});

test("ingen vannrett rulling i 320 px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  const bred = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(bred).toBe(false);
});
