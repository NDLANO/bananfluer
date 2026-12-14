import { expect, type Locator, test, type Page } from "@playwright/test";
import nb from "../../src/i18n/nb.json" with { type: "json" };
import nn from "../../src/i18n/nn.json" with { type: "json" };

// Page coordinates, so a focus scroll between measurements does not matter.
const sideBoks = (l: Locator) =>
  l.evaluate((el) => {
    const r = el.getBoundingClientRect();
    return { y: r.top + window.scrollY, height: r.height };
  });

async function kontrollerVisning(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
  const klipp = await page.locator("button, select, h1, h2, h3, p, label").evaluateAll((elements) =>
    elements
      .filter((el) => {
        const e = el as HTMLElement;
        if (!e.offsetWidth || e.closest(".sr-only")) return false;
        return (
          e.scrollWidth > e.clientWidth + 1 ||
          (["BUTTON", "SELECT"].includes(e.tagName) && e.scrollHeight > e.clientHeight + 1)
        );
      })
      .map((el) => el.textContent),
  );
  expect(klipp).toEqual([]);
}

for (const lang of ["nb", "nn"] as const) {
  for (const width of [320, 744]) {
    for (const scale of [1, 2]) {
      test(`hele flyten ved ${width} px og ${scale * 100} % tekst (${lang})`, async ({ page }) => {
        const t = lang === "nb" ? nb : nn;
        await page.setViewportSize({ width, height: 1020 });
        await page.goto(`/?lang=${lang}`);
        await page.waitForFunction(() =>
          Array.from(document.querySelectorAll("button")).some((button) =>
            Object.keys(button).some((key) => key.startsWith("__reactProps$")),
          ),
        );
        const heading = page.getByRole("heading", { name: t["app.tittel"], exact: true });
        await expect(heading).toBeVisible();
        const original = await heading.evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
        if (scale === 2)
          await page.addStyleTag({ content: "html { font-size: 200% !important; }" });
        expect(
          await heading.evaluate((el) => parseFloat(getComputedStyle(el).fontSize)),
        ).toBeCloseTo(original * scale);
        await kontrollerVisning(page);
        await page
          .getByRole("combobox", { name: t["felt.antenner"], exact: true })
          .selectOption("Aristapedia");
        await page
          .getByRole("combobox", { name: t["felt.oyefarge"], exact: true })
          .selectOption("Hvit");
        await page.getByRole("button", { name: t["velg.leggTil"], exact: true }).click();
        await page.getByRole("radio", { name: t["kjonn.Hann"], exact: true }).check();
        await page
          .getByRole("combobox", { name: t["felt.antenner"], exact: true })
          .selectOption("Normal");
        await page
          .getByRole("combobox", { name: t["felt.oyefarge"], exact: true })
          .selectOption("Rød");
        await page.getByRole("button", { name: t["velg.leggTil"], exact: true }).click();
        await page.getByRole("button", { name: t["nav.krysning"], exact: true }).click();
        await expect(
          page.getByRole("heading", { name: t["resultater.tittel"], exact: true }),
        ).toBeVisible();
        await kontrollerVisning(page);
        const foreldre = page.getByRole("region", {
          name: t["resultater.foreldreBrukt"],
          exact: true,
        });
        await foreldre
          .getByRole("button", { name: new RegExp(`^${t["resultater.velgHunn"]}:`) })
          .click();
        await foreldre
          .getByRole("button", { name: new RegExp(`^${t["resultater.velgHann"]}:`) })
          .click();
        const avkom = page.getByRole("region", { name: t["resultater.avkom"], exact: true });
        const valgstatusTekst =
          t["melding.ok"].replace("{tekst}", "") +
          t["resultater.valgtTilNeste"].replace("{antall}", "2");
        const valgstatus = page.getByText(valgstatusTekst, {
          exact: true,
        });
        const kryssknapp = page.getByRole("button", { name: t["nav.krysning"], exact: true });
        await expect(page.locator(":focus")).toContainText(valgstatusTekst);
        const foreldreBoks = await sideBoks(foreldre);
        const avkomBoks = await sideBoks(avkom);
        for (const element of [valgstatus, kryssknapp]) {
          const boks = await sideBoks(element);
          expect(boks!.y + boks!.height).toBeLessThanOrEqual(foreldreBoks!.y);
          expect(boks!.y + boks!.height).toBeLessThanOrEqual(avkomBoks!.y);
        }
        const velger = page.getByRole("group", { name: t["resultater.velgKryss"], exact: true });
        const status = page.getByText(
          new RegExp(
            `^${t["resultater.status"].replace("{nr}", "1").replace("{antall}", "\\d+")}$`,
          ),
        );
        expect(await velger.evaluate((el) => el.nextElementSibling?.tagName)).toBe("P");
        await expect(status).toBeVisible();
        if (width === 744 && scale === 1) {
          const velgerBoks = await velger.boundingBox();
          const statusBoks = await status.boundingBox();
          expect(statusBoks!.x).toBeGreaterThanOrEqual(velgerBoks!.x + velgerBoks!.width);
        }
        await page.getByRole("button", { name: t["nav.krysning"], exact: true }).click();
        await expect(
          page.getByRole("heading", { name: t["resultater.tittel"], exact: true }),
        ).toBeVisible();
        await kontrollerVisning(page);
        await page.getByRole("button", { name: t["nav.oppsummering"], exact: true }).click();
        await expect(page.getByRole("table")).toHaveCount(1);
        await expect(page.getByRole("table").locator("tbody")).toHaveCount(2);
        const prosentceller = page.getByRole("table").getByRole("cell").filter({ hasText: "%" });
        const prosenttekster = await prosentceller.allTextContents();
        expect(prosenttekster.length).toBeGreaterThan(0);
        for (const tekst of prosenttekster) expect(tekst).toMatch(/^\d+,\d\u00a0%$/);
        await kontrollerVisning(page);
        const region = page.getByRole("region", { name: t["oppsummering.caption"], exact: true });
        await region.focus();
        await expect(region).toBeFocused();
        await page.keyboard.press("End");
        await page.getByRole("checkbox", { name: t["oppsummering.ignorer"], exact: true }).check();
        await expect(page.getByRole("table").getByRole("columnheader")).toHaveCount(4);
        await kontrollerVisning(page);
      });
    }
  }
}
