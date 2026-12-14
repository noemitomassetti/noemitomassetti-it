import { describe, expect, it } from "vitest";
import vercelConfig from "../../vercel.json";
import {
  getLanguageFromPath, getLocalizedPath, getHreflangAlternates, switchLanguageUrl
} from "../lib/i18n/routes";

type ConditionalRule = {
  source: string;
  destination: string;
  permanent?: boolean;
  has?: Array<{ type: string; key: string; value: string }>;
};

const redirects = vercelConfig.redirects as ConditionalRule[];

function resolveRoot(country: string, browserLanguage: string): string {
  const requestHeaders: Record<string, string> = {
    "x-vercel-ip-country": country,
    "accept-language": browserLanguage,
  };
  const found = redirects.find(rule =>
    rule.source === "/" &&
    (!rule.has || rule.has.every(condition =>
      condition.type === "header" &&
      new RegExp(condition.value).test(requestHeaders[condition.key.toLowerCase()] ?? "")
    ))
  );
  if (!found) throw new Error("Missing international default");
  expect(found.permanent).toBe(false);
  return found.destination;
}

describe("Automatic country-to-language routing", () => {
  it("uses the visitor's country before their browser language", () => {
    expect(resolveRoot("IT", "en-US,en;q=0.9")).toBe("/it");
    expect(resolveRoot("FR", "es-ES,es;q=0.9")).toBe("/fr");
    expect(resolveRoot("ES", "en-GB,en;q=0.9")).toBe("/es");
    expect(resolveRoot("MX", "en-GB,en;q=0.9")).toBe("/es");
    expect(resolveRoot("SM", "en-US")).toBe("/it");
    expect(resolveRoot("MC", "en-US")).toBe("/fr");
  });

  it("uses preferred browser language for multilingual or other countries", () => {
    expect(resolveRoot("CH", "it-CH,it;q=0.9")).toBe("/it");
    expect(resolveRoot("BE", "fr-BE,fr;q=0.9")).toBe("/fr");
    expect(resolveRoot("CA", "fr-CA,fr;q=0.9")).toBe("/fr");
    expect(resolveRoot("US", "es-US,es;q=0.9")).toBe("/es");
    expect(resolveRoot("GB", "en-GB,en;q=0.9")).toBe("/en");
    expect(resolveRoot("", "")).toBe("/en");
  });

  it("does not redirect a visitor's explicitly selected locale", () => {
    for (const locale of ["it", "en", "fr", "es"] as const) {
      expect(getLocalizedPath("home", locale)).toBe(`/${locale}`);
      expect(redirects.some(rule => rule.source === `/${locale}`)).toBe(false);
    }
    expect(switchLanguageUrl("/it", "en")).toBe("/en");
    expect(switchLanguageUrl("/en", "fr")).toBe("/fr");
    expect(getLanguageFromPath("/en")).toBe("en");
    expect(vercelConfig.rewrites.some(rule =>
      rule.source === "/en" && rule.destination === "/en/index.html"
    )).toBe(true);
  });

  it("keeps the international entrypoint as x-default for the homepage only", () => {
    const home = getHreflangAlternates("home");
    expect(home.find(a => a.hrefLang === "en")?.href).toBe("https://www.noemitomassetti.it/en");
    expect(home.find(a => a.hrefLang === "x-default")?.href).toBe("https://www.noemitomassetti.it/");
    const services = getHreflangAlternates("services");
    expect(services.find(a => a.hrefLang === "x-default")?.href).toBe("https://www.noemitomassetti.it/services");
  });
});
