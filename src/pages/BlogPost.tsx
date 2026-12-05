import { getReviewedBlogAddition } from "@/lib/blogEditorialReviewAddenda";
import { Layout } from "@/components/Layout";
import { BlogCoverImage } from "@/components/BlogCoverImage";
import { useParams, useLocation, Link, Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { getBlogPostBySlug, getBlogPosts, getBlogPostPath, getBlogIndexPath, getBlogPostAlternates } from "@/lib/blogData";
import { alignLegacyBlogCopy } from "@/lib/blogEditorialOverrides";
import { useSEO } from "@/hooks/useSEO";
import { getLanguageFromPath, getLocalizedPath } from "@/lib/i18n/routes";
import type { Language } from "@/lib/i18n/types";

const COPY: Record<Language, {back: string; ctaTitle: string; ctaDesc: string; ctaBtn: string; authorBio: string; related: string; sample: string}> = {
  it: {
    back: "Torna al blog",
    ctaTitle: "Hai bisogno di un'assistente virtuale multilingue?",
    ctaDesc: "Per segreteria, back office, comunicazioni professionali o servizi linguistici, descrivimi ciò che ti serve. Valuterò la richiesta e ti risponderò con una proposta personalizzata.",
    ctaBtn: "Richiedi un preventivo",
    authorBio: "Assistente virtuale multilingue, con esperienza in assistenza clienti, organizzazione e back office. Laureata in Mediazione Linguistica, con un master in Traduzione Specialistica.",
    related: "Altri articoli",
    sample: ""
  },
  en: {
    back: "Back to the blog",
    ctaTitle: "Need Italian-speaking virtual assistance?",
    ctaDesc: "I support professionals and small businesses with agreed secretarial, back-office and written communication tasks involving Italy. Translation and editing are also available separately. Tell me what you need for a written quote.",
    ctaBtn: "Request a quote",
    authorBio: "Multilingual virtual assistant based in Italy, with experience in customer service and back-office roles and specialist training in language mediation and translation.",
    related: "Related reading",
    sample: "This article is an editorial adaptation for English-language readers."
  },
  fr: {
    back: "Retour au blog",
    ctaTitle: "Besoin d'une assistante virtuelle italophone ?",
    ctaDesc: "J'accompagne les professionnels dans leurs tâches de secrétariat, de back-office et de communication écrite en italien. Je propose également la traduction et la révision de textes. Décrivez votre besoin pour recevoir un devis.",
    ctaBtn: "Demander un devis",
    authorBio: "Assistante virtuelle multilingue, avec une expérience en relation client et en back-office et une formation spécialisée en médiation linguistique et en traduction.",
    related: "À lire également",
    sample: "Cet article a été adapté pour les lecteurs francophones."
  },
  es: {
    back: "Volver al blog",
    ctaTitle: "¿Necesitas asistencia virtual en italiano?",
    ctaDesc: "Ayudo a profesionales y pequeñas empresas con tareas de secretaría, back office y comunicación escrita relacionadas con Italia. También ofrezco traducción y revisión por separado. Cuéntame qué necesitas para recibir un presupuesto.",
    ctaBtn: "Solicitar un presupuesto",
    authorBio: "Asistente virtual multilingüe, con experiencia en atención al cliente y back office y formación especializada en Mediación Lingüística y Traducción.",
    related: "Otros artículos",
    sample: "Este artículo se ha adaptado editorialmente para lectores hispanohablantes."
  }
};

// Provider plan limits checked against official provider pages on 8 November 2026.
const FREE_PLAN_NOTICE:Record<Language,{title:string;body:string;sources:string;links:{name:string;url:string}[]}>={
  it:{title:"Piani gratuiti: verifica i limiti",body:"Informazioni verificate l’8 novembre 2026. Calendly Free include un tipo di evento e un calendario collegato; Zoom Basic limita normalmente le riunioni a 40 minuti; Asana Personal è pensato per una o due persone. Funzioni e condizioni possono cambiare: consulta le pagine ufficiali prima di scegliere.",sources:"Piani e condizioni ufficiali",links:[{name:"Calendly",url:"https://calendly.com/pricing"},{name:"Zoom",url:"https://support.zoom.com/hc/it/article?id=zm_kb&sysparm_article=KB0067973"},{name:"Asana",url:"https://asana.com/it/pricing"}]},
  en:{title:"Free plans: check the limits",body:"Information checked on 8 November 2026. This article discusses Calendly, Google Calendar and Google Keep, Google Drive, Zoom or Google Meet, and Asana. Free booking, meeting and collaboration features vary by provider and plan; check the official terms before choosing.",sources:"Official plans and terms",links:[{name:"Calendly",url:"https://calendly.com/pricing"},{name:"Zoom",url:"https://www.zoom.com/en/products/virtual-meetings/"},{name:"Asana",url:"https://asana.com/pricing"}]},
  fr:{title:"Offres gratuites : vérifiez les limites",body:"Informations vérifiées le 8 novembre 2026. Cet article présente Calendly, Google Agenda et Google Keep, Google Drive, Zoom ou Google Meet, et Asana. Les fonctions gratuites, les limites de réservation, les réunions et les outils de collaboration dépendent de l'offre ; vérifiez les conditions officielles avant de choisir.",sources:"Offres et conditions officielles",links:[{name:"Calendly",url:"https://calendly.com/pricing"},{name:"Zoom",url:"https://www.zoom.com/en/products/virtual-meetings/"},{name:"Asana",url:"https://asana.com/pricing"}]},
  es:{title:"Planes gratuitos: comprueba los límites",body:"Información comprobada el 8 de noviembre de 2026. Este artículo presenta Calendly, Google Calendar y Google Keep, Google Drive, Zoom o Google Meet y Asana. Las funciones gratuitas, las reservas, las reuniones y las opciones de colaboración dependen del plan; consulta las condiciones oficiales antes de elegir.",sources:"Planes y condiciones oficiales",links:[{name:"Calendly",url:"https://calendly.com/pricing"},{name:"Zoom",url:"https://www.zoom.com/en/products/virtual-meetings/"},{name:"Asana",url:"https://asana.com/pricing"}]}
};

export default function BlogPost() {
  const { slug } = useParams();
  const { pathname } = useLocation();
  const lang: Language = pathname.startsWith("/blog/") ? "it" : getLanguageFromPath(pathname);
  const post = slug ? getBlogPostBySlug(slug,lang) : undefined;
  const editorialPost = post && post.published !== false ? alignLegacyBlogCopy(post) : undefined;
  const visible = editorialPost
    ? {...editorialPost, content: editorialPost.content + getReviewedBlogAddition(editorialPost.id,lang)}
    : undefined;
  const copy = COPY[lang];
  const canonical = visible
    ? "https://www.noemitomassetti.it" + getBlogPostPath(visible.slug,lang)
    : "https://www.noemitomassetti.it" + getBlogIndexPath(lang);

  useSEO({
    title: visible ? visible.title + " | Noemi Tomassetti" : copy.back,
    description: visible?.excerpt || "",
    canonical,
    alternates: visible ? getBlogPostAlternates(visible.id) : [],
    ogImage: visible?.image,
    ogType: "article",
    ogLocale: {it:"it_IT",en:"en_GB",fr:"fr_FR",es:"es_ES"}[lang],
    noindex: !visible,
    schema: visible ? {
      "@context":"https://schema.org",
      "@type":"BlogPosting",
      headline:visible.title,
      description:visible.excerpt,
      image:new URL(visible.image,"https://www.noemitomassetti.it").href,
      datePublished:visible.dateISO,
      inLanguage:lang,
      mainEntityOfPage:canonical,
      author:{"@type":"Person",name:"Noemi Tomassetti",url:"https://www.noemitomassetti.it"},
      publisher:{"@type":"Organization",name:"Noemi Tomassetti",url:"https://www.noemitomassetti.it"}
    } : undefined
  });

  if (!visible) return <Navigate to={getBlogIndexPath(lang)} replace />;

  const related = getBlogPosts(lang)
    .filter(item => item.id !== visible.id && item.published !== false)
    .map(item => alignLegacyBlogCopy(item))
    .sort((a,b) => b.dateISO.localeCompare(a.dateISO))
    .slice(0,2);

  return (
    <Layout lang={lang}>
      <article className="container min-w-0 px-4 sm:px-6 py-8 sm:py-12 md:py-16 max-w-3xl mx-auto">
        <Button variant="ghost" asChild className="mb-8 -ml-4 text-foreground/70 hover:text-primary">
          <Link to={getBlogIndexPath(lang)}><ArrowLeft className="w-4 h-4 mr-2" />{copy.back}</Link>
        </Button>
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-4 mb-4">
            <span className="text-sm font-medium text-primary">{visible.category}</span>
            <time className="text-sm text-muted-foreground" dateTime={visible.dateISO}>
              {new Date(visible.dateISO + "T12:00:00").toLocaleDateString({it:"it-IT",en:"en-GB",fr:"fr-FR",es:"es-ES"}[lang],{day:"numeric",month:"long",year:"numeric"})}
            </time>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary leading-tight mb-6 break-words">{visible.title}</h1>
          <p className="text-lg md:text-xl text-foreground/70 leading-relaxed mb-7">{visible.excerpt}</p>
          {copy.sample && <p className="text-xs text-muted-foreground mb-6">{copy.sample}</p>}
          <div className="w-full max-w-full rounded-xl sm:rounded-2xl overflow-hidden shadow-sm">
            <BlogCoverImage post={visible} lang={lang}/>
          </div>
        </header>
        <div className="article-body prose prose-invert prose-base sm:prose-lg max-w-none min-w-0 break-words text-foreground/90 prose-headings:text-primary prose-strong:text-primary prose-a:text-primary prose-p:leading-relaxed prose-ul:list-disc prose-ul:pl-6 prose-ol:list-decimal prose-ol:pl-6" dangerouslySetInnerHTML={{__html:visible.content}} />
        {visible.id===3 && <aside aria-label={FREE_PLAN_NOTICE[lang].title} className="mt-8 rounded-xl border border-border/70 bg-card px-5 py-5 text-sm leading-relaxed text-foreground/85">
          <h2 className="font-semibold text-base text-foreground mb-2">{FREE_PLAN_NOTICE[lang].title}</h2>
          <p>{FREE_PLAN_NOTICE[lang].body}</p>
          <p className="mt-3 text-muted-foreground">{FREE_PLAN_NOTICE[lang].sources}: {FREE_PLAN_NOTICE[lang].links.map((ref,i)=><span key={ref.name}>{i>0?" · ":null}<a href={ref.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">{ref.name}</a></span>)}</p>
        </aside>}
        <div className="my-12 p-6 md:p-8 bg-card border border-primary/30 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-primary">{copy.ctaTitle}</h2>
            <p className="text-sm text-foreground/80">{copy.ctaDesc}</p>
          </div>
          <Button asChild size="lg"><Link to={getLocalizedPath("contact",lang)+"#contact-section"}>{copy.ctaBtn}</Link></Button>
        </div>
        <section className="mt-12 p-6 md:p-8 bg-card border border-border/50 rounded-2xl" aria-label="Author">
          <h2 className="text-xl font-bold text-primary mb-2">Noemi Tomassetti</h2>
          <p className="text-sm text-foreground/80">{copy.authorBio}</p>
        </section>
        <section className="mt-16 pt-10 border-t border-border/50">
          <h2 className="text-2xl font-bold text-primary mb-6">{copy.related}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {related.map(item => (
              <Link key={item.id} to={getBlogPostPath(item.slug,lang)} className="group bg-card border border-border/50 rounded-xl overflow-hidden hover:border-primary/50 transition-all">
                <div className="aspect-[16/10] overflow-hidden">
                  <BlogCoverImage post={item} lang={lang} compact/>
                </div>
                <div className="p-4">
                  <span className="text-xs font-medium text-primary block mb-2">{item.category}</span>
                  <h3 className="text-base font-bold text-foreground group-hover:text-primary">{item.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </Layout>
  );
}
