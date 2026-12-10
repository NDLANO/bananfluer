import { expect, test } from "@playwright/test";
import nb from "../../src/i18n/nb.json" with { type: "json" };
import nn from "../../src/i18n/nn.json" with { type: "json" };

for (const lang of ["nb", "nn"] as const) {
  test(`lokal krysningsknapp og låste resultatsider (${lang})`, async ({ page }) => {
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
    const velg = nav.getByRole("button", { name: t["nav.velg"], exact: true });
    const resultat = nav.getByRole("button", { name: t["nav.resultater"], exact: true });
    const oppsummering = nav.getByRole("button", { name: t["nav.oppsummering"], exact: true });
    const leggTil = page.getByRole("button", { name: t["velg.leggTil"], exact: true });
    const krysning = page.getByRole("button", { name: t["nav.krysning"], exact: true });
    await expect(velg).toBeEnabled();
    await expect(resultat).toBeDisabled();
    await expect(oppsummering).toBeDisabled();
    await expect(nav.getByRole("button")).toHaveCount(3);
    await expect(krysning).toHaveCount(0);
    // Hydration has no visible indicator in this app.
    await page.waitForFunction(() =>
      Array.from(document.querySelectorAll("button")).some((button) =>
        Object.keys(button).some((key) => key.startsWith("__reactProps$")),
      ),
    );
    await leggTil.click();
    await expect(krysning).toHaveCount(0);
    await expect(leggTil).toBeVisible();
    await page.getByRole("radio", { name: t["kjonn.Hann"], exact: true }).check();
    await leggTil.click();
    await expect(leggTil).toHaveCount(0);
    await expect(krysning).toBeVisible();
    await expect(resultat).toBeDisabled();
    await expect(oppsummering).toBeDisabled();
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
      page.getByRole("heading", { name: t["resultater.avkom"], exact: true }),
    ).toBeVisible();
    // Reusing the two displayed parents is a deterministic second-generation path.
    const foreldre = page.getByRole("main").getByRole("button", {
      name: new RegExp(`^${t["resultater.velgNeste"]}:`),
    });
    await expect(foreldre).toHaveCount(2);
    for (const forelder of await foreldre.all()) await forelder.click();
    await expect(krysning).toBeVisible();
    await krysning.focus();
    await page.keyboard.press("Enter");
    await expect(resultat).toHaveAttribute("aria-current", "page");
    await expect(illustrasjon).toHaveCount(0);
    await expect(tittel).toHaveCount(0);
    await expect(ingress).toHaveCount(0);
    await expect(
      page.getByRole("heading", { name: t["resultater.avkom"], exact: true }),
    ).toBeVisible();
    const kryssvelger = page.getByRole("group", { name: t["resultater.velgKryss"], exact: true });
    await expect(kryssvelger.getByRole("button")).toHaveCount(2);
    await expect(
      kryssvelger.getByRole("button", {
        name: t["resultater.kryss"].replace("{nr}", "2"),
        exact: true,
      }),
    ).toHaveAttribute("aria-pressed", "true");
    await oppsummering.click();
    await expect(page.getByRole("table")).toBeVisible();
    await expect(illustrasjon).toHaveCount(0);
    await expect(tittel).toHaveCount(0);
    await expect(ingress).toHaveCount(0);
    await velg.click();
    await expect(tittel).toBeVisible();
    await expect(ingress).toBeVisible();
    await page.getByRole("button", { name: t["velg.tilbakestill"], exact: true }).click();
    await expect(leggTil).toBeVisible();
    await expect(illustrasjon).toBeVisible();
    await expect(krysning).toHaveCount(0);
    await expect(resultat).toBeDisabled();
    await expect(oppsummering).toBeDisabled();
  });
}
