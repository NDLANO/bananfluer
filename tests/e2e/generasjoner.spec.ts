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
    await page
      .getByRole("combobox", { name: t["felt.antenner"], exact: true })
      .selectOption("Aristapedia");
    await page
      .getByRole("combobox", { name: t["felt.oyefarge"], exact: true })
      .selectOption("Hvit");
    await page.getByRole("combobox", { name: t["felt.kropp"], exact: true }).selectOption("Sort");
    await page
      .getByRole("combobox", { name: t["felt.vinger"], exact: true })
      .selectOption("Redusert");
    const add = page.getByRole("button", { name: t["velg.leggTil"], exact: true });
    await add.click();
    await page.getByRole("radio", { name: t["kjonn.Hann"], exact: true }).check();
    await page
      .getByRole("combobox", { name: t["felt.antenner"], exact: true })
      .selectOption("Normal");
    await page.getByRole("combobox", { name: t["felt.oyefarge"], exact: true }).selectOption("Rød");
    await page.getByRole("combobox", { name: t["felt.kropp"], exact: true }).selectOption("Grå");
    await page
      .getByRole("combobox", { name: t["felt.vinger"], exact: true })
      .selectOption("Normal");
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
          name: new RegExp(
            `^${t["resultater.status"].replace("{nr}", String(generasjon)).replace("{antall}", "\\d+")}$`,
          ),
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
      const krysninger = page.getByRole("table");
      await expect(krysninger).toHaveCount(generasjon);
      for (let nr = 1; nr <= generasjon; nr++) {
        await expect(
          page.getByRole("region", {
            name: t["oppsummering.tabellNavn"].replace("{nr}", String(nr)),
            exact: true,
          }),
        ).toBeVisible();
        await expect(
          page.getByRole("heading", {
            level: 2,
            name: new RegExp(`^${t["resultater.kryss"].replace("{nr}", String(nr))}:`),
          }),
        ).toBeVisible();
      }
      const tabell = krysninger.nth(generasjon - 1);
      const rader = tabell.locator("tbody").getByRole("row");
      await expect(rader).toHaveCount(antall.length);
      let tabellSum = 0;
      for (const rad of await rader.all()) {
        const celler = rad.locator("td.tabular-nums");
        if (await celler.count()) {
          const tall = await celler.allTextContents();
          expect(Number(tall[0])).toBe(Number(tall[2]) + Number(tall[4]));
          tabellSum += Number(tall[0]);
        }
      }
      expect(tabellSum).toBe(sum);
      const ignorer = page.getByRole("checkbox", { name: t["oppsummering.ignorer"] });
      await ignorer.focus();
      await page.keyboard.press("Space");
      await expect(tabell.getByRole("columnheader")).toHaveCount(3);
      await expect(krysninger).toHaveCount(generasjon);
      const totaler = await rader.locator("td.tabular-nums").allTextContents();
      expect(totaler.reduce((sum, tall, i) => sum + (i % 2 === 0 ? Number(tall) : 0), 0)).toBe(sum);
      await page.keyboard.press("Space");
      await expect(tabell.getByRole("columnheader")).toHaveCount(7);
      await nav.getByRole("button", { name: t["nav.resultater"], exact: true }).click();
      if (generasjon < 3) {
        // Velg normalantenne-avkom, én hunn og én hann, fra den faktiske generasjonen.
        const avkom = page.getByRole("region", { name: t["resultater.avkom"].split("{nr}")[0] });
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
    // Fluer fra en tidligere krysning kan velges til en ny krysning.
    const velger = page.getByRole("group", { name: t["resultater.velgKryss"], exact: true });
    await velger
      .getByRole("button", {
        name: new RegExp(
          `^${t["resultater.status"].replace("{nr}", "1").replace("{antall}", "\\d+")}$`,
        ),
      })
      .click();
    const avkom = page.getByRole("region", { name: t["resultater.avkom"].split("{nr}")[0] });
    await avkom
      .getByRole("button", { name: new RegExp(`^${t["resultater.velgHunn"]}:`), disabled: false })
      .first()
      .click();
    await avkom
      .getByRole("button", { name: new RegExp(`^${t["resultater.velgHann"]}:`), disabled: false })
      .first()
      .click();
    await page.getByRole("button", { name: t["nav.krysning"], exact: true }).click();
    await expect(velger.getByRole("button")).toHaveCount(4);
    await expect(
      velger.getByRole("button", {
        name: new RegExp(
          `^${t["resultater.status"].replace("{nr}", "4").replace("{antall}", "\\d+")}$`,
        ),
      }),
    ).toHaveAttribute("aria-pressed", "true");
  });
}
