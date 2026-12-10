import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { itLocale } from "../lib/i18n/locales/it";
import { enLocale } from "../lib/i18n/locales/en";
import { frLocale } from "../lib/i18n/locales/fr";
import { esLocale } from "../lib/i18n/locales/es";

const LOCALES = {
  it: { dict: itLocale, country: "Italia", nav: "Navigazione principale" },
  en: { dict: enLocale, country: "Italy", nav: "Main navigation" },
  fr: { dict: frLocale, country: "Italie", nav: "Navigation principale" },
  es: { dict: esLocale, country: "Italia", nav: "Navegación principal" },
} as const;

describe("NoeTom homepage portrait, footer locality and four-language navigation", () => {
  const layout = readFileSync("src/components/Layout.tsx", "utf8");
  const home = readFileSync("src/pages/Index.tsx", "utf8");

  it("shows Castelfidardo (AN) with the locally translated country on all pages", () => {
    expect(layout).toContain('itemProp="addressLocality">Castelfidardo');
    expect(layout).toContain('itemProp="addressRegion">AN');
    expect(layout).toContain('itemProp="addressCountry" content="IT"');
    for (const [lang, { dict, country }] of Object.entries(LOCALES)) {
      expect(dict.contactSection.directInfo.location, lang).toContain("Castelfidardo (AN), " + country);
      expect(layout, lang).toContain(lang + ': "' + country + '"');
    }
    expect(layout).not.toContain('📍 <span itemProp="addressLocality">Castelfidardo</span>');
  });

  it("localises the navigation accessibility label without translating the brand name", () => {
    for (const { nav } of Object.values(LOCALES)) {
      expect(layout).toContain(nav);
    }
    expect(layout).toContain("Noemi Tomassetti Virtual Assistant");
    expect(layout).toContain('className="hidden xl:flex items-center gap-3');
    expect(layout).toContain('className="xl:hidden h-11 w-11');
  });

  it("keeps the approved portrait below copy on mobile, smaller on desktop and softly blended", () => {
    expect(home).toContain('src="/noemi-home-ritratto-originale-2026-12-10.webp"');
    const about = readFileSync("src/pages/About.tsx", "utf8");
    expect(about).toContain('src="/noemi-tomassetti.webp"');
    expect(home).toContain("order-2 lg:order-none");
    expect(home).toContain("lg:justify-start");
    expect(home).toContain("lg:ml-auto");
    expect(home).toContain("aspect-[3/4]");
    const portraitBuffer = readFileSync("public/noemi-home-ritratto-originale-2026-12-10.webp");
    expect(portraitBuffer.length).toBeGreaterThan(100000);
    expect(portraitBuffer.subarray(0, 4).toString("ascii")).toBe("RIFF");
    expect(portraitBuffer.subarray(8, 12).toString("ascii")).toBe("WEBP");
    expect(createHash("sha256").update(portraitBuffer).digest("hex")).toBe("4232647f872d797070a4ce37ac9f5bb51b6da70c06c36ee553211326ae5ddf0f");
    expect(home).toContain('width="1086"');
    expect(home).toContain('height="1448"');
    expect(home).toContain("lg:items-center");
    expect(home).toContain("lg:w-[min(34vw,460px)]");
    expect(home).toContain("xl:max-w-[490px]");
    expect(home).toContain("noetom-hero-portrait");
    expect(home).toContain("w-[min(60vw,230px)]");
    expect(home).toContain("sm:w-[min(52vw,280px)]");
    expect(home).toContain("md:w-[min(43vw,295px)]");
    const styles = readFileSync("src/index.css", "utf8");
    expect(styles).toContain(".noetom-hero-portrait");
    expect(styles).toContain(".noetom-hero-photo-wrap::before");
    expect(home).toContain("noetom-hero-photo-wrap");
    expect(styles).toContain("mask-image: radial-gradient(");
    expect(styles).toContain("-webkit-mask-image: radial-gradient(");
    expect(home).not.toContain("lg:w-[46%] xl:w-[43%]");
  });
});
