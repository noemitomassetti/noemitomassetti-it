import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, BriefcaseBusiness, MessageSquare, Languages, Search, PenTool, Globe, FileText } from "lucide-react";
import type { Language } from "@/lib/i18n/types";
import { DEEP_PORTFOLIO_ITEMS, getDeepPortfolioPath } from "@/lib/portfolioDeepCatalog";
import { getPortfolioTitle, RESULT_ARTIFACT, PROVENANCE } from "@/lib/portfolioPresentation";
import { DOCUMENT_PREVIEWS } from "@/lib/portfolioDocumentContent";
import { PORTFOLIO_DOCUMENTS } from "@/lib/portfolioData";
import { getPortfolioDocumentPath } from "@/lib/portfolioDocumentPaths";
import { DIRECTION_LABELS, type PublicTranslationDirection } from "@/lib/portfolioDeepTypes";

type Area = "backoffice" | "translation" | "customer" | "research" | "writing" | "web";
type Kind = "all" | "dossier" | "document";
type Entry = { id: string; area: Area; kind: Exclude<Kind,"all">; title: string; description: string; detail: string; href: string; keywords: string; direction?: PublicTranslationDirection; preview?: string; previewLanguage?: Language };
const CUSTOMER_IDS = new Set(["customer-care-escalations","international-client-italian-aftercare","existing-customer-multilingual-email-pack","order-entry-price-list","website-help-page-microcopy"]);
// Specialist and acquisition-oriented documents remain archived until an individual scope review.
const REVIEW_ONLY_DOCUMENTS = new Set(["02","03","05","08"]);
const DOCUMENT_DIRECTIONS:Record<string,PublicTranslationDirection>={"01":"EN-IT","04":"EN-IT","16":"EN-IT","17":"FR-IT","18":"ES-IT","21":"EN-IT","22":"EN-IT"};
const AREAS:Area[] = ["translation","backoffice","customer"];
const macroArea=(area:Area):Area=>area==="research"||area==="web"?"backoffice":area==="writing"?"translation":area;
const icons = {backoffice:BriefcaseBusiness,translation:Languages,customer:MessageSquare,research:Search,writing:PenTool,web:Globe};
const labels:Record<Area,Record<Language,string>> = {
  backoffice:{it:"Segreteria da remoto e back office",en:"Remote secretarial & back-office support",fr:"Secrétariat à distance et back-office",es:"Secretaría a distancia y back office"},
  translation:{it:"Servizi linguistici",en:"Language services",fr:"Services linguistiques",es:"Servicios lingüísticos"},
  customer:{it:"Customer care ed e-commerce",en:"Customer care & e-commerce",fr:"Assistance client et e-commerce",es:"Atención al cliente y comercio electrónico"},
  research:{it:"Ricerca documentale",en:"Desk research",fr:"Recherche documentaire",es:"Investigación documental"},
  writing:{it:"Scrittura e revisione",en:"Writing & editing",fr:"Rédaction et révision",es:"Redacción y revisión"},
  web:{it:"Contenuti per il web",en:"Website content",fr:"Contenus web",es:"Contenidos web"},
};
const descriptions:Record<Area,Record<Language,string>> = {
  backoffice:{it:"Agenda, documenti, dati, procedure e archivi",en:"Scheduling, documents, data, procedures and archives",fr:"Agendas, documents, données, procédures et archives",es:"Agenda, documentos, datos, procedimientos y archivos"},
  translation:{it:"Traduzione, localizzazione e revisione · IT ↔ EN, FR, ES",en:"Translation, localisation and editing · IT ↔ EN, FR, ES",fr:"Traduction, localisation et révision · IT ↔ EN, FR, ES",es:"Traducción, localización y revisión · IT ↔ EN, FR, ES"},
  customer:{it:"Email, ticket, ordini e cataloghi",en:"Email, tickets, orders and catalogues",fr:"Courriels, tickets, commandes et catalogues",es:"Correos, tickets, pedidos y catálogos"},
  research:{it:"Fonti, confronti e decisioni documentate",en:"Sources, comparisons and traceable decisions",fr:"Sources, comparaisons et décisions traçables",es:"Fuentes, comparaciones y decisiones documentadas"},
  writing:{it:"Testi prima/dopo, cataloghi e correzioni",en:"Before/after text, catalogues and proofreading",fr:"Avant/après, catalogues et corrections",es:"Antes/después, catálogos y corrección"},
  web:{it:"Pagine, FAQ e microcopy",en:"Pages, FAQs and microcopy",fr:"Pages, FAQ et microtextes",es:"Páginas, FAQ y microcopy"},
};
const copy={
 it:{title:"Scegli il servizio ed esplora i lavori",all:"Tutti",search:"Cerca un elaborato",hint:"Es. listino, francese, email, FAQ",dossier:"Dossier",document:"Documento",both:"Tutti i lavori",dossiers:"Dossier approfonditi",documents:"Documenti",read:"Consulta l’elaborato",featured:"Lavori in evidenza",results:"Elaborati visualizzati",more:"Mostra tutti gli elaborati",less:"Torna alla selezione",empty:"Nessun elaborato corrisponde. Prova un altro termine o azzera i filtri.",reset:"Azzera filtri",directions:"Direzione di traduzione",notice:"I dossier includono scenario, metodo, elaborati e controlli. I documenti presentano ulteriori esempi; alcuni sono in italiano."},
 en:{title:"Explore work by service",all:"All",search:"Find a work sample",hint:"E.g. price list, French, email, FAQ",dossier:"Dossier",document:"Document",both:"All work",dossiers:"In-depth dossiers",documents:"Documents",read:"View work sample",featured:"Featured work",results:"Samples shown",more:"Show all work samples",less:"Back to selection",empty:"No matching samples. Try another term or reset filters.",reset:"Reset filters",directions:"Translation direction",notice:"Dossiers include scenario, method, deliverables and checks. Documents provide further examples; some are in Italian."},
 fr:{title:"Découvrez les travaux par prestation",all:"Tous",search:"Rechercher un exemple",hint:"Ex. tarif, italien, courriel, FAQ",dossier:"Dossier",document:"Document",both:"Tous les travaux",dossiers:"Dossiers détaillés",documents:"Documents",read:"Consulter l’exemple",featured:"Travaux à découvrir",results:"Exemples affichés",more:"Voir tous les exemples",less:"Revenir à la sélection",empty:"Aucun résultat. Essayez un autre terme ou réinitialisez les filtres.",reset:"Réinitialiser les filtres",directions:"Sens de traduction",notice:"Les dossiers incluent scénario, méthode, livrables et contrôles. Les documents complètent ces exemples ; certains sont en italien."},
 es:{title:"Explora los trabajos por servicio",all:"Todos",search:"Buscar un trabajo",hint:"Ej. tarifa, francés, correo, FAQ",dossier:"Dosier",document:"Documento",both:"Todos los trabajos",dossiers:"Dosieres detallados",documents:"Documentos",read:"Consultar el trabajo",featured:"Trabajos destacados",results:"Trabajos mostrados",more:"Mostrar todos los trabajos",less:"Volver a la selección",empty:"No hay resultados. Prueba otro término o restablece los filtros.",reset:"Restablecer filtros",directions:"Dirección de traducción",notice:"Los dosieres incluyen escenario, método, entregables y controles. Los documentos ofrecen más ejemplos; algunos están en italiano."}
} satisfies Record<Language,Record<string,string>>;
function WorkPreview({value,language}:{value:string;language:Language}){
 const lines=value.split("\n").filter(Boolean);
 const header=lines.findIndex((line,i)=>line.split("|").length>=3&&lines[i+1]?.split("|").length===line.split("|").length);
 if(header>=0){const cols=lines[header].split("|").map(x=>x.trim());const indices=cols.length>4?[0,3,5].filter(i=>i<cols.length):cols.map((_,i)=>i);return <div lang={language} className="overflow-hidden rounded-md bg-[#f5f3ed] text-[#24352e] p-2 mb-3 min-h-[112px]"><table className="w-full text-[11px] leading-snug table-fixed"><thead><tr>{indices.map(i=><th key={i} scope="col" className="text-left border-b border-[#aab6ae] p-1">{cols[i]}</th>)}</tr></thead><tbody>{lines.slice(header+1,header+4).map((line,j)=><tr key={j}>{indices.map(i=><td key={i} className="border-b border-[#d9ded9] p-1 break-words">{line.split("|")[i]?.trim()}</td>)}</tr>)}</tbody></table></div>}
 return <div lang={language} className="mb-3 rounded-md bg-[#f5f3ed] text-[#24352e] p-3 text-sm leading-relaxed whitespace-pre-wrap min-h-[112px]"><div className="line-clamp-5">{value.slice(0,420)}</div></div>;
}

