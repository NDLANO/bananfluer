import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import nb from "../../src/i18n/nb.json" with { type: "json" };
import nn from "../../src/i18n/nn.json" with { type: "json" };

for (const lang of ["nb", "nn"] as const) {
  test(`lokal krysning og bekreftet omstart (${lang})`, async ({ page }) => {
    const t = lang === "nb" ? nb : nn;
    await page.goto(`/?lang=${lang}`);
    const tittel = page.getByRole("heading", { name: t["app.tittel"], exact: true });
    const ingress = page.getByText(t["app.ingress"], { exact: true });
    await expect(tittel).toBeVisible();
    await expect(ingress).toBeVisible();
    const illustrasjon = page.getByTestId("start-illustration");
    await expect(illustrasjon).toBeVisible();
    // Loading state has no accessible locator for this decorative image.
    await page.waitForFunction(() => {
      const bilde = document.querySelector<HTMLImageElement>('[data-testid="start-illustration"]');
      return bilde?.complete && bilde.naturalWidth > 0;
    });
    const nav = page.getByRole("navigation", { name: t["nav.label"], exact: true });
    const start = page.getByRole("button", { name: "Start på nytt", exact: true });
    const resultat = nav.getByRole("button", { name: t["nav.resultater"], exact: true });
    const oppsummering = nav.getByRole("button", { name: t["nav.oppsummering"], exact: true });
    const leggTil = page.getByRole("button", { name: t["velg.leggTil"], exact: true });
    const krysning = page.getByRole("button", { name: t["nav.krysning"], exact: true });
    await expect(nav).toHaveCount(0);
    await expect(krysning).toHaveCount(0);
    // Hydration has no visible indicator in this app.
    await page.waitForFunction(() =>
      Array.from(document.querySelectorAll("button")).some((button) =>
        Object.keys(button).some((key) => key.startsWith("__reactProps$")),
      ),
    );
    await page
      .getByRole("combobox", { name: t["felt.oyefarge"], exact: true })
      .selectOption("Hvit");
    await leggTil.click();
    await expect(krysning).toHaveCount(0);
    await expect(leggTil).toBeVisible();
    await page.getByRole("radio", { name: t["kjonn.Hann"], exact: true }).check();
    await leggTil.click();
    await expect(leggTil).toHaveCount(0);
    await expect(krysning).toBeVisible();
    await expect(nav).toHaveCount(0);
    await krysning.focus();
    await page.keyboard.press("Enter");
    await expect(
      page.getByRole("group", { name: t["resultater.velgKryss"], exact: true }).getByRole("button"),
    ).toHaveCount(1);
    await expect(resultat).toBeEnabled();
    await expect(oppsummering).toBeEnabled();
    await expect(resultat).toHaveAttribute("aria-current", "page");
    await expect(illustrasjon).toHaveCount(0);
    await expect(tittel).toHaveCount(0);
    await expect(ingress).toHaveCount(0);
    await expect(
      page.getByRole("heading", { name: t["resultater.tittel"], exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: t["resultater.avkom"].split("{nr}")[0] }),
    ).toBeVisible();
    // Reusing the two displayed parents is a deterministic second-generation path.
    const foreldre = page
      .getByRole("region", { name: t["resultater.foreldreBrukt"].split("{nr}")[0] })
      .getByRole("button");
    await expect(foreldre).toHaveCount(2);
    await foreldre.first().click();
    await expect(foreldre).toHaveCount(1);
    await foreldre.first().click();
    await expect(foreldre).toHaveCount(0);
    await expect(krysning).toBeVisible();
    await krysning.focus();
    await page.keyboard.press("Enter");
    await expect(resultat).toHaveAttribute("aria-current", "page");
    await expect(illustrasjon).toHaveCount(0);
    await expect(tittel).toHaveCount(0);
    await expect(ingress).toHaveCount(0);
    await expect(
      page.getByRole("heading", { name: t["resultater.avkom"].split("{nr}")[0] }),
    ).toBeVisible();
    const kryssvelger = page.getByRole("group", { name: t["resultater.velgKryss"], exact: true });
    await expect(kryssvelger.getByRole("button")).toHaveCount(2);
    await expect(
      kryssvelger.getByRole("button", {
        name: new RegExp(
          `^${t["resultater.status"].replace("{nr}", "2").replace("{antall}", "\\d+")}$`,
        ),
      }),
    ).toHaveAttribute("aria-pressed", "true");
    await oppsummering.click();
    await expect(kryssvelger).toHaveCount(0);
    await expect(page.getByRole("table")).toHaveCount(2);
    await expect(illustrasjon).toHaveCount(0);
    await expect(tittel).toHaveCount(0);
    await expect(ingress).toHaveCount(0);
    const advarsel =
      lang === "nb" ? "Vil du virkelig starte på nytt?" : "Vil du verkeleg starte på nytt?";
    const avbryt = page.getByRole("button", { name: "Avbryt", exact: true });
    const bekreft = page.getByRole("button", { name: "Ja, start på nytt", exact: true });
    await start.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("alertdialog", { name: advarsel });
    await expect(dialog).toBeVisible();
    await expect(avbryt).toBeFocused();
    await page.waitForFunction(() => document.getAnimations().length === 0);
    const tilgjengelighet = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(tilgjengelighet.violations).toEqual([]);
    await page.keyboard.press("Enter");
    await expect(start).toBeFocused();
    await expect(page.getByRole("table")).toHaveCount(2);
    await resultat.click();
    await expect(kryssvelger.getByRole("button")).toHaveCount(2);
    await foreldre.first().click();
    await expect(foreldre).toHaveCount(1);
    await start.click();
    await avbryt.click();
    await expect(foreldre).toHaveCount(1);
    await expect(kryssvelger.getByRole("button")).toHaveCount(2);
    await start.click();
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(start).toBeFocused();
    await start.click();
    await bekreft.focus();
    await page.keyboard.press("Enter");
    await expect(tittel).toBeVisible();
    const tilbakestilt = page.getByText("Alt er tilbakestilt.");
    await expect(tilbakestilt).toBeVisible();
    await expect(page.locator(":focus")).toContainText("Alt er tilbakestilt.");
    const over = await page.evaluate(() => {
      const fokus = document.activeElement!;
      const h2 = document.getElementById("h-velg")!;
      return !!(fokus.compareDocumentPosition(h2) & Node.DOCUMENT_POSITION_FOLLOWING);
    });
    expect(over).toBe(true);
    await expect(ingress).toBeVisible();
    await expect(leggTil).toBeVisible();
    await expect(illustrasjon).toBeVisible();
    await expect(krysning).toHaveCount(0);
    await expect(nav).toHaveCount(0);
    await expect(kryssvelger).toHaveCount(0);
    await expect(page.getByRole("radio", { name: t["kjonn.Hunn"], exact: true })).toBeChecked();
    await expect(page.getByRole("combobox", { name: t["felt.oyefarge"], exact: true })).toHaveValue(
      "Rød",
    );
    await leggTil.click();
    await page.getByRole("radio", { name: t["kjonn.Hann"], exact: true }).check();
    await leggTil.click();
    await krysning.click();
    await expect(kryssvelger.getByRole("button")).toHaveCount(1);
    await expect(kryssvelger.getByRole("button").first()).toHaveText(
      t["resultater.kryss"].replace("{nr}", "1"),
    );
  });
}

