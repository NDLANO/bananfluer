import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { oversett } from "@/i18n";
import { BananflueApp } from "./BananflueApp";

afterEach(cleanup);

for (const lang of ["nb", "nn"] as const) {
  it(`melder foreldrenummer med bare ett opplesningssignal (${lang})`, () => {
    const { container } = render(<BananflueApp lang={lang} />);
    const leggTil = screen.getByRole("button", { name: oversett(lang, "velg.leggTil") });
    fireEvent.click(leggTil);
    const live = container.querySelector('[aria-live="polite"]');
    expect(live).toHaveTextContent(
      lang === "nb" ? "Forelder 1 er lagt til." : "Forelder 1 er lagd til.",
    );
    expect(live?.querySelector('[role="alert"], [role="status"], [aria-live]')).toBeNull();
    expect(live?.contains(document.activeElement)).toBe(false);
    fireEvent.click(screen.getByRole("radio", { name: oversett(lang, "kjonn.Hann") }));
    fireEvent.click(leggTil);
    expect(live).toHaveTextContent(
      lang === "nb" ? "Forelder 2 er lagt til." : "Forelder 2 er lagd til.",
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
}
