import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import nb from "../../src/i18n/nb.json" with { type: "json" };
import nn from "../../src/i18n/nn.json" with { type: "json" };

for (const lang of ["nb", "nn"] as const) {
  for (const kilde of ["foreldre", "avkom"] as const) {
    test(`synlige valg til neste kryss fra ${kilde} (${lang})`, async ({ page }) => {
      const t = lang === "nb" ? nb : nn;
      await page.goto(`/?lang=${lang}`);
      await page.waitForFunction(() =>
        Array.from(document.querySelectorAll("button")).some((button) =>
          Object.keys(button).some((key) => key.startsWith("__reactProps$")),
        ),
      );
      const add = page.getByRole("button", { name: t["velg.leggTil"], exact: true });
      await add.click();
      await page.getByRole("radio", { name: t["kjonn.Hann"], exact: true }).check();
      await add.click();
      const kryss = page.getByRole("button", { name: t["nav.krysning"], exact: true });
      const valgstatus = page
        .getByText(t["resultater.valgtTilNeste"].replace("{antall}", "2"))
        .locator("..");
      await expect(valgstatus).toHaveCount(0);
      await expect(kryss).toBeFocused();
      await kryss.click();
      await expect(
        page.getByRole("heading", { name: t["resultater.avkom"].split("{nr}")[0] }),
      ).toBeVisible();
      const seksjon = page.getByRole("region", {
        name:
          kilde === "foreldre"
            ? t["resultater.foreldreBrukt"].split("{nr}")[0]
            : t["resultater.avkom"].split("{nr}")[0],
      });
      const hunn = seksjon
        .getByRole("button", { name: new RegExp(`^${t["resultater.velgHunn"]}:`) })
        .first();
      const hann = seksjon
        .getByRole("button", { name: new RegExp(`^${t["resultater.velgHann"]}:`) })
        .first();
      // Valgte foreldre mister knappen sin; det grønne merket viser valget.
      const erValgt = async (knapp: typeof hunn) => {
        if (kilde === "foreldre") {
          await expect(knapp).toHaveCount(0);
        } else {
          await expect(knapp).toHaveAttribute("aria-pressed", "true");
          await expect(knapp).toBeDisabled();
        }
      };
      await expect(hunn).toHaveText(t["resultater.velgHunn"]);
      await expect(hann).toHaveText(t["resultater.velgHann"]);
      await expect(hunn).toHaveAttribute("aria-pressed", "false");
      await hunn.focus();
      await page.keyboard.press("Enter");
      await erValgt(hunn);
      await expect(hann).toHaveAttribute("aria-pressed", "false");
      await expect(hann).toBeEnabled();
      const andreHunner = page.getByRole("button", {
        pressed: false,
        name: new RegExp(`^${t["resultater.velgHunn"]}:`),
      });
      for (const knapp of await andreHunner.all()) await expect(knapp).toBeDisabled();
      const valgtHunn = t["resultater.valgtIndivid"].replace("{kjonn}", t["kjonn.Hunn"]);
      const valgtHann = t["resultater.valgtIndivid"].replace("{kjonn}", t["kjonn.Hann"]);
      await expect(page.locator(":focus")).toHaveText(
        t["melding.ok"].replace("{tekst}", valgtHunn),
      );
      await page
        .getByRole("navigation")
        .getByRole("button", { name: t["nav.oppsummering"], exact: true })
        .click();
      await page
        .getByRole("navigation")
        .getByRole("button", { name: t["nav.resultater"], exact: true })
        .click();
      await erValgt(hunn);
      await hann.focus();
      await page.keyboard.press("Enter");
      await erValgt(hann);
      await expect(valgstatus).toBeFocused();
      await page.keyboard.press("Tab");
      await expect(kryss).toBeFocused();
      await expect(page.getByText(valgtHann, { exact: true })).toHaveCount(1);
      const andreValg = page.getByRole("button", {
        pressed: false,
        name: new RegExp(`^(${t["resultater.velgHunn"]}:|${t["resultater.velgHann"]}:)`),
      });
      for (const knapp of await andreValg.all()) await expect(knapp).toBeDisabled();
      await page.waitForFunction(() => document.getAnimations().length === 0);
      const resultat = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(resultat.violations).toEqual([]);
      await kryss.click();
      await expect(page.getByText(valgtHunn, { exact: true })).toHaveCount(0);
      await expect(page.getByText(valgtHann, { exact: true })).toHaveCount(0);
      await expect(page.getByRole("main").getByRole("button", { pressed: true })).toHaveCount(1);
    });
  }
}
