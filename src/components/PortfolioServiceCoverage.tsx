import { Link } from "react-router-dom";
import { ArrowUpRight, FileText } from "lucide-react";
import { getDictionary } from "@/lib/i18n";
import type { Language } from "@/lib/i18n/types";
import { getDeepPortfolioItem, getDeepPortfolioPath } from "@/lib/portfolioDeepCatalog";
import { PORTFOLIO_DOCUMENTS } from "@/lib/portfolioData";
import { getPortfolioDocumentPath } from "@/lib/portfolioDocumentPaths";

/**
 * One service-first catalogue, matching the six actually offered services.
 * References only existing complete, original demonstration work.
 * Detailed work stays in its original working language; introductions use the site language.
 */
export const PORTFOLIO_PRIMARY_SERVICE_EVIDENCE = [
  {
    id: "virtual-assistance",
    document: "12",
    dossiers: [
      "inbox-handover-cover-full",
      "orders-multi-item-exception-control",
      "written-customer-complaint-four-language-response",
      "diary-conflict-multilingual-rebooking",
      "client-records-data-quality-complete",
      "italian-customer-inbox-weekly-operations",
    ],
  },
  {
    id: "translation-localization",
    document: "16",
    dossiers: [
      "en-it-complete-italian-onboarding-communications",
      "fr-it-complete-product-information-and-faq",
      "es-it-complete-customer-help-policy-and-replies",
      "it-en-full-operations-sop-handover",
      "it-fr-complete-meeting-followup-package",
      "it-es-complete-service-information-and-faq",
    ],
  },
  {
    id: "content-writing",
    document: "10",
    dossiers: [
      "existing-client-notice-editing",
      "blog-editorial-feature-four-languages",
      "newsletter-existing-clients-multilingual",
      "professional-social-editorial-series-italy",
      "italian-products-catalogue-editorial-quality",
    ],
  },
  {
    id: "online-research",
    document: "07",
    dossiers: [
      "practical-research-options-decision-pack",
      "information-research-verifiable-source-matrix",
      "course-information-source-audit",
      "italian-market-existing-customer-documents",
      "research-existing-italian-customers",
    ],
  },
  {
    id: "digital-support",
    document: "14",
    dossiers: [
      "shared-drive-handover-client-documents",
      "shared-drive-version-control",
      "digital-archive-duplicates-access-matrix",
      "digital-tools-request-workflow",
      "it-en-full-operations-sop-handover",
    ],
  },
  {
    id: "web-landing",
    document: "21",
    dossiers: [
      "italy-website-service-copy-full-localisations",
      "web-copy-before-after",
      "italian-market-website-copy-four-languages",
      "website-help-page-microcopy",
      "online-service-information-multilingual-profile-pack",
    ],
  },
] as const;

const copy: Record<Language, {
  title:string; intro:string; doc:string; dossier:string; more:string; note:string;
}> = {
  it:{
    title:"Un portfolio per ogni servizio",
    intro:"Scegli un servizio e consulta elaborati completi: documenti, comunicazioni, traduzioni, ricerche e contenuti originali a scopo dimostrativo.",
    doc:"Apri il documento completo",
    dossier:"Leggi il dossier integrale",
    more:"Altri lavori completi",
    note:"Lavori originali dimostrativi, non incarichi commissionati. La presentazione è nella lingua scelta; gli elaborati restano nella lingua in cui sono stati scritti.",
  },
  en:{
    title:"Complete work for every service",
    intro:"Explore original, complete work samples in Italian-speaking virtual assistance, professional communication, translation, research and content writing.",
    doc:"Open the complete document",
    dossier:"Read the complete work sample",
    more:"More complete work samples",
    note:"Original demonstration work, not client commissions. Guides are in English; the work itself stays in its original language.",
  },
  fr:{
    title:"Des réalisations complètes pour chaque service",
    intro:"Choisissez une prestation et consultez des réalisations complètes en secrétariat italophone, communication, traduction, recherche et rédaction.",
    doc:"Consulter le document complet",
    dossier:"Lire le dossier intégral",
    more:"Autres dossiers complets",
    note:"Travaux originaux de démonstration, hors commande client. Les explications sont en français ; les documents restent dans leur langue de travail.",
  },
  es:{
    title:"Trabajos completos para cada servicio",
    intro:"Elige un servicio y consulta trabajos completos de asistencia virtual en italiano, comunicación, traducción, investigación y redacción.",
    doc:"Abrir el documento completo",
    dossier:"Leer el dosier completo",
    more:"Otros trabajos completos",
    note:"Trabajos demostrativos originales, no encargos de clientes. Las explicaciones están en español; los documentos conservan su idioma de trabajo.",
  },
};

