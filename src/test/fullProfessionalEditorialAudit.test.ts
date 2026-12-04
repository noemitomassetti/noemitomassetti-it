import { getReviewedBlogAddition } from "../lib/blogEditorialReviewAddenda";
import { describe, expect, it } from "vitest";
import { getBlogPosts, formatBlogDate } from "../lib/blogData";
import { DEEP_PORTFOLIO_ITEMS, TRANSLATION_DEEP_CASES, OPERATIONAL_DEEP_CASES, getDeepPortfolioItem } from "../lib/portfolioDeepCatalog";
import { TRANSLATION_SAMPLES_MASTER } from "../lib/portfolioTranslationSamplesMaster";
import { PORTFOLIO_SERVICE_TRACKS } from "../components/PortfolioServiceLibrary";
import { getBlogVisual } from "../lib/blogPhotoCatalog";

const LANGS = ["it","en","fr","es"] as const;
const DIRECTIONS = ["EN-IT","IT-EN","FR-IT","IT-FR","ES-IT","IT-ES"] as const;
const words = (value:string) => value.replace(/<[^>]*>/g," ").trim().split(/\s+/).filter(Boolean).length;
const figures = (value:string) => [...value.matchAll(/\d+(?:[.,]\d+)?/g)].map(m=>m[0].replace(",",".")).sort();

describe("Full professional copy and four-language portfolio editorial QA", () => {
  it("preserves the complete set of 16 published articles in all four languages without Italian fallbacks", () => {
    const italian = getBlogPosts("it");
    expect(italian).toHaveLength(17);
    for(const lang of LANGS) {
      const posts = getBlogPosts(lang);
      expect(posts.map(p=>p.id)).toEqual(italian.map(p=>p.id));
      expect(posts.filter(p=>p.published!==false)).toHaveLength(16);
      expect(posts.filter(p=>p.published===false)).toHaveLength(1);
      expect(new Set(posts.map(p=>p.slug)).size).toBe(17);
      expect(new Set(posts.map(p=>p.image)).size).toBe(17);
      for(const post of posts) {
        expect(post.date).toBe(formatBlogDate(post.dateISO,lang));
        expect(post.image).toBe(getBlogVisual(post.id,lang).src);
        expect(post.alt).toBe(getBlogVisual(post.id,lang).alt);
        if(post.published===false) continue;
        expect(post.title.length).toBeGreaterThan(15);
        expect(post.excerpt.length).toBeGreaterThan(55);
        const completeContent = post.content + getReviewedBlogAddition(post.id,lang);
        expect(words(completeContent),lang+"/"+post.id).toBeGreaterThanOrEqual(lang==="it"?550:400);
        expect((completeContent.match(/<h[23](?:\s[^>]*)?>/g)||[]).length,lang+"/"+post.id).toBeGreaterThanOrEqual(3);
        if(lang!=="it") {
          const origin=italian.find(x=>x.id===post.id)!;
          expect(post.title).not.toBe(origin.title);
          expect(post.slug).not.toBe(origin.slug);
          expect(post.content).not.toBe(origin.content);
          // Some month names are identical across languages (e.g. novembre in IT/FR).
          // Exact locale-aware formatting is checked above; do not require distinct strings.
        }
      }
    }
  });

  it("keeps all 71 complete dossiers, including 29 paired translation works and full operative deliverables",()=>{
    expect(DEEP_PORTFOLIO_ITEMS).toHaveLength(71);
    expect(TRANSLATION_DEEP_CASES).toHaveLength(29);
    expect(OPERATIONAL_DEEP_CASES).toHaveLength(42);
    const ids=DEEP_PORTFOLIO_ITEMS.map(e=>e.item.id);
    expect(new Set(ids).size).toBe(ids.length);
    for(const direction of DIRECTIONS)
      expect(TRANSLATION_DEEP_CASES.filter(x=>x.direction===direction).length).toBeGreaterThanOrEqual(3);
    for(const item of TRANSLATION_DEEP_CASES) {
      expect(item.source.length,item.id).toBeGreaterThanOrEqual(4);
      expect(item.target.length,item.id).toBe(item.source.length);
      expect(words(item.source.join(" ")),item.id+"/original").toBeGreaterThanOrEqual(200);
      expect(words(item.target.join(" ")),item.id+"/target").toBeGreaterThanOrEqual(200);
      expect(figures(item.source.join(" ")),item.id+"/numbers").toEqual(figures(item.target.join(" ")));
      for(let j=0;j<item.source.length;j++) {
        expect(item.source[j].trim().length,item.id+"/source").toBeGreaterThan(110);
        expect(item.target[j].trim().length,item.id+"/target").toBeGreaterThan(110);
        expect(item.source[j]).not.toBe(item.target[j]);
      }
      expect(item.terminology.length,item.id).toBeGreaterThanOrEqual(2);
      for(const lang of LANGS) {
        expect(item.title[lang].length).toBeGreaterThan(15);
        expect(item.context[lang].length).toBeGreaterThan(45);
        expect(item.method[lang].length).toBeGreaterThan(30);
        expect(item.review[lang].length).toBeGreaterThan(35);
      }
    }
    for(const item of OPERATIONAL_DEEP_CASES){
      expect(item.artifacts.length,item.id).toBeGreaterThanOrEqual(3);
      expect(item.artifacts.reduce((sum,a)=>sum+words(a.content),0),item.id).toBeGreaterThanOrEqual(550);
    }
  });

  it("offers multiple complete linked dossiers for every professional service, with localisation separate from translation",()=>{
    expect(PORTFOLIO_SERVICE_TRACKS).toHaveLength(17);
    expect(new Set(PORTFOLIO_SERVICE_TRACKS.map(g=>g.id)).size).toBe(17);
    for(const group of PORTFOLIO_SERVICE_TRACKS){
      expect(group.ids.length,group.id).toBeGreaterThanOrEqual(3);
      expect(new Set(group.ids).size,group.id).toBe(group.ids.length);
      for(const id of group.ids) expect(getDeepPortfolioItem(id),group.id+"/"+id).toBeDefined();
      for(const lang of LANGS){
        expect(group.title[lang].length).toBeGreaterThan(10);
        expect(group.description[lang].length).toBeGreaterThan(30);
      }
    }
    expect(PORTFOLIO_SERVICE_TRACKS.find(g=>g.id==="localisation")?.ids.length).toBeGreaterThanOrEqual(3);
    expect(PORTFOLIO_SERVICE_TRACKS.find(g=>g.id==="translations")?.ids.length).toBeGreaterThanOrEqual(3);
    expect(TRANSLATION_SAMPLES_MASTER).toHaveLength(6);
    expect(TRANSLATION_SAMPLES_MASTER.some(c=>c.domain.it.includes("medico-scientifica"))).toBe(true);
  });
});