const FEATURED = ["inbox-calendar-triage","en-it-digital-onboarding","customer-care-escalations","catalogue-price-list-proofreading","website-help-page-microcopy"];
const DIRECTIONS:PublicTranslationDirection[]=["EN-IT","FR-IT","ES-IT","IT-EN","IT-FR","IT-ES"];
const norm=(value:string)=>value.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\p{L}\p{N}]+/gu," ").replace(/\s+/g," ").toLocaleLowerCase().trim();
// Short acronyms (e.g. NDA, CRM) must match whole words, not fragments of "agenda".
const tokens=(value:string)=>norm(value).split(" ").filter(Boolean);
const queryDirection=(value:string):PublicTranslationDirection|undefined=>{
 const match=value.trim().toUpperCase().match(/^(IT|EN|FR|ES)\s*(?:→|->|–|—|-)\s*(IT|EN|FR|ES)$/);
 const key=match?match[1]+"-"+match[2]:"";
 return DIRECTIONS.find(direction=>direction===key);
};
const matches=(word:string, value:string)=>tokens(value).some(token=>word.length<=3?token===word:token.startsWith(word));
const score=(entry:Entry,query:string)=>tokens(query).reduce((sum,word)=>sum+(matches(word,entry.title)?5:matches(word,entry.detail+" "+entry.description)?2:0),0);
const languageKeywords:Record<string,string>={EN:"inglese english anglais inglés",IT:"italiano italian italien",FR:"francese french français francés",ES:"spagnolo spanish espagnol español"};
const control="min-h-11 rounded-lg border px-3 py-2 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors";
const active=(value:boolean)=>value?"bg-primary text-primary-foreground border-primary":"bg-card text-foreground border-border hover:border-primary";

