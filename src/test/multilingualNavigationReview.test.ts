import { describe, expect, it } from "vitest";
import { getLanguageFromPath, getLocalizedPath, switchLanguageUrl } from "../lib/i18n/routes";
import type { Language, PageKey } from "../lib/i18n/types";
const languages: Language[] = ["it","en","fr","es"];
const pages: PageKey[] = ["home","services","about","resources","contact","privacy","cookie","portfolio","questionnaire","italianLocalisation"];
describe("Four-language route integrity", () => {
  it("preserves the equivalent page across all language pairs", () => {
    for (const page of pages) for (const from of languages) for (const to of languages)
      expect(switchLanguageUrl(getLocalizedPath(page, from), to)).toBe(getLocalizedPath(page, to));
  });
  it("recognises historical Italian routes", () => {
    expect(getLanguageFromPath("/risorse")).toBe("it");
    expect(getLanguageFromPath("/ricerca-professionisti")).toBe("it");
  });
  it("preserves blog indexes with trailing slashes and handles malformed slugs", () => {
    expect(switchLanguageUrl("/blog/", "fr")).toBe("/fr/blog");
    expect(switchLanguageUrl("/it/blog/", "es")).toBe("/es/blog");
    expect(switchLanguageUrl("/en/blog/%E0%A4%A", "it")).toBe("/blog");
  });
  it("recognises the American spelling alias", () => {
    expect(switchLanguageUrl("/italian-localization", "fr")).toBe("/fr/localisation-italien");
  });
});
