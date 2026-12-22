import { expect, test } from "@playwright/test";
import nb from "../../src/i18n/nb.json" with { type: "json" };
import nn from "../../src/i18n/nn.json" with { type: "json" };

for (const lang of ["nb", "nn"] as const) {
  const t = lang === "nb" ? nb : nn;
  test(`eget vindu bevarer alle felt og uferdig foreldrevalg (${lang})`, async ({
    context,
    baseURL,
  }) => {
    const vert = await context.newPage();
    const src = new URL(`/?lang=${lang}`, baseURL).href;
    await vert.setContent(`<iframe title="Bananfluer" src="${src}" allow="fullscreen"></iframe>`);
    const ramme = vert.frameLocator('iframe[title="Bananfluer"]');
    const åpne = ramme.getByRole("button", { name: t["visning.egetVindu"], exact: true });
    await expect(åpne).toBeVisible();
    for (const [felt, verdi] of [
      ["antenner", "Aristapedia"],
      ["oyefarge", "Hvit"],
      ["kropp", "Sort"],
      ["vinger", "Redusert"],
    ] as const) {
      await ramme
        .getByRole("combobox", { name: t[`felt.${felt}`], exact: true })
        .selectOption(verdi);
    }
    await ramme.getByRole("button", { name: t["velg.leggTil"], exact: true }).click();
    await ramme.getByRole("radio", { name: t["kjonn.Hann"], exact: true }).click();
    const før = await ramme
      .getByRole("region", { name: t["velg.tittel"], exact: true })
      .innerText();
    const nySide = context.waitForEvent("page");
    await åpne.focus();
    await vert.keyboard.press("Enter");
    const vindu = await nySide;
    await expect(vindu.getByRole("radio", { name: t["kjonn.Hann"], exact: true })).toBeChecked();
    await expect(vindu.getByRole("region", { name: t["velg.tittel"], exact: true })).toHaveText(
      før,
      { useInnerText: true },
    );
    expect(new URL(vindu.url()).hash).toBe("");
    expect(new URL(vindu.url()).searchParams.get("lang")).toBe(lang);
    await vindu.getByRole("button", { name: t["visning.fullskjerm"], exact: true }).click();
    await expect(
      vindu.getByRole("button", { name: t["visning.avsluttFullskjerm"], exact: true }),
    ).toBeVisible();
    await expect(vindu.getByRole("region", { name: t["velg.tittel"], exact: true })).toHaveText(
      før,
      { useInnerText: true },
    );
    await vindu.getByRole("button", { name: t["visning.avsluttFullskjerm"], exact: true }).click();
    await expect(vindu.getByRole("region", { name: t["velg.tittel"], exact: true })).toHaveText(
      før,
      { useInnerText: true },
    );
    await vindu.close();
    await vert.close();
  });

  test(`historikk, tidligere aktivt kryss, valgte avkom og totalvisning blir med (${lang})`, async ({
    context,
    baseURL,
  }) => {
    const vert = await context.newPage();
    const src = new URL(`/?lang=${lang}`, baseURL).href;
    await vert.setContent(`<iframe title="Bananfluer" src="${src}" allow="fullscreen"></iframe>`);
    const ramme = vert.frameLocator('iframe[title="Bananfluer"]');
    const åpne = ramme.getByRole("button", { name: t["visning.egetVindu"], exact: true });
    await expect(åpne).toBeVisible();
    await ramme.getByRole("button", { name: t["velg.leggTil"], exact: true }).click();
    await ramme.getByRole("radio", { name: t["kjonn.Hann"], exact: true }).click();
    await ramme.getByRole("button", { name: t["velg.leggTil"], exact: true }).click();
    await ramme.getByRole("button", { name: t["nav.krysning"], exact: true }).click();
    const foreldre = ramme.getByRole("region", {
      name: t["resultater.foreldreBrukt"].replace("{nr}", "1"),
      exact: true,
    });
    await foreldre
      .getByRole("button", { name: new RegExp(`^${t["resultater.velgHunn"]}:`) })
      .click();
    await foreldre
      .getByRole("button", { name: new RegExp(`^${t["resultater.velgHann"]}:`) })
      .click();
    await ramme.getByRole("button", { name: t["nav.krysning"], exact: true }).click();
    await ramme
      .getByRole("button", { name: new RegExp(`^${t["resultater.kryss"].replace("{nr}", "1")}:`) })
      .click();
    const avkomNavn = t["resultater.avkom"].replace("{nr}", "1");
    const avkom = ramme.getByRole("region", { name: avkomNavn, exact: true });
    await avkom
      .getByRole("button", { name: new RegExp(`^${t["resultater.velgHann"]}:`) })
      .first()
      .click();
    const før = await avkom.innerText();
    const nySide = context.waitForEvent("page");
    await åpne.click();
    const vindu = await nySide;
    await expect(
      vindu.getByRole("button", { name: t["resultater.angreHann"], exact: true }),
    ).toBeVisible();
    await expect(vindu.getByRole("region", { name: avkomNavn, exact: true })).toHaveText(før, {
      useInnerText: true,
    });
    await expect(
      vindu.getByRole("button", {
        name: new RegExp(`^${t["resultater.kryss"].replace("{nr}", "2")}:`),
      }),
    ).toBeVisible();
    // Valgmarkeringen overlever, og eleven kan fortsette med den andre forelderen.
    await vindu
      .getByRole("region", { name: avkomNavn, exact: true })
      .getByRole("button", { name: new RegExp(`^${t["resultater.velgHunn"]}:`) })
      .first()
      .click();
    await vindu.getByRole("button", { name: t["nav.krysning"], exact: true }).click();
    await expect(
      vindu.getByRole("region", { name: t["resultater.avkom"].replace("{nr}", "3"), exact: true }),
    ).toBeVisible();
    await vindu.close();

    await ramme.getByRole("button", { name: t["nav.oppsummering"], exact: true }).click();
    await ramme.getByRole("checkbox", { name: t["oppsummering.ignorer"], exact: true }).check();
    const tabeller = await ramme.getByRole("table").allTextContents();
    const oppsummeringSide = context.waitForEvent("page");
    await åpne.click();
    const oppsummering = await oppsummeringSide;
    await expect(
      oppsummering.getByRole("heading", { name: t["oppsummering.tittel"], exact: true }),
    ).toBeVisible();
    await expect(
      oppsummering.getByRole("checkbox", { name: t["oppsummering.ignorer"], exact: true }),
    ).toBeChecked();
    await expect(oppsummering.getByRole("table")).toHaveText(tabeller);
    await oppsummering.getByRole("button", { name: t["visning.fullskjerm"], exact: true }).click();
    await expect(
      oppsummering.getByRole("button", { name: t["visning.avsluttFullskjerm"], exact: true }),
    ).toBeVisible();
    await expect(oppsummering.getByRole("table")).toHaveText(tabeller);
    await oppsummering
      .getByRole("button", { name: t["visning.avsluttFullskjerm"], exact: true })
      .click();
    await expect(
      oppsummering.getByRole("checkbox", { name: t["oppsummering.ignorer"], exact: true }),
    ).toBeChecked();
    await expect(oppsummering.getByRole("table")).toHaveText(tabeller);
    await oppsummering.close();
    await vert.close();
  });
}
