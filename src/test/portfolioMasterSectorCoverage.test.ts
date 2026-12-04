import { describe, expect, it } from "vitest";
import { TRANSLATION_SAMPLES_MASTER } from "../lib/portfolioTranslationSamplesMaster";
import { TRANSLATION_DEEP_CASES, DEEP_PORTFOLIO_ITEMS } from "../lib/portfolioDeepCatalog";

const domains = ["letteraria","giuridica","economico","tecnologica","scientifica","medico"];

describe("Five complete original specialist translation dossiers", () => {
  it("adds a full source/target document in every academic Master's field", () => {
    expect(TRANSLATION_SAMPLES_MASTER).toHaveLength(6);
    expect(TRANSLATION_DEEP_CASES).toHaveLength(29);
    expect(DEEP_PORTFOLIO_ITEMS).toHaveLength(71);
    for(const sector of domains) {
      expect(TRANSLATION_SAMPLES_MASTER.some(c=>c.domain.it.toLowerCase().includes(sector))).toBe(true);
    }
    for (const c of TRANSLATION_SAMPLES_MASTER) {
      expect(c.source.length).toBeGreaterThanOrEqual(4);
      expect(c.target.length).toBe(c.source.length);
      expect(c.source.join(" ").split(/\s+/).length).toBeGreaterThan(200);
      expect(c.target.join(" ").split(/\s+/).length).toBeGreaterThan(200);
      for(const block of [...c.source,...c.target]) expect(block.split(/\s+/).length).toBeGreaterThan(18);
      expect(c.terminology.length).toBeGreaterThanOrEqual(3);
      for(const locale of ["it","en","fr","es"] as const) {
        expect(c.title[locale].length).toBeGreaterThan(12);
        expect(c.context[locale].length).toBeGreaterThan(50);
        expect(c.method[locale].length).toBeGreaterThan(35);
        expect(c.review[locale].length).toBeGreaterThan(40);
      }
    }
  });
});
