import {describe,it,expect} from "vitest";
import {OPERATIONAL_DEEP_CASES,TRANSLATION_DEEP_CASES} from "../lib/portfolioDeepCatalog";
import {PORTFOLIO_CASES,PORTFOLIO_DOCUMENTS} from "../lib/portfolioData";
import {getBlogPosts} from "../lib/blogData";
import {getReviewedBlogAddition} from "../lib/blogEditorialReviewAddenda";
import {itLocale} from "../lib/i18n/locales/it";
import {enLocale} from "../lib/i18n/locales/en";
import {frLocale} from "../lib/i18n/locales/fr";
import {esLocale} from "../lib/i18n/locales/es";
import {readFileSync} from "node:fs";
const LANGS=["it","en","fr","es"] as const;
describe("Editorial cohesion of the multilingual portfolio",()=>{
 it("keeps all complete dossiers and archive work samples intact",()=>{
  expect(OPERATIONAL_DEEP_CASES).toHaveLength(42);
  expect(TRANSLATION_DEEP_CASES).toHaveLength(29);
  expect(PORTFOLIO_CASES).toHaveLength(18);
  expect(PORTFOLIO_DOCUMENTS).toHaveLength(22);
  for(const c of OPERATIONAL_DEEP_CASES)for(const lang of LANGS)
   for(const prop of ["title","scenario","objective","inputs","limits","handoff"] as const)
    expect(c[prop][lang].length,c.id+"/"+lang+"/"+prop).toBeGreaterThan(18);
  for(const lang of LANGS)expect(getBlogPosts(lang).filter(x=>x.published!==false)).toHaveLength(16);
 });
 it("uses natural scenario introductions without redundant illustrative adjectives",()=>{
  for(const c of OPERATIONAL_DEEP_CASES){
   expect(c.scenario.it,c.id+"/it").not.toMatch(/nel caso dimostrativo|di esempio|descritt[ao] nel caso|un'azienda dimostrativa|artigiano dimostrativo/i);
   expect(c.scenario.en,c.id+"/en").not.toMatch(/\billustrative\b/i);
   expect(c.scenario.fr,c.id+"/fr").not.toMatch(/\billustrati(?:f|ve)\b/i);
   expect(c.scenario.es,c.id+"/es").not.toMatch(/\bde ejemplo\b/i);
  }
 });
 it("consistently calls the female professional the female owner in the two handover samples",()=>{
  for(const id of ["digital-tools-request-workflow","inbox-handover-cover-full"]){
   const c=OPERATIONAL_DEEP_CASES.find(x=>x.id===id)!;
   expect(c.scenario.it).toMatch(/Una professionista/);
   const all=[c.scenario.it,c.objective.it,c.inputs.it,c.handoff.it,c.limits.it,
    ...c.workflow.map(x=>x.it),...c.qualityChecks.map(x=>x.it),...c.artifacts.map(x=>x.content)].join(" ");
   expect(all,id).not.toMatch(/\b(?:il|al|del|dal) titolare\b|\bper il titolare\b/i);
   expect(all,id).toMatch(/\b(?:alla|della|per la) titolare\b/i);
  }
 });
 it("does not contradict Spanish refund rights in customer care examples",()=>{
  const text=OPERATIONAL_DEEP_CASES.find(x=>x.id==="customer-care-escalations")!.scenario.es;
  expect(text).toMatch(/políticas aprobadas/);
  expect(text).not.toMatch(/sin añadir datos sin confirmar/);
 });
 it("detects duplicated words across substantive content without altering intentionally flawed BEFORE samples",()=>{
  const corpus: unknown[] = [...OPERATIONAL_DEEP_CASES,...TRANSLATION_DEEP_CASES,...PORTFOLIO_CASES,...PORTFOLIO_DOCUMENTS,
   ...LANGS.flatMap(lang=>getBlogPosts(lang).map(p=>({...p,content:p.content+getReviewedBlogAddition(p.id,lang)}))),
   itLocale,enLocale,frLocale,esLocale];
  const duplicate=/(?<![\\p{L}])([\\p{L}]{3,})\\s+\\1(?![\\p{L}])/giu;
  const unexpected:string[]=[];
  let reviewed=0;
  function walk(value:unknown,path:string):void {
   if(typeof value==="string"){
    reviewed++;
    for(const match of value.matchAll(duplicate)){
     const token=match[0].toLocaleLowerCase().replace(/\\s+/g," ");
     const isAccessMatrix=token==="titolare titolare" && value.includes("MATRICE DI ACCESSO");
     const isBeforeCorrection=token==="chers chers" && value.includes("AVANT — BROUILLON À RÉVISER");
     if(!isAccessMatrix && !isBeforeCorrection)unexpected.push(path+" "+match[0]);
    }
   }else if(Array.isArray(value))value.forEach((v,i)=>walk(v,path+"["+i+"]"));
   else if(value && typeof value==="object")for(const [k,v] of Object.entries(value))walk(v,path+"."+k);
  }
  corpus.forEach((x,i)=>walk(x,String(i)));
  expect(reviewed).toBeGreaterThan(9000);
  expect(unexpected).toEqual([]);
 });
 it("keeps demonstrative portfolio language consistent in the assistant FAQ",()=>{
  const concierge=readFileSync("src/lib/concierge/intentRecognizer.ts","utf8");
  expect(concierge).not.toContain("données fictives");
  expect(concierge).toContain("données de démonstration");
 });

});