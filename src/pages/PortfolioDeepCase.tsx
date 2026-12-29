import { Link, useLocation, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, FileText, Globe2, ShieldCheck } from "lucide-react";
import { Layout } from "@/components/Layout";
import { useSEO } from "@/hooks/useSEO";
import { BASE_DOMAIN, getLanguageFromPath, getLocalizedPath } from "@/lib/i18n/routes";
import { DIRECTION_LABELS, TRANSLATION_SAMPLE_NOTICE } from "@/lib/portfolioDeepTypes";
import { OPERATIONAL_NOTICE } from "@/lib/portfolioOperationalTypes";
import { getDeepPortfolioItem, getDeepPortfolioPath } from "@/lib/portfolioDeepCatalog";
import type { Language } from "@/lib/i18n/types";

function csvContent(content:string){const rows=content.split("\n").filter(line=>line.split("|").length>=3);if(rows.length<2)return null;const width=rows[0].split("|").length;return "\uFEFF"+rows.filter(line=>line.split("|").length===width).map(line=>line.split("|").map(cell=>'"'+cell.trim().replace(/"/g,'""')+'"').join(";")).join("\r\n");}
const LANGS: Language[] = ["it", "en", "fr", "es"];
const labels = {
  it: { back:"Torna al portfolio", eyebrow:"Elaborato professionale", disclaimer:"Come interpretare l’esempio", context:"Contesto operativo", source:"Testo originale", target:"Traduzione", italianWorkNote:"Il documento è in italiano perché rappresenta un incarico di supporto rivolto a clienti italiani; l’analisi è disponibile nella lingua selezionata.", multilingualWorkNote:"In questo esempio i documenti sono presentati nella lingua indicata per ciascun elaborato; le spiegazioni sono disponibili nella lingua di navigazione.", method:"Metodo di lavoro e decisioni", glossary:"Scelte terminologiche a confronto", quality:"Controlli di qualità e limiti", output:"Elaborato e consegna", workflow:"Procedura operativa", inputs:"Materiali iniziali", objective:"Obiettivo del lavoro", artifacts:"Documenti di lavoro", limits:"Cosa non comprende il servizio", contact:"Richiedi un preventivo per un progetto simile", services:"Vedi tutti i servizi", note:"Nota operativa", missing:"Dossier non disponibile", authored:"Esempio originale, non commissionato", result:"Cosa riceverebbe il cliente" },
  en: { back:"Back to work samples", eyebrow:"Professional work", disclaimer:"How to interpret this example", context:"Scenario and business need", source:"Original source", target:"Translation", italianWorkNote:"The sample deliverable is in Italian because it illustrates work for Italian-speaking customers. The context and professional explanations are available in your selected language.", multilingualWorkNote:"This example includes actual sample deliverables in the language shown for each document; the explanations are available in your selected language.", method:"Working method and decisions", glossary:"Terminology and translation choices", quality:"Quality checks and limitations", output:"Deliverable and handover", workflow:"Operational workflow", inputs:"Starting materials", objective:"Objective", artifacts:"Work documents", limits:"What this service does not include", contact:"Request a quote for similar work", services:"Explore all services", note:"Work note", missing:"Dossier not found", authored:"Original sample, not commissioned", result:"What a client would receive" },
  fr: { back:"Retour au portfolio", eyebrow:"Travail professionnel", disclaimer:"Comment lire cet exemple", context:"Contexte et besoin", source:"Texte source", target:"Traduction", italianWorkNote:"Le document d’exemple est en italien car il illustre un travail destiné à des clients italiens. Les explications sont disponibles dans la langue sélectionnée.", multilingualWorkNote:"Cet exemple présente des livrables dans la langue indiquée pour chaque document ; les explications sont disponibles dans la langue de navigation.", method:"Méthode et décisions", glossary:"Terminologie et choix de traduction", quality:"Contrôles de qualité et limites", output:"Livrable et transmission", workflow:"Procédure opérationnelle", inputs:"Documents de départ", objective:"Objectif", artifacts:"Documents de travail", limits:"Ce que la prestation n’inclut pas", contact:"Demander un devis pour un projet similaire", services:"Voir les prestations", note:"Note de travail", missing:"Dossier indisponible", authored:"Exemple original, non commandé", result:"Ce que recevrait le client" },
  es: { back:"Volver al portfolio", eyebrow:"Trabajo profesional", disclaimer:"Cómo interpretar el ejemplo", context:"Contexto y necesidad", source:"Texto de origen", target:"Traducción", italianWorkNote:"El documento de muestra está en italiano porque representa tareas destinadas a clientes italianos. Las explicaciones están disponibles en el idioma elegido.", multilingualWorkNote:"Este ejemplo presenta documentos en el idioma indicado en cada uno; las explicaciones están disponibles en el idioma de navegación.", method:"Método y decisiones", glossary:"Terminología y decisiones", quality:"Controles de calidad y límites", output:"Entrega y resultado", workflow:"Proceso operativo", inputs:"Materiales iniciales", objective:"Objetivo", artifacts:"Documentos de trabajo", limits:"Qué no incluye el servicio", contact:"Solicitar presupuesto para un trabajo similar", services:"Ver los servicios", note:"Nota de trabajo", missing:"Dossier no disponible", authored:"Muestra original, no encargada", result:"Qué recibiría el cliente" }
} satisfies Record<Language,Record<string,string>>;
const CTA_HEADINGS:Record<Language,string>={it:"Hai un progetto simile?",en:"Working on something similar?",fr:"Vous avez un projet similaire ?",es:"¿Tienes un proyecto similar?"};
const OG_LOCALES:Record<Language,string>={it:"it_IT",en:"en_GB",fr:"fr_FR",es:"es_ES"};

// Keep source text intact; only pipe-delimited registers with an explicit header
// are presented as accessible tables. Prose and email drafts retain their paragraphs.
function ArtifactBody({content,language,title}:{content:string;language:Language;title:string}) {
  const lines=content.split("\n");
  const blocks: JSX.Element[]=[];
  const cells=(line:string)=>line.split("|").map(cell=>cell.trim());
  const isHeader=(line:string)=>/^(ID|SKU|Codice|Criterio|Blocco|Date|Data|Fecha|Code|Critère|Criterion|Código)\s*\|/i.test(line);
  let i=0;
  while(i<lines.length){
    const header=isHeader(lines[i])?cells(lines[i]):[];
    let end=i+1;
    if(header.length>2){
      while(end<lines.length&&lines[end].includes("|")&&cells(lines[end]).length===header.length)end++;
    }
    if(header.length>2&&end>i+1){
      const rows=lines.slice(i+1,end).map(cells);
      blocks.push(<div key={i} role="region" aria-label={title} tabIndex={0} className="overflow-auto max-h-[32rem] rounded-md border border-border focus-visible:outline focus-visible:outline-primary">
        <table className="w-full text-sm text-left border-collapse min-w-[36rem]"><caption className="sr-only">{title}</caption>
          <thead className="bg-secondary sticky top-0 z-10"><tr>{header.map((cell,j)=><th key={j} scope="col" className="px-2 py-2 align-top font-semibold border-b border-border">{cell}</th>)}</tr></thead>
          <tbody>{rows.map((row,j)=><tr key={j} className="even:bg-secondary/20">{row.map((cell,k)=>k===0?<th key={k} scope="row" className="px-2 py-2 border-b border-border/60 align-top font-medium">{cell}</th>:<td key={k} className="px-2 py-2 border-b border-border/60 align-top">{cell}</td>)}</tr>)}</tbody>
        </table>
      </div>);
      i=end;
    }else{
      const start=i++;
      while(i<lines.length&&!isHeader(lines[i]))i++;
      blocks.push(<p key={start} className="whitespace-pre-wrap break-words leading-relaxed">{lines.slice(start,i).join("\n")}</p>);
    }
  }
  return <div lang={language} className="min-w-0 text-sm sm:text-base leading-relaxed text-foreground bg-background border border-border/60 rounded-lg p-4 sm:p-5 space-y-4">{blocks}</div>;
}

export default function PortfolioDeepCase() {
  const { pathname } = useLocation();
  const lang = getLanguageFromPath(pathname);
  const { slug } = useParams<{slug:string}>();
  const entry = getDeepPortfolioItem(slug || "");
  const t=labels[lang];
  const title = entry?.item.title[lang] || t.missing;
  const subtitle = !entry ? "" : entry.kind === "translation" ? entry.item.domain[lang] : entry.item.service[lang];
  const path = entry ? getDeepPortfolioPath(entry.item.id,lang) : getLocalizedPath("portfolio",lang);
  const canonical=BASE_DOMAIN+path;
  const alternates=entry?[
    ...LANGS.map(l=>({hrefLang:l,href:BASE_DOMAIN+getDeepPortfolioPath(entry.item.id,l)})),
    {hrefLang:"x-default",href:BASE_DOMAIN+getDeepPortfolioPath(entry.item.id,"en")}
  ]:[];
  useSEO({
    title: title + " | Noemi Tomassetti",
    description: subtitle + ". " + t.eyebrow + ". " + t.authored + ".",
    pageKey: "portfolio",
    currentLang:lang,
    canonical,alternates,noindex:!entry,ogLocale:OG_LOCALES[lang],
    schema:entry?{
      "@context":"https://schema.org",
      "@type":"CreativeWork",
      "headline":title,
      "description":subtitle+" — "+t.authored,
      "inLanguage":lang,
      "url":canonical,
      "genre":({it:"Elaborato professionale indipendente",en:"Independent professional work sample",fr:"Document professionnel indépendant",es:"Trabajo profesional independiente"})[lang],
      "isAccessibleForFree":true,
      "publisher":{"@type":"Person","name":"Noemi Tomassetti"},
      "about":entry.kind==="translation" ? ({it:"Traduzione e localizzazione",en:"Translation and localisation",fr:"Traduction et localisation",es:"Traducción y localización"})[lang] : entry.item.service[lang]
    }:undefined
  });
  if (!entry) return <Layout lang={lang}><div className="container mx-auto max-w-4xl px-5 py-20"><h1 className="text-3xl font-bold">{t.missing}</h1><Link to={getLocalizedPath("portfolio",lang)} className="text-primary underline">{t.back}</Link></div></Layout>;

  const isTranslation=entry.kind==="translation";
  return <Layout lang={lang}>
    <div className="bg-background pb-24">
      <header className="border-b border-border/60 bg-secondary/20 py-6 md:py-9">
        <div className="container max-w-5xl mx-auto px-5">
          <Link to={getLocalizedPath("portfolio",lang)} className="inline-flex items-center gap-2 font-semibold text-primary hover:underline text-sm mb-7">
            <ArrowLeft size={17}/>{t.back}
          </Link>
          <p className="text-xs uppercase tracking-widest font-semibold text-primary flex items-center gap-2"><BookOpen size={16}/>{t.eyebrow}</p>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground mt-4 mb-5 leading-tight">{title}</h1>
          <p className="text-lg text-foreground/80 max-w-3xl leading-relaxed">{subtitle}</p>
          {isTranslation && <p className="mt-4 font-semibold text-primary text-sm">{DIRECTION_LABELS[entry.item.direction]}</p>}
          <nav aria-label="Language / Lingua / Langue / Idioma" className="flex flex-wrap gap-2 mt-8">
            {LANGS.map(l=><Link key={l} to={getDeepPortfolioPath(entry.item.id,l)} lang={l} aria-current={lang===l?"page":undefined}
               className={"px-4 py-2 text-xs rounded-full border font-semibold focus-visible:ring-2 focus-visible:ring-primary " + (lang===l?"bg-primary border-primary text-primary-foreground":"border-border hover:border-primary")}>{l.toUpperCase()}</Link>)}
          </nav>
        </div>
      </header>

      <div className="container max-w-5xl mx-auto px-5">
        <p className="mt-5 text-xs text-muted-foreground">{t.authored}</p>



        {entry.kind==="translation" ? <>
          <section className="mt-8" aria-label={t.source}>
            <h2 className="text-2xl font-bold mb-3">{t.source} / {t.target}</h2>
            <p className="text-sm text-muted-foreground mb-7">{DIRECTION_LABELS[entry.item.direction]} · {t.authored}</p>
            <div className="grid gap-5 lg:grid-cols-2">
              <article className="rounded-xl border border-border/70 bg-card p-5 sm:p-7">
                <h3 className="text-xs uppercase tracking-widest text-muted-foreground font-bold mb-5">{t.source} · {entry.item.direction.split("-")[0]}</h3>
                <div lang={entry.item.direction.split("-")[0].toLowerCase()} className="space-y-5">{entry.item.source.map((text,i)=><p key={i} className="text-base leading-relaxed">{text}</p>)}</div>
              </article>
              <article className="rounded-xl border border-primary/30 bg-primary/5 p-5 sm:p-7">
                <h3 className="text-xs uppercase tracking-widest text-primary font-bold mb-5">{t.target} · {entry.item.direction.split("-")[1]}</h3>
                <div lang={entry.item.direction.split("-")[1].toLowerCase()} className="space-y-5">{entry.item.target.map((text,i)=><p key={i} className="text-base leading-relaxed">{text}</p>)}</div>
              </article>
            </div>
          </section>
          <section className="mt-8">
            <h2 className="text-2xl font-bold mb-6">{t.glossary}</h2>
            <div className="grid gap-4">{entry.item.terminology.map((choice,i)=><article key={i} className="rounded-xl border border-border/70 bg-card p-5">
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div><p className="text-xs text-muted-foreground uppercase font-semibold mb-1">{t.source}</p><p className="font-semibold">{choice.source}</p></div>
                <div><p className="text-xs text-primary uppercase font-semibold mb-1">{t.target}</p><p className="font-semibold">{choice.target}</p></div>
              </div>
              <p className="text-sm text-foreground/80 leading-relaxed">{choice.explanation[lang]}</p>
            </article>)}</div>
          </section>
          <section className="mt-12 grid md:grid-cols-2 gap-5">
            <article className="rounded-xl border border-border/70 p-6"><h2 className="text-xl font-bold mb-3">{t.method}</h2><p className="leading-relaxed text-foreground/85">{entry.item.method[lang]}</p></article>
            <article className="rounded-xl border border-border/70 p-6"><h2 className="text-xl font-bold mb-3">{t.quality}</h2><p className="leading-relaxed text-foreground/85">{entry.item.review[lang]}</p></article>
          </section>
          <section className="mt-8 rounded-xl bg-secondary/30 border border-border/60 p-6"><h2 className="text-xl font-bold mb-3">{t.result}</h2><p className="leading-relaxed">{entry.item.output[lang]}</p></section>
        </> : <>
          <section className="mt-8">
            <h2 className="text-2xl font-bold mb-3">{t.artifacts}</h2>
            
            <p className="text-sm text-foreground/75 mb-7 leading-relaxed">{entry.item.artifacts.every(art=>!art.language || art.language==="it") ? t.italianWorkNote : t.multilingualWorkNote}</p>
            <div className="space-y-4">{entry.item.artifacts.map((art,i)=><article key={i} className="border border-border/70 rounded-xl overflow-hidden bg-card">
              <div className="p-5 sm:p-6 border-b border-border/60 bg-secondary/25"><h3 className="font-bold text-xl flex gap-3 items-center"><FileText size={21} className="text-primary"/>{art.title[lang]}</h3></div>
              <div className="p-3 sm:p-5"><a className="inline-flex mb-4 rounded-lg border border-primary px-4 py-2 font-semibold text-primary" href={"data:text/plain;charset=utf-8,"+encodeURIComponent(art.content)} download={`${entry.item.id}-${i+1}-${art.language ?? "it"}.txt`}>{({it:"Scarica elaborato",en:"Download deliverable",fr:"Télécharger le livrable",es:"Descargar documento"})[lang]} (.txt)</a>{csvContent(art.content)&&<a className="inline-flex mb-4 ml-2 rounded-lg border border-primary px-4 py-2 font-semibold text-primary" href={"data:text/csv;charset=utf-8,"+encodeURIComponent(csvContent(art.content)!)} download={entry.item.id+"-"+(i+1)+".csv"}>{({it:"Scarica tabella",en:"Download table",fr:"Télécharger le tableau",es:"Descargar tabla"})[lang]} (.csv)</a>}<ArtifactBody content={art.content} language={art.language ?? "it"} title={art.title[lang]} />
                <p className="mt-5 text-sm leading-relaxed text-foreground/75"><strong>{t.note}: </strong>{art.explanation[lang]}</p>
              </div>
            </article>)}</div>
          </section>
          <section className="mt-9 grid md:grid-cols-2 gap-5">
            <article className="border border-border/70 rounded-xl bg-card p-6"><h2 className="text-xl font-bold mb-3">{t.objective}</h2><p className="leading-relaxed">{entry.item.objective[lang]}</p></article>
            <article className="border border-border/70 rounded-xl bg-card p-6"><h2 className="text-xl font-bold mb-3">{t.inputs}</h2><p className="leading-relaxed">{entry.item.inputs[lang]}</p></article>
          </section>
          <section className="mt-8">
            <h2 className="text-2xl font-bold mb-6">{t.workflow}</h2>
            <ol className="space-y-3">{entry.item.workflow.map((step,i)=><li key={i} className="flex gap-4 items-start rounded-lg border border-border/70 bg-card p-4">
              <span aria-hidden="true" className="shrink-0 rounded-full h-8 w-8 bg-primary/15 text-primary flex items-center justify-center text-sm font-bold">{i+1}</span>
              <span className="text-foreground/90 leading-relaxed">{step[lang]}</span>
            </li>)}</ol>
          </section>

          <section className="mt-8">
            <h2 className="text-2xl font-bold mb-5">{t.quality}</h2>
            <ul className="grid gap-3">{entry.item.qualityChecks.map((check,i)=><li key={i} className="border border-border/60 rounded-lg bg-card p-4 flex gap-3 items-start"><CheckCircle2 className="text-primary shrink-0 mt-0.5" size={19}/><span>{check[lang]}</span></li>)}</ul>
            <div className="rounded-xl border border-border/70 p-6 mt-6"><h3 className="font-bold text-lg mb-2">{t.limits}</h3><p className="leading-relaxed">{entry.item.limits[lang]}</p></div>
          </section>
          <section className="mt-8 bg-secondary/30 border border-border/60 rounded-xl p-6"><h2 className="font-bold text-xl mb-3">{t.result}</h2><p className="leading-relaxed">{entry.item.handoff[lang]}</p></section>
        </>}

        <section className="mt-12">
          <h2 className="text-2xl font-bold mb-5">{t.context}</h2>
          <p className="text-foreground/85 leading-relaxed max-w-4xl">{entry.kind==="translation" ? entry.item.context[lang] : entry.item.scenario[lang]}</p>
        </section>
        <section className="mt-16 pt-10 border-t border-border/60">
          <h2 className="text-2xl font-bold mb-3">{CTA_HEADINGS[lang]}</h2>
          <div className="flex gap-4 flex-wrap">
            <Link to={getLocalizedPath("contact",lang)} className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-6 py-3 font-semibold hover:opacity-90">{t.contact}<ArrowRight size={18}/></Link>
            <Link to={getLocalizedPath("services",lang)} className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 font-semibold hover:border-primary"><Globe2 size={18}/>{t.services}</Link>
          </div>
        </section>
      </div>
    </div>
  </Layout>;
}
