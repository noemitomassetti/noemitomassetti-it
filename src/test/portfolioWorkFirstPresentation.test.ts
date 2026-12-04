import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { PORTFOLIO_DOCUMENTS } from "../lib/portfolioData";
import { PORTFOLIO_PRIMARY_SERVICE_EVIDENCE } from "../components/PortfolioServiceCoverage";
import { getDeepPortfolioItem, getDeepPortfolioPath } from "../lib/portfolioDeepCatalog";
import { getDictionary } from "../lib/i18n";
import { CUSTOMER_CARE_SAMPLES } from "../lib/portfolioCustomerCareSample";

describe("Portfolio showcases tangible work before explaining methodology", () => {
  it("leads with all six approved services and links directly to full sample work", () => {
    const page = readFileSync("src/pages/Portfolio.tsx", "utf8");
    expect(page).toContain("<PortfolioServiceCoverage lang={lang} />");
    expect(page.indexOf("<PortfolioServiceCoverage lang={lang} />")).toBeLessThan(page.indexOf("<PortfolioDeepShowcase lang={lang} />"));
    expect(page.indexOf("<PortfolioServiceCoverage lang={lang} />")).toBeLessThan(page.indexOf('id="portfolio-document-library"'));
    expect(page).not.toContain("<PortfolioServiceLibrary lang={lang} />");
    expect(page).not.toContain("<PortfolioServiceIndex lang={lang} />");

    const expected = getDictionary("it").servicesSection.categories.map(x => x.id);
    expect(PORTFOLIO_PRIMARY_SERVICE_EVIDENCE.map(x => x.id)).toEqual(expected);
    const allDocs = new Set(PORTFOLIO_DOCUMENTS.map(doc => doc.num));
    for (const service of PORTFOLIO_PRIMARY_SERVICE_EVIDENCE) {
      expect(allDocs.has(service.document),service.id).toBe(true);
      expect(service.dossiers.length,service.id).toBeGreaterThanOrEqual(5);
      expect(new Set(service.dossiers).size,service.id).toBe(service.dossiers.length);
      for (const id of service.dossiers) {
        expect(getDeepPortfolioItem(id),service.id + ": " + id).toBeDefined();
        for (const lang of ["it","en","fr","es"] as const) {
          expect(getDeepPortfolioPath(id,lang)).toContain("/dossier/");
        }
      }
    }
  });

  it("shows three complete invented customer email enquiries and reply drafts", () => {
    expect(CUSTOMER_CARE_SAMPLES).toHaveLength(3);
    for (const x of CUSTOMER_CARE_SAMPLES) {
      expect(x.request.length,x.id).toBeGreaterThan(80);
      expect(x.reply.length,x.id).toBeGreaterThan(180);
      expect(x.note.length,x.id).toBeGreaterThan(70);
      expect(x.subject.length,x.id).toBeGreaterThan(12);
    }
    const frame=readFileSync("src/pages/PortfolioDocument.tsx","utf8");
    expect(frame.indexOf('id="portfolio-work-sample"')).toBeLessThan(frame.indexOf('id="portfolio-reading-guide"'));
    expect(frame).toContain("CUSTOMER_CARE_SAMPLES.map");
    const file=readFileSync("public/portfolio-documenti/doc-11-customer-care-email.html","utf8");
    for(const x of CUSTOMER_CARE_SAMPLES){
      expect(file,x.id).toContain(x.id);
      expect(file,x.id).toContain(x.request.slice(0,30));
      expect(file,x.id).toContain(x.subject);
    }
  });

  it("has locally meaningful titles, descriptions and functional links for all 22 documents",()=>{
    expect(PORTFOLIO_DOCUMENTS).toHaveLength(22);
    for (const doc of PORTFOLIO_DOCUMENTS) {
      expect(doc.url.startsWith("/portfolio-documenti/doc-"),doc.num).toBe(true);
      for(const lang of ["it","en","fr","es"] as const){
        expect(doc.title[lang].length,`${doc.num} ${lang}`).toBeGreaterThan(8);
        expect(doc.subtitle[lang].length,`${doc.num} ${lang}`).toBeGreaterThan(15);
      }
    }
  });
});
