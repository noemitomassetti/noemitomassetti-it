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
      expect(ten, lang).toMatch(/240\s*€|€240/);
      expect(twenty, lang).toMatch(/460\s*€|€460/);
      expect(getServicePricingSummary("va", lang)).toContain(five);
    }
    const hourlyRate = 25;
    expect(120 / 5).toBeLessThan(hourlyRate);
    expect(240 / 10).toBe(120 / 5);
    expect(460 / 20).toBeLessThan(240 / 10);
    expect(5 * hourlyRate - 120).toBe(5);
    expect(10 * hourlyRate - 240).toBe(10);
    expect(20 * hourlyRate - 460).toBe(40);
  });
});