export function PortfolioDeepShowcase({lang}:{lang:Language}) {
 const [area,setArea]=useState<Area|"all">("all");
 const [kind,setKind]=useState<Kind>("all");
 const [direction,setDirection]=useState<PublicTranslationDirection|"all">("all");
 const [query,setQuery]=useState("");
 const [showAll,setShowAll]=useState(false);
 const t=copy[lang];
 const entries=useMemo<Entry[]>(()=>[
  ...DEEP_PORTFOLIO_ITEMS.map(entry=>{
    if(entry.kind==="translation"){
      const x=entry.item;
      return {id:x.id,area:"translation" as const,kind:"dossier" as const,title:getPortfolioTitle(x.id,x.title,lang),description:x.context[lang],detail:DIRECTION_LABELS[x.direction]+" · "+x.domain[lang],href:getDeepPortfolioPath(x.id,lang),direction:x.direction,preview:x.target[0],previewLanguage:x.direction.split("-")[1].toLowerCase() as Language,keywords:[x.id,x.direction,...x.direction.split("-").map(code=>languageKeywords[code]),x.title[lang],x.domain[lang],x.context[lang],x.output[lang],...x.target,...x.source,...x.terminology.map(term=>term.source+" "+term.target)].join(" ")};
    }
    const x=entry.item;
    return {id:x.id,area:CUSTOMER_IDS.has(x.id)?"customer" as const:x.category,kind:"dossier" as const,title:getPortfolioTitle(x.id,x.title,lang),description:x.scenario[lang],detail:x.artifacts[RESULT_ARTIFACT[x.id]??0]?.title[lang]??x.service[lang],preview:(x.artifacts[RESULT_ARTIFACT[x.id]??0]??x.artifacts[0])?.content,previewLanguage:(x.artifacts[RESULT_ARTIFACT[x.id]??0]??x.artifacts[0])?.language??"it",href:getDeepPortfolioPath(x.id,lang),keywords:[x.id,x.title[lang],x.service[lang],x.scenario[lang],x.handoff[lang],...x.artifacts.flatMap(a=>[a.title[lang],a.content])].join(" ")};
  }),
  ...PORTFOLIO_DOCUMENTS.filter(doc=>!REVIEW_ONLY_DOCUMENTS.has(doc.num)).map(doc=>({id:"doc-"+doc.num,area:["11","13","19"].includes(doc.num)?"customer" as const:doc.num==="21"||doc.num==="06"?"translation" as const:doc.category,kind:"document" as const,title:doc.title[lang],description:doc.subtitle[lang],detail:doc.subtitle[lang],preview:DOCUMENT_PREVIEWS[doc.num],previewLanguage:"it" as const,direction:DOCUMENT_DIRECTIONS[doc.num],href:getPortfolioDocumentPath(doc.num,lang),keywords:[doc.num,doc.title[lang],doc.subtitle[lang]].join(" ")}))
 ],[lang,t.document]);
 const visible=useMemo(()=>entries.filter(entry=>
  !/\b(seo|sem|telemarketing|lead generation|prospecting|prospection|prospecci[oó]n)\b/i.test(entry.title+" "+entry.description+" "+entry.detail) &&
  (area==="all"||area===macroArea(entry.area)) && (kind==="all"||kind===entry.kind) &&
  (direction==="all"||direction===entry.direction) &&
  (queryDirection(query) ? entry.direction===queryDirection(query) : tokens(query).every(word=>matches(word,[entry.keywords,labels[macroArea(entry.area)][lang],descriptions[entry.area][lang]].join(" "))))
 ).sort((a,b)=>query.trim()?score(b,query)-score(a,query):0),[area,kind,direction,query,entries,lang]);
 const selected=area==="all"&&kind==="all"&&direction==="all"&&!query.trim()&&!showAll;
 const shown=selected?FEATURED.map(id=>id==="en-it-digital-onboarding"?(lang==="fr"?"fr-it-handmade-product":lang==="es"?"es-it-existing-customer":id):id).flatMap(id=>visible.filter(x=>x.id===id)):visible;
 const reset=()=>{setArea("all");setKind("all");setDirection("all");setQuery("");setShowAll(false);};
 const choose=(a:Area|"all")=>{setArea(a);setDirection("all");setShowAll(false);};
 return <section id="portfolio-complete-dossiers" aria-labelledby="dossier-heading" className="scroll-mt-24 py-6 md:py-8 border-b border-border/60 bg-background">
  <div className="container max-w-6xl mx-auto px-4 md:px-6">
   <h2 id="dossier-heading" className="text-lg font-semibold text-primary mb-3">{t.title}</h2>
   
   <div id="portfolio-category-filters" role="group" aria-label={t.title} className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5">
     {AREAS.map(a=>{const Icon=icons[a];return <button key={a} type="button" aria-pressed={a===area} aria-controls="dossier-results" onClick={()=>{choose(a);setKind("all");setQuery("");}} className={"min-h-24 text-left rounded-lg border p-4 flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary "+active(a===area)}>
       <Icon className="w-5 h-5 mt-1 shrink-0" aria-hidden="true"/><span className="flex-1"><span className="block font-semibold leading-snug">{labels[a][lang]}</span><span className="block mt-1 text-sm leading-snug">{descriptions[a][lang]}</span></span>
     </button>;})}
   </div>
   <details open className="mb-5 rounded-lg border border-border p-3"><summary className="cursor-pointer font-medium text-sm">{({it:"Ricerca e filtri avanzati",en:"Search and advanced filters",fr:"Recherche et filtres avancés",es:"Búsqueda y filtros avanzados"})[lang]}</summary><div className="flex flex-col sm:flex-row gap-3 my-4">
     <label className="flex-1 text-sm font-medium">{t.search}<input type="search" value={query} onChange={e=>{setQuery(e.target.value);setShowAll(false);}} placeholder={t.hint} className="mt-1 w-full min-h-11 rounded-lg border border-border bg-background px-3"/></label>
     {(area==="translation"||area==="all") && <label className="text-sm font-medium">{t.directions}<select className="block w-full mt-1 min-h-11 rounded-lg border border-border bg-background px-3" value={direction} onChange={e=>setDirection(e.target.value as PublicTranslationDirection|"all")}><option value="all">{t.all}</option>{DIRECTIONS.map(d=><option key={d} value={d}>{DIRECTION_LABELS[d]}</option>)}</select></label>}
     {(query||direction!=="all"||area!=="all"||kind!=="all")&&<button type="button" className={control+" self-end"} onClick={reset}>{t.reset}</button>}
   </div>
   <div role="group" aria-label={({it:"Tipo di elaborato",en:"Work sample type",fr:"Type de document",es:"Tipo de trabajo"})[lang]} className="flex flex-wrap gap-2 mb-4">{(["all","dossier","document"] as Kind[]).map(k=><button key={k} type="button" aria-pressed={kind===k} aria-controls="dossier-results" className={control+" "+active(kind===k)} onClick={()=>{setKind(k);setShowAll(false);}}>{k==="all"?t.both:k==="dossier"?t.dossiers:t.documents}</button>)}</div></details>
   <div className="flex gap-2 justify-between items-center flex-wrap mb-4"><h3 className="text-lg font-semibold">{selected?t.featured:(area==="all"?t.both:labels[area][lang])}</h3><p role="status" aria-live="polite" aria-atomic="true" className="text-sm text-muted-foreground">{t.results}: {shown.length} / {visible.length}</p></div>
   {area!=="all"&&<button type="button" onClick={reset} className="mb-4 text-sm text-primary underline">{t.all}</button>}
   {!shown.length&&<p className="p-5 rounded-xl border bg-card">{t.empty}</p>}
   <div id="dossier-results" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
     {shown.map(entry=><article key={entry.id} className="flex flex-col min-w-0 p-4 rounded-xl border border-border bg-card hover:border-primary/60 transition-colors">
      <div className="flex gap-2 items-center text-sm font-medium text-primary mb-3"><FileText size={17} aria-hidden="true"/>{labels[macroArea(entry.area)][lang]}</div>
      <h4 className="font-semibold text-lg leading-snug mb-2">{entry.title}</h4>
      <p className="text-sm text-foreground/80 leading-relaxed mb-3">{entry.detail}</p>
      {entry.kind==="dossier"&&<p className="text-xs text-muted-foreground mb-2">{({it:"Esempio dimostrativo indipendente",en:"Independent demonstration sample",fr:"Exemple de mise en situation indépendant",es:"Ejemplo demostrativo independiente"})[lang]}</p>}
      {entry.preview&&<><p className="text-xs font-medium text-muted-foreground mb-1">{({it:"Anteprima dell’elaborato",en:"Deliverable preview",fr:"Aperçu du livrable",es:"Vista previa del trabajo"})[lang]}</p><WorkPreview value={entry.preview} language={entry.previewLanguage??lang}/></>}
      <Link to={entry.href} aria-label={t.read+": "+entry.title} className="mt-auto border-t border-border pt-2 flex items-center justify-between gap-2 font-semibold text-primary min-h-11 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">{({it:"Vedi il lavoro",en:"View work",fr:"Voir le travail",es:"Ver trabajo"})[lang]}<ArrowUpRight size={17} aria-hidden="true"/></Link>
     </article>)}
   </div>
   {area==="all"&&kind==="all"&&direction==="all"&&!query.trim()&&<div className="mt-6"><button type="button" aria-expanded={showAll} aria-controls="dossier-results" onClick={()=>setShowAll(v=>!v)} className={control+" bg-primary text-primary-foreground border-primary"}>{showAll?t.less:t.more}</button></div>}
   <p className="mt-7 text-sm text-muted-foreground max-w-3xl">{PROVENANCE[lang]} {t.notice}</p>
  </div>
 </section>;
}

