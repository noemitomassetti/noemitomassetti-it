import {describe,expect,it} from "vitest";
import {DEEP_PORTFOLIO_ITEMS,getDeepPortfolioPath} from "./portfolioDeepCatalog";
import {PORTFOLIO_DOCUMENTS} from "./portfolioData";
import {getPortfolioDocumentPath} from "./portfolioDocumentPaths";
import {DOCUMENT_PREVIEWS,DOCUMENT_TEXT} from "./portfolioDocumentContent";
import {RESULT_ARTIFACT,getPortfolioTitle} from "./portfolioPresentation";
import {tableRows,csvExport,pdfExport,docxExport,xlsxExport} from "./portfolioArtifactExport";
import type { Language } from "./i18n/types";
const locales:Language[]=["it","en","fr","es"];
describe("portfolio inventory",()=>{
 it("takes every work to a unique path in all four languages",()=>{
  const paths:string[]=[];
  for(const entry of DEEP_PORTFOLIO_ITEMS){
   for(const lang of locales){expect(getPortfolioTitle(entry.item.id,entry.item.title,lang)).toBeTruthy();paths.push(getDeepPortfolioPath(entry.item.id,lang));}
   if(entry.kind==="operations"){expect(entry.item.artifacts[RESULT_ARTIFACT[entry.item.id]]?.content).toBeTruthy();for(const art of entry.item.artifacts)for(const lang of locales)expect(art.title[lang]).toBeTruthy();}
   else {expect(entry.item.source.length).toBeGreaterThan(0);expect(entry.item.target.length).toBeGreaterThan(0);}
  }
  for(const doc of PORTFOLIO_DOCUMENTS){expect(DOCUMENT_PREVIEWS[doc.num]).toBeTruthy();expect(DOCUMENT_TEXT[doc.num]).toBeTruthy();for(const lang of locales){expect(doc.title[lang]).toBeTruthy();paths.push(getPortfolioDocumentPath(doc.num,lang));}}
  expect(new Set(paths).size).toBe(paths.length);
  expect(paths.length).toBe((DEEP_PORTFOLIO_ITEMS.length+PORTFOLIO_DOCUMENTS.length)*4);
 });
 it("provides substantive deliverables and explanations for every operational sample",()=>{
  for(const entry of DEEP_PORTFOLIO_ITEMS){
   if(entry.kind!=="operations")continue;
   expect(entry.item.artifacts.length).toBeGreaterThan(0);
   for(const artifact of entry.item.artifacts){
    expect(artifact.content.trim().length).toBeGreaterThan(30);
    for(const lang of locales)expect(artifact.explanation[lang]?.trim()).toBeTruthy();
   }
  }
 });
});
describe("document exports",()=>{
 it("creates genuine PDF and Office ZIP containers and escapes CSV formulas",()=>{
  const content="ID | Description | Status\n1 | Épreuve | =1+1\n2 | Atención | OK";
  const decoder=new TextDecoder();
  expect(decoder.decode(pdfExport("Test",content).slice(0,8))).toBe("%PDF-1.4");
  expect(Array.from(docxExport("Test",content).slice(0,4))).toEqual([80,75,3,4]);
  const rows=tableRows(content);expect(rows.length).toBe(3);
  expect(Array.from(xlsxExport(rows).slice(0,4))).toEqual([80,75,3,4]);
  expect(csvExport(rows)).toContain('"\'=1+1"');
 });
});
