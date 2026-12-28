import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Search, BookOpen, FileText, Languages, Briefcase, MessageSquare, Globe, PenTool, ChevronDown } from "lucide-react";
import { Layout } from "@/components/Layout";
import { PortfolioDeepShowcase } from "@/components/PortfolioDeepShowcase";
import { useSEO } from "@/hooks/useSEO";
import { getLanguageFromPath, getLocalizedPath } from "@/lib/i18n/routes";
import { getPortfolioDocumentPath } from "@/lib/portfolioDocumentPaths";
import { WORKS, WORK_AREAS, WORK_KINDS, L, type WorkArea } from "@/lib/portfolioWorks";

const featured=["22","13","11","07","10","21"];
const icons={backoffice:Briefcase,translation:Languages,customer:MessageSquare,research:Search,writing:PenTool,web:Globe};
const labels={
 title:L("Il lavoro, nella sua forma completa.","The work, in its complete form.","Le travail, dans sa forme complète.","El trabajo, en su forma completa."),
 intro:L("Traduzioni integrali, ricerche documentate, strumenti operativi e contenuti per il mio sito. Consulta i materiali, valuta il metodo e scarica ciò che ti interessa.","Complete translations, documented research, operational tools and content for my website. Read the materials, assess the approach and download what interests you.","Traductions intégrales, recherches documentées, outils opérationnels et contenus pour mon site. Consultez les documents, évaluez la méthode et téléchargez ceux qui vous intéressent.","Traducciones íntegras, investigaciones documentadas, herramientas operativas y contenidos para mi sitio. Consulta los materiales, evalúa el método y descarga lo que te interese."),
 all:L("Tutti i lavori","All works","Tous les travaux","Todos los trabajos"),
 search:L("Cerca nel portfolio","Search the portfolio","Rechercher dans le portfolio","Buscar en el portfolio"),
 placeholder:L("Traduzione, email, ricerca…","Translation, email, research…","Traduction, courriel, recherche…","Traducción, correo, investigación…"),
 browse:L("Esplora per servizio","Browse by service","Explorer par prestation","Explorar por servicio"),
 count:L("lavori disponibili","works available","travaux disponibles","trabajos disponibles"),
 full:L("Documenti integrali","Complete documents","Documents intégraux","Documentos íntegros"),
 languages:L("4 lingue di lettura","4 reading languages","4 langues de lecture","4 idiomas de lectura"),
 open:L("Consulta il lavoro","Read the work","Consulter le travail","Consultar el trabajo"),
 sections:L("sezioni","sections","sections","secciones"),
 source:L("Fonti consultabili","Viewable sources","Sources consultables","Fuentes consultables"),
 csv:L("Tabelle scaricabili","Downloadable tables","Tableaux téléchargeables","Tablas descargables"),
 empty:L("Nessun lavoro corrisponde alla ricerca.","No works match your search.","Aucun travail ne correspond à la recherche.","No hay trabajos que coincidan."),
 more:L("Visualizza tutti i lavori","View all works","Voir tous les travaux","Ver todos los trabajos"),
 notice:L("I lavori indipendenti riguardano il sito personale, fonti pubbliche o strumenti da utilizzare in contesti operativi. Non sono presentati come incarichi commissionati da clienti.","Independent work covers my personal site, public sources or tools for practical use. It is not presented as commissioned client work.","Les travaux indépendants concernent mon site, des sources publiques ou des outils opérationnels. Ils ne sont pas présentés comme des missions commandées par des clients.","Los trabajos independientes se refieren a mi sitio, fuentes públicas o herramientas operativas. No se presentan como encargos de clientes."),
 archive:L("Approfondimenti tecnici e dossier complementari","Technical notes and supplementary dossiers","Approfondissements techniques et dossiers complémentaires","Análisis técnicos y dosieres complementarios"),
 quote:L("Hai un progetto da sviluppare?","Have a project in mind?","Vous avez un projet à développer ?","¿Tienes un proyecto en mente?"),
 quoteBody:L("Definiamo insieme attività, lingue, materiali e obiettivi.","Let's agree on tasks, languages, materials and goals.","Définissons ensemble les tâches, les langues, les documents et les objectifs.","Definamos tareas, idiomas, materiales y objetivos."),
 cta:L("Richiedi un preventivo","Request a quote","Demander un devis","Solicitar presupuesto"),
};
const norm=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
export default function Portfolio(){
 const location=useLocation();const lang=getLanguageFromPath(location.pathname);
 const [area,setArea]=useState<WorkArea|"all">("all"),[query,setQuery]=useState(""),[expanded,setExpanded]=useState(false);
 const ordered=useMemo(()=>[...WORKS].sort((a,b)=>(featured.includes(a.num)?featured.indexOf(a.num):99)-(featured.includes(b.num)?featured.indexOf(b.num):99)),[]);
 const found=ordered.filter(w=>(area==="all"||area===w.area)&&norm([w.title[lang],w.summary[lang],WORK_AREAS[w.area][lang],...w.sections.map(x=>x.title[lang])].join(" ")).includes(norm(query.trim())));
 const shown=area!=="all"||query.trim()||expanded?found:found.slice(0,6);
 useSEO({title:labels.full[lang]+" · Portfolio | Noemi Tomassetti",description:labels.intro[lang],currentLang:lang,pageKey:"portfolio"});
 return <Layout lang={lang}>
 <section className="nt-hero border-b border-border/50"><div className="container max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-20">
 <p className="nt-kicker mb-5">Portfolio · Noemi Tomassetti</p>
 <h1 className="nt-display max-w-4xl">{labels.title[lang]}</h1>
 <p className="max-w-3xl text-lg md:text-xl text-foreground/85 mt-7 leading-relaxed">{labels.intro[lang]}</p>
 <div className="flex flex-wrap gap-x-8 gap-y-3 items-center mt-8 text-sm text-foreground/90"><span className="flex gap-2 items-center"><BookOpen size={18}/>{WORKS.length} {labels.full[lang].toLowerCase()}</span><span className="flex gap-2 items-center"><Languages size={18}/>{labels.languages[lang]}</span><span className="flex gap-2 items-center"><FileText size={18}/>HTML · PDF · CSV</span></div>
 </div></section>
 <section id="portfolio-document-library" className="container max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-16 scroll-mt-24">
 <h2 className="nt-editorial-heading text-3xl md:text-4xl mb-5">{labels.browse[lang]}</h2>
 <div className="flex flex-wrap gap-2 mb-7" role="group" aria-label={labels.browse[lang]}>
 {(["all",...Object.keys(WORK_AREAS)] as (WorkArea|"all")[]).map(a=><button type="button" key={a} onClick={()=>{setArea(a);setExpanded(false)}} aria-pressed={a===area} className={"rounded-full px-4 py-2.5 text-sm font-medium border transition-colors min-h-11 "+(a===area?"nt-primary-cta":"border-border hover:border-primary")}>{a==="all"?labels.all[lang]:WORK_AREAS[a][lang]}</button>)}
 </div>
 <label htmlFor="works-search" className="block text-sm font-semibold mb-2">{labels.search[lang]}</label><div className="relative max-w-xl mb-6"><Search className="absolute left-4 top-3.5 text-muted-foreground" size={19}/><input id="works-search" value={query} onChange={e=>setQuery(e.target.value)} type="search" placeholder={labels.placeholder[lang]} className="w-full py-3 pl-12 pr-4 border border-border rounded-lg bg-card"/></div>
 <p className="text-sm text-muted-foreground mb-5" role="status">{shown.length} / {found.length} {labels.count[lang]}</p>
 <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
 {shown.map(w=>{const Icon=icons[w.area];return <article key={w.num} className="nt-work-card border border-border rounded-xl p-4 flex flex-col">
 <Link to={getPortfolioDocumentPath(w.num,lang)} className="nt-work-preview flex flex-col justify-between p-5 gap-4" aria-label={labels.open[lang]+": "+w.title[lang]}><div className="flex justify-between items-center"><Icon size={28}/><ArrowUpRight size={20}/></div><div><p className="text-xs font-semibold tracking-wide uppercase">{WORK_AREAS[w.area][lang]}</p><p className="text-sm mt-2">{w.sections.length} {labels.sections[lang]}{w.sections.some(s=>s.csv)?" · CSV":""}</p></div></Link>
 <div className="pt-5 px-1 flex flex-col flex-1"><p className="text-xs font-medium text-primary mb-2">{WORK_KINDS[w.kind][lang]}</p><h3 className="font-semibold text-xl leading-snug mb-3">{w.title[lang]}</h3><p className="text-sm leading-relaxed text-foreground/80 mb-4">{w.summary[lang]}</p><div className="text-xs muted text-foreground/70 mb-4 mt-auto flex flex-wrap gap-x-3 gap-y-1"><span>IT · EN · FR · ES</span>{w.sources?.length?<span>{labels.source[lang]}</span>:null}{w.sections.some(s=>s.csv)&&<span>{labels.csv[lang]}</span>}</div><Link className="border-t border-border pt-4 pb-1 flex items-center justify-between gap-2 text-sm text-primary font-semibold hover:underline" to={getPortfolioDocumentPath(w.num,lang)}>{labels.open[lang]}<ArrowRight size={17}/></Link></div>
 </article>})}
 </div>
 {!shown.length&&<p className="py-8">{labels.empty[lang]}</p>}
 {shown.length<found.length&&<button type="button" onClick={()=>setExpanded(true)} className="nt-outline-cta rounded-lg border px-6 py-3 font-semibold mt-8 flex items-center gap-2 mx-auto">{labels.more[lang]}<ChevronDown size={18}/></button>}
 <p className="mt-8 text-sm max-w-3xl text-foreground/75 leading-relaxed">{labels.notice[lang]}</p>
 </section>
 <details id="portfolio-legacy-cases" className="container max-w-6xl mx-auto px-5 md:px-8 mb-12 group scroll-mt-24" open={location.hash==="#portfolio-complete-dossiers"||location.hash==="#portfolio-legacy-cases"?true:undefined}><summary className="cursor-pointer rounded-xl border border-border bg-card p-5 text-lg font-semibold flex items-center justify-between gap-4">{labels.archive[lang]}<ChevronDown className="group-open:rotate-180 transition-transform shrink-0" size={20}/></summary><PortfolioDeepShowcase lang={lang} dossiersOnly/></details>
 <section className="nt-service-ribbon"><div className="container max-w-6xl mx-auto px-5 md:px-8 py-10 md:py-14 flex flex-wrap justify-between gap-6 items-center"><div><h2 className="nt-editorial-heading text-3xl mb-3">{labels.quote[lang]}</h2><p>{labels.quoteBody[lang]}</p></div><Link className="nt-primary-cta rounded-lg px-6 py-4 font-semibold flex gap-2 items-center" to={getLocalizedPath("contact",lang)}>{labels.cta[lang]}<ArrowRight size={18}/></Link></div></section>
 </Layout>
}
