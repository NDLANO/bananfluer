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
    await expect(dialog).not.toContainText("CC BY–SA");
    const licenseLinks = dialog.getByRole("link", { name: "CC BY-SA", exact: true });
    await expect(licenseLinks).toHaveCount(1);
    for (const link of await licenseLinks.all()) {
      await expect(link).toHaveAttribute(
        "href",
        "https://creativecommons.org/licenses/by-sa/4.0/deed.no",
      );
    }
    await expect(dialog).toBeInViewport();
    expect(await dialog.evaluate((element) => element.matches(":modal"))).toBe(false);
    const panelBox = await dialog.boundingBox();
    const triggerBox = await button.boundingBox();
    expect(panelBox).not.toBeNull();
    expect(triggerBox).not.toBeNull();
    expect(panelBox!.y + panelBox!.height).toBeLessThanOrEqual(triggerBox!.y);
    expect(panelBox!.width).toBeLessThanOrEqual(320);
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
    await expect(dialog.getByRole("button", { name: "Lukk", exact: true })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(dialog).toHaveCount(0);
    await expect(button).toBeFocused();
  });

  test(`knapp for eget vindu i iframe og fullskjerm i eget vindu (${lang})`, async ({
    page,
    context,
    baseURL,
  }) => {
    const egetVindu = lang === "nb" ? "Åpne i eget vindu" : "Opne i eige vindauge";
    const fullskjerm = lang === "nb" ? "Åpne i fullskjerm" : "Opne i fullskjerm";

    // I eget vindu: knappen tilbyr fullskjerm og er tastaturbetjent.
    await page.goto(`/?lang=${lang}`, { waitUntil: "domcontentloaded" });
    const fsButton = page.getByRole("button", { name: fullskjerm });
    const lisensButton = page.getByRole("button", { name: "Opphav og lisens" });
    await expect(fsButton).toBeVisible();
    await expect(page.getByTestId("app-surface")).toHaveCSS("padding-left", "24px");
    const boks = await fsButton.boundingBox();
    const lisensBoks = await lisensButton.boundingBox();
    expect(boks?.width).toBeGreaterThanOrEqual(24);
    expect(boks?.height).toBeGreaterThanOrEqual(24);
    expect(lisensBoks?.x).toBeGreaterThan(boks?.x ?? 0);

    // I iframe: knappen tilbyr å åpne i eget vindu og åpner ny fane ved klikk.
    const src = new URL(`/?lang=${lang}`, baseURL).toString();
    const embedPage = await context.newPage();
    await embedPage.setContent(
      `<iframe title="Bananfluer" src="${src}" style="width:744px;height:600px;border:0"></iframe>`,
    );
    const frame = embedPage.frameLocator('iframe[title="Bananfluer"]');
    const embedButton = frame.getByRole("button", { name: egetVindu });
    await expect(embedButton).toBeVisible();
    await expect(frame.getByTestId("app-surface")).toHaveCSS("padding-left", "0px");
    const [popup] = await Promise.all([context.waitForEvent("page"), embedButton.click()]);
    await expect(popup).toHaveURL(new RegExp(`[?&]lang=${lang}(?:&|$)`));
    await expect(popup.getByRole("button", { name: fullskjerm })).toBeVisible();
    await expect(popup.getByTestId("app-surface")).toHaveCSS("padding-left", "24px");
    await popup.getByRole("button", { name: fullskjerm, exact: true }).click();
    const avslutt = "Gå ut av fullskjerm";
    await expect(popup.getByRole("button", { name: avslutt, exact: true })).toBeVisible();
    await expect(popup.getByTestId("app-surface")).toHaveCSS("padding-left", "24px");
    await popup.getByRole("button", { name: avslutt, exact: true }).click();
    await expect(popup.getByRole("button", { name: fullskjerm, exact: true })).toBeVisible();
    await popup.close();
    await embedPage.close();
  });
}
