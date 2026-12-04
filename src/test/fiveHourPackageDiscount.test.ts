import { describe, expect, it } from "vitest";
import { PRICING_DATA, getServicePricingSummary } from "../lib/pricingData";

const LANGS = ["it", "en", "fr", "es"] as const;

describe("VA hourly package discounts across all site languages", () => {
  it("applies a real five-hour discount and checks increasing total savings across hour packages", () => {
    const va = PRICING_DATA.categories.find(item => item.id === "va");
    expect(va).toBeDefined();
    for (const lang of LANGS) {
      const items = va!.items[lang];
      const five = items.find(item => /(?:5 ore|5-hour|5 heures|5 horas)/i.test(item))!;
      const ten = items.find(item => /(?:10 ore|10-hour|10 heures|10 horas)/i.test(item))!;
      const twenty = items.find(item => /(?:20 ore|20-hour|20 heures|20 horas)/i.test(item))!;
      expect(five, lang).toContain(lang === "en" ? "€120" : "120 €");
      expect(five, lang).toContain(lang === "en" ? "€5" : "5 €");
      expect(ten, lang).toMatch(/230\s*€|€230/);
      expect(ten, lang).toContain(lang === "en" ? "€20" : "20 €");
      expect(twenty, lang).toMatch(/440\s*€|€440/);
      expect(twenty, lang).toContain(lang === "en" ? "€60" : "60 €");
      expect(getServicePricingSummary("va", lang)).toContain(five);
    }
    const hourlyRate = 25;
    expect(120 / 5).toBeLessThan(hourlyRate);
    expect(230 / 10).toBeLessThan(120 / 5);
    expect(440 / 20).toBeLessThan(230 / 10);
    expect(5 * hourlyRate - 120).toBe(5);
    expect(10 * hourlyRate - 230).toBe(20);
    expect(20 * hourlyRate - 440).toBe(60);
  });
});
