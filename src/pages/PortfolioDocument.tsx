import { Link, useLocation, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, CheckCircle2, FileText } from "lucide-react";
import { PortfolioDownload } from "@/components/PortfolioDownload";
import { DOCUMENT_TEXT } from "@/lib/portfolioDocumentContent";
import { Layout } from "@/components/Layout";
import { useSEO } from "@/hooks/useSEO";
import { BASE_DOMAIN, getLanguageFromPath, getLocalizedPath } from "@/lib/i18n/routes";
import { getPortfolioDocumentPath } from "@/lib/portfolioDocumentPaths";
import { DOCUMENT_GUIDES, DOCUMENT_CONTEXT, DOCUMENT_EXACT_EXCERPTS } from "@/lib/portfolioDocumentGuides";
import { PORTFOLIO_CASES, PORTFOLIO_DOCUMENTS } from "@/lib/portfolioData";
import type { Language } from "@/lib/i18n/types";

const LANGS: Language[] = ["it", "en", "fr", "es"];
const labels = {
  it: {back:"Torna al portfolio", sample:"Elaborato professionale", focus:"Nota professionale", brief:"Attività e obiettivo", material:"Materiale iniziale", goal:"Obiettivo", method:"Metodo", choices:"Scelte professionali", outcome:"Elaborato finale", source:"Testo sorgente", target:"Testo in italiano", note:"Nota professionale", original:"Apri il documento integrale", preview:"Elaborato originale", table:"Dati di esempio", safety:"Elaborato professionale indipendente. I dati di prova illustrano il metodo e non provengono da un incarico documentato. Non sono pubblicati materiali riservati.", notice:"Il lavoro originale è in italiano; le spiegazioni e le scelte professionali sono presentate nella lingua di navigazione.", missing:"Documento non disponibile"},
  en: {back:"Back to work examples", sample:"Independent work sample", focus:"Professional note", brief:"Work scope", material:"Starting material", goal:"Objective", method:"Approach", choices:"Editorial and operational choices", outcome:"Final deliverable", source:"Source text", target:"Italian target", note:"Professional commentary", original:"Open complete original document", preview:"Original work sample", table:"Illustrative data", safety:"Independent professional work sample. Test data illustrate the method; they are not records of a documented commission. No confidential materials are published.", notice:"The original deliverable is in Italian, as intended for Italian-speaking readers; its context and professional decisions are explained here in English.", missing:"Sample not available"},
  fr: {back:"Retour aux exemples", sample:"Exemple indépendant", focus:"Note professionnelle", brief:"Périmètre du travail", material:"Documents de départ", goal:"Objectif", method:"Méthode", choices:"Choix éditoriaux et opérationnels", outcome:"Livrable final", source:"Texte source", target:"Version italienne", note:"Commentaire professionnel", original:"Ouvrir le document original complet", preview:"Document original", table:"Données de référence", safety:"Document professionnel indépendant. Les données de test illustrent la méthode et ne proviennent pas d’une mission documentée. Aucun document confidentiel n’est publié.", notice:"Le livrable original est en italien, destiné au public italophone ; son contexte et les choix professionnels sont expliqués ici en français.", missing:"Exemple indisponible"},
  es: {back:"Volver a los ejemplos", sample:"Muestra independiente", focus:"Nota profesional", brief:"Alcance del trabajo", material:"Material de partida", goal:"Objetivo", method:"Método", choices:"Decisiones editoriales y operativas", outcome:"Documento final", source:"Texto original", target:"Versión italiana", note:"Comentario profesional", original:"Abrir el documento original completo", preview:"Documento original", table:"Datos de referencia", safety:"Trabajo profesional independiente. Los datos de prueba ilustran el método y no proceden de un encargo documentado. No se publican materiales confidenciales.", notice:"El entregable original está en italiano, destinado al público italiano; su contexto y decisiones profesionales se explican aquí en español.", missing:"Muestra no disponible"},
} satisfies Record<Language,Record<string,string>>;

