import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import nb from "../../src/i18n/nb.json" with { type: "json" };
import nn from "../../src/i18n/nn.json" with { type: "json" };

for (const lang of ["nb", "nn"] as const) {
  for (const kilde of ["foreldre", "avkom"] as const) {
    test(`angre valg med tastatur fra ${kilde} (${lang})`, async ({ page }) => {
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
      await kryss.click();
      const avkom = page.getByRole("region", {
        name: t["resultater.avkom"].replace("{nr}", "1"),
        exact: true,
      });
      await expect(avkom).toBeVisible();
      const historikk = await avkom.innerText();
      const seksjon =
        kilde === "avkom"
          ? avkom
          : page.getByRole("region", {
              name: t["resultater.foreldreBrukt"].replace("{nr}", "1"),
              exact: true,
            });
      const hunn = seksjon
        .getByRole("button", { name: new RegExp(`^${t["resultater.velgHunn"]}:`) })
        .first();
      const hann = seksjon
        .getByRole("button", { name: new RegExp(`^${t["resultater.velgHann"]}:`) })
        .first();
      const angreHunn = page.getByRole("button", { name: t["resultater.angreHunn"], exact: true });
      const angreHann = page.getByRole("button", { name: t["resultater.angreHann"], exact: true });
      await hunn.click();
      await expect(angreHunn).toBeVisible();
      await expect(angreHann).toHaveCount(0);
      await hann.click();
      await expect(kryss).toBeVisible();
      await expect(angreHunn).toBeVisible();
      await expect(angreHann).toBeVisible();
      await angreHann.focus();
      await page.keyboard.press("Enter");
      await expect(angreHann).toHaveCount(0);
      await expect(angreHunn).toBeVisible();
      await expect(kryss).toHaveCount(0);
      const melding = t["melding.ok"].replace(
        "{tekst}",
        t["melding.angretNeste"].replace("{kjonn}", t["kjonn.Hann"]),
      );
      await expect(page.locator(":focus")).toHaveText(melding);
      await expect(hann).toBeEnabled();
      await hann.click();
      await expect(kryss).toBeVisible();
      await angreHunn.focus();
      await page.keyboard.press("Enter");
      await expect(angreHunn).toHaveCount(0);
      await expect(angreHann).toBeVisible();
      await expect(hunn).toBeEnabled();
      await angreHann.focus();
      await page.keyboard.press("Enter");
      await expect(angreHann).toHaveCount(0);
      await expect(avkom).toHaveText(historikk, { useInnerText: true });
      await expect(
        page.getByText(t["resultater.valgtTilNeste"].replace("{antall}", "0"), { exact: true }),
      ).toBeVisible();
      const resultat = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(resultat.violations).toEqual([]);
    });
  }
}
