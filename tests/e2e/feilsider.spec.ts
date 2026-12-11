import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import nb from "../../src/i18n/nb.json" with { type: "json" };
import nn from "../../src/i18n/nn.json" with { type: "json" };

for (const lang of ["nb", "nn"] as const) {
  test(`ukjent side og retur beholder målform (${lang})`, async ({ page }) => {
    const t = lang === "nb" ? nb : nn;
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(`/finnes-ikke?lang=${lang}`);
    await expect(
      page.getByRole("heading", { name: t["feil.ikkeFunnet"], exact: true }),
    ).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    expect(
      (
        await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
          .analyze()
      ).violations,
    ).toEqual([]);
    const hjem = page.getByRole("link", { name: t["feil.start"], exact: true });
    await hjem.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("heading", { name: t["app.tittel"], exact: true })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
  });
}