export default function PortfolioDocument() {
  const { pathname } = useLocation();
  const lang = getLanguageFromPath(pathname);
  const { num } = useParams<{ num:string }>();
  const doc = PORTFOLIO_DOCUMENTS.find(d => d.num === num);
  const guide = num ? DOCUMENT_GUIDES[num] : undefined;
  const custom = num ? DOCUMENT_CONTEXT[num]?.[lang] : undefined;
  const study = PORTFOLIO_CASES.find(c => c.id === guide?.caseId);
  const t = labels[lang];
  const ok = !!(doc && guide && study && num);
  const currentPath = ok ? getPortfolioDocumentPath(num!,lang) : getLocalizedPath("portfolio",lang);
  useSEO({
    title: (doc?.title[lang] || t.missing) + " | Noemi Tomassetti",
    description: doc?.subtitle[lang] || t.sample,
    currentLang:lang,
    pageKey:"portfolio",
    canonical:BASE_DOMAIN+currentPath,
    alternates:ok ? [
      ...LANGS.map(l=>({hrefLang:l,href:BASE_DOMAIN+getPortfolioDocumentPath(num!,l)})),
      {hrefLang:"x-default",href:BASE_DOMAIN+getPortfolioDocumentPath(num!,"en")}
    ] : [],
    noindex:true,
  });
  if (!doc || !guide || !study || !num) return <Layout lang={lang}><div className="container max-w-4xl mx-auto py-16 px-5"><h1 className="text-2xl font-bold">{t.missing}</h1><Link className="text-primary underline" to={getLocalizedPath("portfolio",lang)}>{t.back}</Link></div></Layout>;

  return <Layout lang={lang}>
    <div className="container max-w-5xl mx-auto px-4 md:px-6 py-5 md:py-8">
      <Link className="inline-flex items-center gap-2 font-semibold text-primary hover:underline text-sm mb-7" to={getLocalizedPath("portfolio",lang)}><ArrowLeft size={16}/>{t.back}</Link>
      <p className="text-xs font-medium text-primary">{t.sample}</p>
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground leading-tight mt-4 max-w-4xl">{doc.title[lang]}</h1>
      <p className="mt-3 text-base leading-relaxed text-foreground/80 max-w-3xl">{doc.subtitle[lang]}</p>

      <p className="mt-3 text-sm text-muted-foreground">{t.safety}</p>
      <p className="mt-2 text-sm text-muted-foreground">{t.notice}</p>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90">{guide.focus[lang]}</p>
      <PortfolioDownload title={doc.title[lang]} content={DOCUMENT_TEXT[doc.num]??""} filename={"portfolio-"+doc.num+"-"+lang} lang={lang}/>
      <a href={doc.url} download className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary underline">HTML</a>
      <section className="mt-5" aria-labelledby="portfolio-original">
        <div className="flex flex-wrap items-start justify-between gap-5 mb-5">
          <h2 id="portfolio-original" className="text-xl font-semibold">{t.preview}</h2>
          <a href={doc.url} target="_blank" rel="noopener noreferrer" className="inline-flex gap-2 items-center px-5 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm">
            <FileText size={17}/>{t.original}<ArrowUpRight size={17}/>
          </a>
        </div>
        <div className="rounded-xl border border-border/70 overflow-hidden bg-[#19352e]">
          <iframe title={t.preview+" · "+doc.title[lang]} src={doc.url} loading="lazy" className="block w-full h-[560px] md:h-[760px] bg-[#19352e]"/>
        </div>

      </section>
      <details className="mt-6 border border-border rounded-lg p-4"><summary className="font-semibold cursor-pointer">{t.method}</summary>
      <section className="mt-4" aria-labelledby="portfolio-reading-guide">
        <h2 id="portfolio-reading-guide" className="text-2xl font-bold text-foreground mb-5">{t.focus}</h2>
        <div className="border border-border/70 bg-card rounded-xl p-5 md:p-7 text-foreground/90 leading-relaxed">{guide.focus[lang]}</div>
      </section>
      <section aria-label={t.brief} className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
        {[[t.brief,custom?.brief??study.brief[lang]],[t.material,custom?.material??study.startingMaterial[lang]],[t.goal,custom?.objective??study.objective[lang]],[t.method,custom?.approach??study.approach[lang]]].map(([heading,body]) =>
          <div key={heading} className="rounded-xl p-5 md:p-6 border border-border/70 bg-card"><h2 className="font-bold text-primary text-base mb-3">{heading}</h2><p className="leading-relaxed text-sm text-foreground/85">{body}</p></div>)}
      </section>
      <section className="mt-12" aria-labelledby="professional-decisions">
        <h2 id="professional-decisions" className="text-2xl font-bold text-foreground mb-5">{t.choices}</h2>
        <ul className="grid gap-3">{(custom?.decisions??study.keyDecisions[lang]).map((dec,i)=>
          <li key={i} className="flex gap-3 items-start border border-border/70 bg-card rounded-xl p-4 text-sm leading-relaxed">
            <CheckCircle2 size={18} aria-hidden="true" className="text-primary shrink-0 mt-1"/><span>{dec}</span></li>)}</ul>
      </section>
      {DOCUMENT_EXACT_EXCERPTS.has(doc.num) && (study.comparison || study.tableData || study.sampleText) && <section className="mt-12" aria-label={t.source}>
        {study.comparison && <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-border/70 bg-card rounded-xl p-5"><h2 className="text-xs uppercase font-bold text-muted-foreground mb-3">{t.source} · {study.comparison.sourceLang}</h2><p className="whitespace-pre-wrap leading-relaxed">{study.comparison.sourceText}</p></div>
            <div className="border border-primary/40 bg-primary/5 rounded-xl p-5"><h2 className="text-xs uppercase font-bold text-primary mb-3">{t.target} · {study.comparison.targetLang}</h2><p className="whitespace-pre-wrap leading-relaxed">{study.comparison.localizedText}</p></div>
          </div>
          <div className="border border-border/60 bg-secondary/30 rounded-xl p-5 text-sm leading-relaxed"><strong className="block mb-2">{t.note}</strong>{study.comparison.notes[lang]}</div>
        </div>}
        {study.tableData && <div className="max-w-full overflow-x-auto border border-border/70 rounded-xl"><table className="w-full text-sm min-w-[650px]"><caption className="sr-only">{t.table}</caption><thead><tr>{study.tableData.headers[lang].map((name,i)=><th scope="col" className="text-left p-3 bg-secondary/60" key={i}>{name}</th>)}</tr></thead><tbody>{study.tableData.rows[lang].map((row,i)=><tr key={i} className="border-t border-border/60">{row.map((cell,j)=><td key={j} className="p-3">{cell}</td>)}</tr>)}</tbody></table></div>}
        {study.sampleText && <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-border/70 bg-card p-5"><h2 className="text-xs uppercase font-bold mb-3">EN · {t.source}</h2><p className="whitespace-pre-wrap text-sm leading-relaxed font-serif">{study.sampleText.enSource}</p></div>
          <div className="rounded-xl border border-primary/30 bg-primary/5 p-5"><h2 className="text-xs uppercase font-bold mb-3">IT · {t.target}</h2><p className="whitespace-pre-wrap text-sm leading-relaxed font-serif">{study.sampleText.itTarget}</p></div>
        </div>}
      </section>}
      <section aria-label={t.outcome} className="mt-10 rounded-xl border border-border/70 bg-secondary/30 p-6">
        <h2 className="text-xl font-bold mb-3">{t.outcome}</h2><p className="leading-relaxed">{custom?.deliverable??study.deliverable[lang]}</p>
      </section>
      </details>

    </div>
  </Layout>;
}

