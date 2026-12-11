import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const lang of ["nb", "nn"]) {
  test(`copyright kan åpnes og lukkes med tastatur (${lang})`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    // Vent også på klientkoden: den første HTML-visningen har ennå ingen aktive klikkhendelser.
    await page.goto(`/?lang=${lang}`, { waitUntil: "networkidle" });
    const button = page.getByRole("button", { name: "Opphav og lisens" });
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(page.getByText(/Johan Vikan/)).toHaveCount(0);
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(button).toHaveAttribute("aria-expanded", "true");
    const panelId = await button.getAttribute("aria-controls");
    const panel = page.locator(`[id="${panelId}"]`);
    await expect(panel).toContainText("Johan Vikan / NDLA");
    await expect(panel).toContainText("BioRender");
    await expect(panel).toContainText("CC BY-SA 4.0");
    await expect(panel).toBeInViewport();
    await page.waitForFunction(() => document.getAnimations().length === 0);
    const axe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(axe.violations).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(
      false,
    );
    await page.keyboard.press("Escape");
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(button).toBeFocused();
    await expect(panel).toHaveCount(0);
    await page.keyboard.press("Enter");
    await page.keyboard.press("Enter");
    await expect(button).toHaveAttribute("aria-expanded", "false");
  });
}
