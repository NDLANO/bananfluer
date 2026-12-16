import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { oversett } from "@/i18n";
import { BananflueApp } from "./BananflueApp";

afterEach(cleanup);

for (const lang of ["nb", "nn"] as const) {
  it(`formidler valgt alternativ uten ekstra beskrivelse i nedtrekksmenyene (${lang})`, () => {
    render(<BananflueApp lang={lang} />);
    for (const [felt, standard, alternativ] of [
      ["antenner", "Normale", "Aristapedia"],
      ["oyefarge", lang === "nb" ? "Rød" : "Raud", lang === "nb" ? "Hvit" : "Kvit"],
      ["kropp", "Grå", lang === "nb" ? "Sort" : "Svart"],
      ["vinger", "Normale", "Reduserte"],
    ] as const) {
      const label = oversett(lang, `felt.${felt}`);
      const meny = screen.getByRole("combobox", { name: new RegExp(`^${label}`) });
      expect(meny).toHaveAccessibleName(label);
      expect(meny).not.toHaveAttribute("aria-label");
      expect(meny).toHaveAccessibleDescription("");
      expect(within(meny).getByRole("option", { name: standard })).toHaveProperty("selected", true);
      const option = within(meny).getByRole("option", { name: alternativ });
      fireEvent.change(meny, { target: { value: option.getAttribute("value") } });
      expect(meny).toHaveAccessibleName(label);
      expect(meny).not.toHaveAttribute("aria-label");
      expect(meny).toHaveAccessibleDescription("");
      expect(option).toHaveProperty("selected", true);
    }
    fireEvent.click(screen.getByRole("button", { name: oversett(lang, "velg.tilbakestill") }));
    const antenner = screen.getByRole("combobox", {
      name: oversett(lang, "felt.antenner"),
    });
    expect(antenner).toHaveAccessibleDescription("");
    expect(within(antenner).getByRole("option", { name: "Normale" })).toHaveProperty(
      "selected",
      true,
    );
    const oyefarge = screen.getByRole("combobox", {
      name: oversett(lang, "felt.oyefarge"),
    });
    expect(oyefarge).not.toHaveAttribute("aria-label");
    expect(oyefarge).toHaveAccessibleDescription("");
    expect(
      within(oyefarge).getByRole("option", { name: lang === "nb" ? "Rød" : "Raud" }),
    ).toHaveProperty("selected", true);
  });

  it(`flytter fokus til valgstatus etter to foreldrevalg (${lang})`, () => {
    render(<BananflueApp lang={lang} />);
    const navn = "Gjennomfør krysning";
    const leggTil = screen.getByRole("button", { name: oversett(lang, "velg.leggTil") });
    fireEvent.click(leggTil);
    expect(screen.queryByRole("button", { name: navn })).toBeNull();
    fireEvent.click(screen.getByRole("radio", { name: oversett(lang, "kjonn.Hann") }));
    fireEvent.click(leggTil);
    const knapp = screen.getByRole("button", { name: navn });
    expect(knapp).toHaveTextContent(navn);
    const status = oversett(lang, "resultater.valgtTilNeste", { antall: 2 });
    expect(screen.queryByText(status, { exact: true })).toBeNull();
    expect(knapp).toHaveFocus();
    fireEvent.click(knapp);

    const foreldre = screen.getByRole("region", {
      name: oversett(lang, "resultater.foreldreBrukt", { nr: 1 }),
    });
    fireEvent.click(
      within(foreldre).getByRole("button", {
        name: new RegExp(`^${oversett(lang, "resultater.velgHunn")}:`),
      }),
    );
    expect(screen.queryByRole("button", { name: navn })).toBeNull();
    fireEvent.click(
      within(foreldre).getByRole("button", {
        name: new RegExp(`^${oversett(lang, "resultater.velgHann")}:`),
      }),
    );
    expect(screen.getByText(status, { exact: true }).parentElement).toHaveFocus();
    expect(screen.getByRole("button", { name: navn })).not.toHaveFocus();
  });

  it(`melder foreldrenummer med bare ett opplesningssignal (${lang})`, () => {
    const { container } = render(<BananflueApp lang={lang} />);
    const leggTil = screen.getByRole("button", { name: oversett(lang, "velg.leggTil") });
    fireEvent.click(leggTil);
    const live = container.querySelector('[aria-live="polite"]');
    expect(live).toHaveTextContent(
      `${lang === "nb" ? "Forelder 1 er lagt til." : "Forelder 1 er lagd til."} ${oversett(lang, "melding.fortsattPaKnapp", { knapp: oversett(lang, "velg.leggTil") })}`,
    );
    expect(leggTil).toBeInTheDocument();
    expect(live?.querySelector('[role="alert"], [role="status"], [aria-live]')).toBeNull();
    expect(live?.contains(document.activeElement)).toBe(false);
    fireEvent.click(screen.getByRole("radio", { name: oversett(lang, "kjonn.Hann") }));
    fireEvent.click(leggTil);
    expect(live).toHaveTextContent(
      lang === "nb" ? "Forelder 2 er lagt til." : "Forelder 2 er lagd til.",
    );
    expect(live).not.toHaveTextContent(
      oversett(lang, "melding.fortsattPaKnapp", { knapp: "" }).split(" knappen")[0] ?? "",
    );
    fireEvent.click(screen.getByRole("button", { name: oversett(lang, "nav.krysning") }));
    expect(document.activeElement).toHaveTextContent(
      oversett(lang, "melding.kryssFerdig", { nr: 1 }),
    );
    expect(document.activeElement?.closest('[aria-live="off"]')).not.toBeNull();
    expect(document.activeElement?.querySelector('[role="alert"]')).toBeNull();

    const statusMønster = new RegExp(
      `^${oversett(lang, "resultater.status", { nr: 1, antall: 0 }).replace("0", "\\d+")}$`,
    );
    const kryssKnapp = screen.getByRole("button", { name: statusMønster });
    expect(kryssKnapp).toHaveTextContent(oversett(lang, "resultater.kryss", { nr: 1 }));
    const statusTekst = screen.getByText(statusMønster);
    expect(statusTekst).toHaveAttribute("aria-hidden", "true");
    expect(kryssKnapp).toHaveAccessibleName(statusTekst.textContent ?? "");
  });

  it(`viser fullskjermknapp med riktig tekst i eget vindu og fullskjerm (${lang})`, () => {
    Object.defineProperty(document, "fullscreenElement", {
      configurable: true,
      value: null,
    });
    render(<BananflueApp lang={lang} />);
    const knapp = screen.getByRole("button", { name: oversett(lang, "visning.fullskjerm") });
    expect(knapp).toBeInTheDocument();

    Object.defineProperty(document, "fullscreenElement", {
      configurable: true,
      value: document.documentElement,
    });
    fireEvent(document, new Event("fullscreenchange"));
    expect(screen.getByRole("button", { name: oversett(lang, "visning.avsluttFullskjerm") })).toBe(
      knapp,
    );

    Object.defineProperty(document, "fullscreenElement", {
      configurable: true,
      value: null,
    });
    fireEvent(document, new Event("fullscreenchange"));
    expect(screen.getByRole("button", { name: oversett(lang, "visning.fullskjerm") })).toBe(knapp);
  });
}
