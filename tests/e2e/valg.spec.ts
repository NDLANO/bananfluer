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
        .getByText(
          t["melding.ok"].replace("{tekst}", "") +
            t["resultater.valgtTilNeste"].replace("{antall}", "2"),
          { exact: true },
        )
        .locator("..");
      await expect(valgstatus).toHaveCount(0);
      await expect(kryss).toBeFocused();
      await kryss.click();
      await expect(
        page.getByRole("heading", { name: t["resultater.avkom"], exact: true }),
      ).toBeVisible();
      const seksjon = page.getByRole("region", {
        name: kilde === "foreldre" ? t["resultater.foreldreBrukt"] : t["resultater.avkom"],
        exact: true,
      });
      const hunn = seksjon
        .getByRole("button", { name: new RegExp(`^${t["resultater.velgHunn"]}:`) })
        .first();
      const hann = seksjon
        .getByRole("button", { name: new RegExp(`^${t["resultater.velgHann"]}:`) })
        .first();
      await expect(hunn).toHaveText(t["resultater.velgHunn"]);
      await expect(hann).toHaveText(t["resultater.velgHann"]);
      await expect(hunn).toHaveAttribute("aria-pressed", "false");
      await hunn.focus();
      await page.keyboard.press("Enter");
      await expect(hunn).toHaveAttribute("aria-pressed", "true");
      await expect(hunn).toBeDisabled();
      await expect(hann).toHaveAttribute("aria-pressed", "false");
      await expect(hann).toBeEnabled();
      const andreHunner = page.getByRole("button", {
        pressed: false,
        name: new RegExp(`^${t["resultater.velgHunn"]}:`),
      });
      for (const knapp of await andreHunner.all()) await expect(knapp).toBeDisabled();
      const valgt = lang === "nb" ? "valgt til neste kryss" : "valt til neste krysning";
      await expect(page.locator(":focus")).toHaveText(
        `${t["melding.ok"].replace("{tekst}", "")}${t["kjonn.Hunn"]} ${valgt}`,
      );
      await page
        .getByRole("navigation")
        .getByRole("button", { name: t["nav.oppsummering"], exact: true })
        .click();
      await page
        .getByRole("navigation")
        .getByRole("button", { name: t["nav.resultater"], exact: true })
        .click();
      await expect(hunn).toHaveAttribute("aria-pressed", "true");
      await expect(hunn).toBeDisabled();
      await hann.focus();
      await page.keyboard.press("Enter");
      await expect(hann).toHaveAttribute("aria-pressed", "true");
      await expect(valgstatus).toBeFocused();
      await page.keyboard.press("Tab");
      await expect(kryss).toBeFocused();
      await expect(hann).toBeDisabled();
      await expect(page.getByText(`${t["kjonn.Hann"]} ${valgt}`, { exact: true })).toHaveCount(1);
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
      await expect(page.getByText(`${t["kjonn.Hunn"]} ${valgt}`, { exact: true })).toHaveCount(0);
      await expect(page.getByText(`${t["kjonn.Hann"]} ${valgt}`, { exact: true })).toHaveCount(0);
      await expect(page.getByRole("main").getByRole("button", { pressed: true })).toHaveCount(1);
    });
  }
}
