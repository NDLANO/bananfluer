import { expect, test } from "@playwright/test";
import nb from "../../src/i18n/nb.json" with { type: "json" };
import nn from "../../src/i18n/nn.json" with { type: "json" };

for (const lang of ["nb", "nn"] as const) {
  test(`ulike egenskaper og tre generasjoner med samsvarende resultater (${lang})`, async ({
    page,
  }) => {
    const t = lang === "nb" ? nb : nn;
    await page.goto(`/?lang=${lang}`);
    await page.waitForFunction(() =>
      Array.from(document.querySelectorAll("button")).some((button) =>
        Object.keys(button).some((key) => key.startsWith("__reactProps$")),
      ),
    );
    await page.getByLabel(t["felt.antenner"], { exact: true }).selectOption("Aristapedia");
    await page.getByLabel(t["felt.oyefarge"], { exact: true }).selectOption("Hvit");
    await page.getByLabel(t["felt.kropp"], { exact: true }).selectOption("Sort");
    await page.getByLabel(t["felt.vinger"], { exact: true }).selectOption("Redusert");
    const add = page.getByRole("button", { name: t["velg.leggTil"], exact: true });
    await add.click();
    await page.getByRole("radio", { name: t["kjonn.Hann"], exact: true }).check();
    await page.getByLabel(t["felt.antenner"], { exact: true }).selectOption("Normal");
    await page.getByLabel(t["felt.oyefarge"], { exact: true }).selectOption("Rød");
    await page.getByLabel(t["felt.kropp"], { exact: true }).selectOption("Grå");
    await page.getByLabel(t["felt.vinger"], { exact: true }).selectOption("Normal");
    await add.click();
    const kryss = page.getByRole("button", { name: t["nav.krysning"], exact: true });
    const nav = page.getByRole("navigation");
    for (let generasjon = 1; generasjon <= 3; generasjon++) {
      await kryss.click();
      await expect(
        nav.getByRole("button", { name: t["nav.resultater"], exact: true }),
      ).toHaveAttribute("aria-current", "page");
      const velger = page.getByRole("group", { name: t["resultater.velgKryss"], exact: true });
      await expect(velger.getByRole("button")).toHaveCount(generasjon);
      await expect(
        velger.getByRole("button", {
          name: t["resultater.kryss"].replace("{nr}", String(generasjon)),
          exact: true,
        }),
      ).toHaveAttribute("aria-pressed", "true");
      const grupper = page.getByRole("listitem");
      await expect(grupper.first()).toBeVisible();
      const antall = await grupper.allTextContents();
      const antallMønster = new RegExp(t["resultater.antall"].replace("{antall}", "(\\d+)"));
      const sum = antall.reduce((tot, tekst) => tot + Number(tekst.match(antallMønster)?.[1]), 0);
      expect(sum).toBeGreaterThanOrEqual(135);
      expect(sum).toBeLessThanOrEqual(165);
      if (generasjon === 1) {
        // F1 har dominante kropp-/vingeegenskaper, røde hunner og hvite hanner.
        for (const gruppe of await grupper.all()) {
          await expect(gruppe).toContainText(t["beskr.kropp.Grå"]);
          await expect(gruppe).toContainText(t["beskr.vinge.Normal"]);
        }
        expect(antall.some((tekst) => tekst.includes(t["beskr.ant.Aristapedia"]))).toBe(true);
        expect(antall.some((tekst) => tekst.includes(t["beskr.oye.Hvit"]))).toBe(true);
      }
      await nav.getByRole("button", { name: t["nav.oppsummering"], exact: true }).click();
      await expect(velger).toHaveCount(0);
      const tabeller = page.getByRole("table");
      await expect(tabeller).toHaveCount(generasjon);
      for (let nr = 1; nr <= generasjon; nr++) {
        await expect(tabeller.nth(nr - 1)).toHaveAccessibleName(
          t["oppsummering.caption"].replace("{nr}", String(nr)),
        );
      }
      const rader = page
        .getByRole("table", {
          name: t["oppsummering.caption"].replace("{nr}", String(generasjon)),
        })
        .getByRole("row");
      await expect(rader).toHaveCount(antall.length + 1);
      let tabellSum = 0;
      for (const rad of await rader.all()) {
        const celler = rad.getByRole("cell");
        if (await celler.count()) {
          const tall = await celler.allTextContents();
          expect(Number(tall[0])).toBe(Number(tall[2]) + Number(tall[4]));
          tabellSum += Number(tall[0]);
        }
      }
      expect(tabellSum).toBe(sum);
      await nav.getByRole("button", { name: t["nav.resultater"], exact: true }).click();
      if (generasjon < 3) {
        // Velg normalantenne-avkom, én hunn og én hann, fra den faktiske generasjonen.
        const avkom = page.getByRole("region", { name: t["resultater.avkom"], exact: true });
        const hunn = avkom
          .getByRole("button", {
            name: new RegExp(`^${t["resultater.velgHunn"]}: ${t["beskr.ant.Normal"]}`),
            disabled: false,
          })
          .first();
        await hunn.click();
        const hann = avkom
          .getByRole("button", {
            name: new RegExp(`^${t["resultater.velgHann"]}: ${t["beskr.ant.Normal"]}`),
            disabled: false,
          })
          .first();
        await hann.click();
      }
    }
    // Eldre resultater skal fortsatt finnes og kunne åpnes, men være låst.
    const velger = page.getByRole("group", { name: t["resultater.velgKryss"], exact: true });
    await velger
      .getByRole("button", { name: t["resultater.kryss"].replace("{nr}", "1"), exact: true })
      .click();
    await expect(page.getByRole("listitem")).toHaveCount(4);
    await expect(page.getByText(t["resultater.last"], { exact: true })).toBeVisible();
    const valgknapper = page.getByRole("button", {
      name: new RegExp(`^(${t["resultater.velgHunn"]}:|${t["resultater.velgHann"]}:)`),
    });
    const antallKnapper = await valgknapper.count();
    expect(antallKnapper).toBeGreaterThan(0);
    for (const knapp of await valgknapper.all()) {
      await expect(knapp).toBeDisabled();
    }
    await expect(page.getByRole("button", { name: t["nav.krysning"], exact: true })).toHaveCount(0);

    // Den nyeste krysningen (krysning 3) skal fortsatt være åpen for nye valg.
    await velger
      .getByRole("button", { name: t["resultater.kryss"].replace("{nr}", "3"), exact: true })
      .click();
    await expect(page.getByText(t["resultater.last"], { exact: true })).toHaveCount(0);
    const foreldreSeksjon = page.getByRole("region", {
      name: t["resultater.foreldreBrukt"],
      exact: true,
    });
    await expect(foreldreSeksjon.getByRole("button").first()).toBeEnabled();
  });
}
