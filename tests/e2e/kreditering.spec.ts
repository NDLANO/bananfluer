import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const lang of ["nb", "nn"]) {
  test(`copyright åpnes som dialog og lukkes med tastatur (${lang})`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    // Vent også på klientkoden: den første HTML-visningen har ennå ingen aktive klikkhendelser.
    await page.goto(`/?lang=${lang}`, { waitUntil: "domcontentloaded" });
    const button = page.getByRole("button", { name: "Opphav og lisens" });
    const dialog = page.getByRole("dialog", { name: "Opphav og lisens" });
    await expect(dialog).toHaveCount(0);
    await page.waitForFunction(() => {
      const button = document.querySelector("footer button");
      return button && Object.keys(button).some((key) => key.startsWith("__reactProps$"));
    });
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText("Johan Vikan / NDLA");
    await expect(dialog).not.toContainText("BioRender");
    await expect(dialog).toContainText("CC BY-SA 4.0");
    await expect(dialog).toBeInViewport();
    await expect(dialog.getByRole("button", { name: "Lukk", exact: true })).toBeFocused();
    await page.waitForFunction(() => document.getAnimations().length === 0);
    const axe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(axe.violations).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(
      false,
    );
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(button).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(dialog).toHaveCount(0);
    await expect(button).toBeFocused();
  });
}
