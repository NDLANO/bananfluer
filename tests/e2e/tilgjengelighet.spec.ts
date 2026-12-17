import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import nb from "../../src/i18n/nb.json" with { type: "json" };
import nn from "../../src/i18n/nn.json" with { type: "json" };

const eksterneKall: string[] = [];

test.beforeEach(async ({ page }) => {
  page.on("request", (r) => {
    const u = new URL(r.url());
    // Satoshi hentes fra Fontshare slik ndla.no gjør (godkjent avvik, se PROSJEKT.md).
    const tillatt = ["localhost", "127.0.0.1", "api.fontshare.com", "cdn.fontshare.com"];
    if (!tillatt.includes(u.hostname) && u.protocol.startsWith("http")) eksterneKall.push(r.url());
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

    const t = lang === "nb" ? nb : nn;
    {
      await trykk(page, t["velg.leggTil"]);
      await expect(
        page.getByRole("heading", {
          name: new RegExp(`^${t["forelder.nr"].replace("{nr}", "1")}`),
        }),
      ).toBeVisible();
      // Bytt kjønn til hann med piltast i radiogruppen
      await page.getByRole("radio", { name: t["kjonn.Hann"], exact: true }).focus();
      await page.keyboard.press("Space");
      await expect(page.getByRole("radio", { name: t["kjonn.Hann"], exact: true })).toBeChecked();
      await trykk(page, t["velg.leggTil"]);
      await expect(
        page.getByRole("heading", {
          name: new RegExp(`^${t["forelder.nr"].replace("{nr}", "2")}`),
        }),
      ).toBeVisible();
      await axe(page);

      await trykk(page, t["nav.krysning"]);
      await expect(
        page.getByRole("heading", { name: t["resultater.tittel"], exact: true }),
      ).toBeVisible();
      await axe(page);

      await expect(
        page.getByRole("heading", { name: t["resultater.avkom"].split("{nr}")[0] }),
      ).toBeVisible();
      await axe(page);

      await trykk(page, t["nav.oppsummering"]);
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
