import { describe, expect, it } from "vitest";
import { renderErrorPage } from "./error-page";

describe("reservefeilside", () => {
  it("beholder nynorsk i lenkene", () => {
    const doc = new DOMParser().parseFromString(
      renderErrorPage("https://example.test/ukjent?lang=nn"),
      "text/html",
    );
    expect(doc.documentElement.lang).toBe("nn");
    expect([...doc.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual([
      "?lang=nn",
      "/?lang=nn",
    ]);
  });
  it("bruker bokmål ved ukjent målform uten å speile input", () => {
    const html = renderErrorPage("https://example.test/ukjent?lang=%3Cscript%3E");
    expect(new DOMParser().parseFromString(html, "text/html").documentElement.lang).toBe("nb");
    expect(html).not.toContain("<script>");
  });
  it("beholder NDLA-undermappen ved retur til start", () => {
    const doc = new DOMParser().parseFromString(
      renderErrorPage("https://statisk.ndla.no/simulering/bananfluer/ukjent?lang=nn"),
      "text/html",
    );
    expect(doc.querySelectorAll("a")[1]?.getAttribute("href")).toBe(
      "/simulering/bananfluer/?lang=nn",
    );
  });
});
