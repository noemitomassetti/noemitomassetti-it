import { describe, expect, it } from "vitest";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { DEEP_PORTFOLIO_ITEMS } from "@/lib/portfolioDeepCatalog";
import { PORTFOLIO_DOCUMENTS, DEMO_DISCLAIMER } from "@/lib/portfolioData";
import { getBlogPosts } from "@/lib/blogData";
import { OPERATIONAL_NOTICE } from "@/lib/portfolioOperationalTypes";
import { TRANSLATION_SAMPLE_NOTICE } from "@/lib/portfolioDeepTypes";

const langs = ["it", "en", "fr", "es"] as const;
const present = (value: unknown) => typeof value === "string" && value.trim().length > 0;
const allLocalised = (obj: Record<string, unknown>, id: string, field: string) => {
  for (const lang of langs) expect(present(obj?.[lang]), `${id} ${field}:${lang}`).toBe(true);
};

describe("Portfolio documentary completeness and provenance", () => {
  it("keeps all 65 detailed dossiers uniquely identifiable and searchable", () => {
    expect(DEEP_PORTFOLIO_ITEMS.length).toBeGreaterThanOrEqual(65);
    const ids = DEEP_PORTFOLIO_ITEMS.map(({ item }) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+$/);
  });

  it("displays source and target content of equal paragraph counts for every translation dossier", () => {
    const translations = DEEP_PORTFOLIO_ITEMS.filter(x => x.kind === "translation").map(x => x.item);
    expect(new Set(translations.map(x => x.direction))).toEqual(new Set(["EN-IT","FR-IT","ES-IT","IT-EN","IT-FR","IT-ES"]));
    for (const entry of translations) {
      expect(entry.source.length, entry.id).toBeGreaterThan(0);
      expect(entry.target.length, entry.id).toBe(entry.source.length);
      expect(entry.source.join(" ").length, entry.id).toBeGreaterThan(1000);
      expect(entry.target.join(" ").length, entry.id).toBeGreaterThan(1000);
      expect(entry.source.join(" ")).not.toBe(entry.target.join(" "));
      expect(entry.terminology.length, entry.id).toBeGreaterThan(0);
      for (const field of ["domain","title","context","method","review","output"] as const) {
        allLocalised(entry[field], entry.id, field);
      }
      for (const term of entry.terminology) allLocalised(term.explanation, entry.id, "terminology");
    }
  });

  it("supplies full operational artefacts and four-language context for each operations dossier", () => {
    const operations = DEEP_PORTFOLIO_ITEMS.filter(x => x.kind === "operations").map(x => x.item);
    for (const entry of operations) {
      expect(entry.artifacts.length, entry.id).toBeGreaterThan(0);
      expect(entry.workflow.length, entry.id).toBeGreaterThan(0);
      expect(entry.qualityChecks.length, entry.id).toBeGreaterThan(0);
      for (const field of ["title","service","scenario","objective","inputs","limits","handoff"] as const)
        allLocalised(entry[field], entry.id, field);
      for (const item of entry.workflow) allLocalised(item, entry.id, "workflow");
      for (const item of entry.qualityChecks) allLocalised(item, entry.id, "quality check");
      for (const artifact of entry.artifacts) {
        expect(artifact.content.trim().length, entry.id).toBeGreaterThan(140);
        allLocalised(artifact.title, entry.id, "document title");
        allLocalised(artifact.explanation, entry.id, "document explanation");
      }
    }
  });

  it("keeps the historic static library accessible and substantial, without dangling documents", () => {
    expect(PORTFOLIO_DOCUMENTS.length).toBe(22);
    expect(new Set(PORTFOLIO_DOCUMENTS.map(d => d.num)).size).toBe(PORTFOLIO_DOCUMENTS.length);
    for (const doc of PORTFOLIO_DOCUMENTS) {
      const file = join(process.cwd(), "public", doc.url.replace(/^\//, ""));
      expect(existsSync(file), doc.url).toBe(true);
      const html = readFileSync(file, "utf8");
      expect(html.length, doc.url).toBeGreaterThan(4000);
      expect(html.toLowerCase(), doc.url).toContain("</html>");
      for (const lang of langs) {
        expect(present(doc.title[lang]), doc.num + " title " + lang).toBe(true);
        expect(present(doc.subtitle[lang]), doc.num + " subtitle " + lang).toBe(true);
      }
    }
  });

  it("identifies original demonstrations as non-commissioned and never as client references", () => {
    for (const notice of [DEMO_DISCLAIMER,OPERATIONAL_NOTICE,TRANSLATION_SAMPLE_NOTICE]) {
      for (const lang of langs) expect(present(notice[lang])).toBe(true);
    }
    for (const lang of langs) expect(DEMO_DISCLAIMER[lang].length).toBeGreaterThan(24);
  });

  it("retains complete published blog localisations in all four languages", () => {
    const lists = langs.map(lang => getBlogPosts(lang));
    const baseline = lists[0].map(post => post.id).sort((a,b)=>a-b);
    for (let i=0; i<langs.length; i++) {
      expect(lists[i].map(post => post.id).sort((a,b)=>a-b), langs[i]).toEqual(baseline);
      for(const post of lists[i]) {
        expect(post.content.length, langs[i] + " blog " + post.id).toBeGreaterThan(500);
        expect(present(post.slug), langs[i] + " blog " + post.id).toBe(true);
      }
    }
  });
});