export function PortfolioServiceCoverage({lang}:{lang:Language}) {
  const t=copy[lang];
  const services=getDictionary(lang).servicesSection.categories;
  return (
    <section id="portfolio-services" aria-labelledby="portfolio-services-heading" className="scroll-mt-24 py-12 md:py-16 border-b border-border/50">
      <div className="container max-w-6xl px-4 md:px-6 mx-auto">
        <h2 id="portfolio-services-heading" className="text-2xl md:text-3xl font-bold text-primary mb-3">{t.title}</h2>
        <p className="max-w-3xl text-foreground/80 leading-relaxed mb-8">{t.intro}</p>
        <div className="grid md:grid-cols-2 gap-5">
          {PORTFOLIO_PRIMARY_SERVICE_EVIDENCE.map(group=>{
            const service=services.find(x=>x.id===group.id);
            const document=PORTFOLIO_DOCUMENTS.find(x=>x.num===group.document);
            const dossiers=group.dossiers.map(getDeepPortfolioItem).filter((entry): entry is NonNullable<typeof entry>=>Boolean(entry));
            if(!service || !document || dossiers.length!==group.dossiers.length) return null;
            return (
              <article key={group.id} id={`portfolio-${group.id}`} className="scroll-mt-28 border border-border/70 bg-card rounded-xl p-5 md:p-6 flex flex-col gap-3">
                <h3 className="font-bold text-lg md:text-xl text-primary">{service.title}</h3>
                <p className="text-sm text-foreground/75 leading-relaxed">{service.description}</p>
                <Link to={getPortfolioDocumentPath(document.num,lang)} className="flex items-start gap-3 rounded-lg bg-primary/10 border border-primary/20 p-3.5 text-sm font-semibold text-foreground hover:bg-primary/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
                  <FileText className="w-5 h-5 text-primary shrink-0" aria-hidden="true"/>
                  <span className="flex-1">
                    <span className="block text-xs font-medium text-foreground/70 mb-1">{t.doc} · DOC {document.num}</span>
                    {document.title[lang]}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-primary shrink-0" aria-hidden="true"/>
                </Link>
                <div className="pt-1 space-y-3">
                  {dossiers.slice(0,3).map(({item})=>(
                    <Link key={item.id} to={getDeepPortfolioPath(item.id,lang)} className="block text-sm font-semibold text-primary hover:underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
                      {item.title[lang]} <ArrowUpRight className="inline-block w-3.5 h-3.5" aria-hidden="true"/>
                    </Link>
                  ))}
                  {dossiers.length>3&&(
                    <details className="pt-1 group">
                      <summary className="cursor-pointer text-sm font-medium text-foreground/80 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
                        {t.more} ({dossiers.length-3})
                      </summary>
                      <div className="mt-3 space-y-3 pl-3 border-l-2 border-primary/25">
                        {dossiers.slice(3).map(({item})=>(
                          <Link key={item.id} to={getDeepPortfolioPath(item.id,lang)} className="block text-sm text-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
                            {item.title[lang]} <ArrowUpRight className="inline-block w-3.5 h-3.5" aria-hidden="true"/>
                          </Link>
                        ))}
                      </div>
                    </details>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        <p className="max-w-4xl text-xs text-muted-foreground mt-6 leading-relaxed">{t.note}</p>
      </div>
    </section>
  );
}