test("Tilbakestill på startsiden gir fokus på bekreftelsen over Velg foreldre", async ({
  page,
}) => {
  await page.goto(`/?lang=nb`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: nb["velg.leggTil"], exact: true }).click();
  await page.getByRole("button", { name: nb["velg.tilbakestill"], exact: true }).click();
  await expect(page.locator(":focus")).toContainText("Alt er tilbakestilt.");
  const over = await page.evaluate(
    () =>
      !!(
        document.activeElement!.compareDocumentPosition(document.getElementById("h-velg")!) &
        Node.DOCUMENT_POSITION_FOLLOWING
      ),
  );
  expect(over).toBe(true);
});

test("menyvalg flytter fokus til overskriften på den nye siden", async ({ page }) => {
  await page.goto(`/?lang=nb`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: nb["velg.leggTil"], exact: true }).click();
  await page.getByRole("radio", { name: "Hann", exact: true }).check();
  await page.getByRole("button", { name: nb["velg.leggTil"], exact: true }).click();
  await page.getByRole("button", { name: nb["nav.krysning"], exact: true }).click();
  const nav = page.getByRole("navigation", { name: nb["nav.label"], exact: true });
  await nav.getByRole("button", { name: nb["nav.oppsummering"], exact: true }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: nb["oppsummering.tittel"], exact: true }),
  ).toBeFocused();
  await nav.getByRole("button", { name: nb["nav.resultater"], exact: true }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: nb["resultater.tittel"], exact: true }),
  ).toBeFocused();
});
