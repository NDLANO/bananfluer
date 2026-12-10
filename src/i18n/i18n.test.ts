import { describe, expect, it } from "vitest";
import nb from "./nb.json";
import nn from "./nn.json";
import { oversett, parseLang } from "./index";

describe("i18n", () => {
  it("har like nøkler på bokmål og nynorsk", () => {
    expect(Object.keys(nn).sort()).toEqual(Object.keys(nb).sort());
  });
  it("bruker bokmål når lang mangler eller er ugyldig", () => {
    expect(parseLang(undefined)).toBe("nb");
    expect(parseLang("xx")).toBe("nb");
    expect(parseLang("nn")).toBe("nn");
  });
  it("fyller inn parametre", () => {
    expect(oversett("nb", "forelder.nr", { nr: 2 })).toBe("Forelder 2");
  });
});
