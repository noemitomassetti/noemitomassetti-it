import { Link, useLocation } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { useSEO } from "@/hooks/useSEO";
import { BookingButton } from "@/components/BookingButton";
import {
  Language,
  getLanguageFromPath,
  getDictionary,
  getHreflangAlternates,
  getLocalizedPath,
} from "@/lib/i18n";
import {
  GraduationCap,
  Briefcase,
  Globe,
  Sparkles,
  CheckCircle2,
  Calendar,
  HeartHandshake,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  const location = useLocation();
  const lang = getLanguageFromPath(location.pathname);
  const dict = getDictionary(lang);
  const a = dict.aboutPage;
  const collaboration = ({"it":{"title":"Cosa puoi aspettarti dalla nostra collaborazione","items":[["Organizzazione e autonomia","Gestisco le attività concordate con metodo, rispettando priorità e scadenze."],["Precisione e competenza linguistica","Curo documenti, contenuti e comunicazione multilingue, con attenzione al contesto e alla qualità."],["Continuità e riservatezza","Mantengo una comunicazione chiara, condivido gli aggiornamenti e tratto le informazioni con discrezione."]]},"en":{"title":"What you can expect from working with me","items":[["Organisation and autonomy","I manage agreed tasks systematically, respecting priorities and deadlines."],["Accuracy and language expertise","I handle documents, content and multilingual communication with attention to context and quality."],["Continuity and confidentiality","I communicate clearly, share progress updates and handle information discreetly."]]},"fr":{"title":"Ce que vous pouvez attendre de notre collaboration","items":[["Organisation et autonomie","Je gère les tâches convenues avec méthode, dans le respect des priorités et des délais."],["Précision et expertise linguistique","Je soigne les documents, les contenus et la communication multilingue, en tenant compte du contexte et de la qualité."],["Continuité et confidentialité","Je communique clairement, vous informe de l’avancement et traite les informations avec discrétion."]]},"es":{"title":"Qué puedes esperar de nuestra colaboración","items":[["Organización y autonomía","Gestiono las tareas acordadas con método, respetando las prioridades y los plazos."],["Precisión y competencia lingüística","Cuido los documentos, los contenidos y la comunicación multilingüe, prestando atención al contexto y a la calidad."],["Continuidad y confidencialidad","Mantengo una comunicación clara, informo de los avances y trato la información con discreción."]]}})[lang];
  const sec = dict.aboutSection;
  const canonicalUrl = `https://www.noemitomassetti.it${getLocalizedPath("about", lang)}`;

  useSEO({
    title: dict.meta.aboutTitle,
    description: dict.meta.aboutDesc,
    canonical: canonicalUrl,
    alternates: getHreflangAlternates("about"),
    ogType: "website",
  });

  return (
    <Layout lang={lang}>
      {/* ── HERO ── */}
      <section className="nt-hero relative overflow-hidden pt-10 pb-12 md:pt-14 md:pb-16 border-b border-border/40">
        <div className="container max-w-5xl px-4 sm:px-6 text-center">

          <h1 className="nt-editorial-heading text-4xl sm:text-5xl text-foreground mb-5">
            {a.title}
          </h1>

          <p className="text-base sm:text-xl text-foreground/80 leading-relaxed max-w-3xl mx-auto mb-8">
            {({it:"Esperienza, competenze linguistiche e supporto operativo per la tua attività.",en:"Experience, language expertise and practical support for your business.",fr:"Expérience, expertise linguistique et soutien opérationnel pour votre activité.",es:"Experiencia, competencia lingüística y apoyo operativo para tu actividad."})[lang]}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <BookingButton
              size="lg"
              className="w-full sm:w-auto px-8 py-6 rounded-full font-bold text-sm uppercase tracking-wider hover:scale-105 transition-all shadow-md"
            >
              <Calendar className="w-4 h-4 mr-2" />
              {dict.nav.bookCall}
            </BookingButton>
            <Link to={getLocalizedPath("portfolio",lang)} className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3 rounded-full border border-primary text-primary font-semibold text-sm hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-primary">{({it:"Consulta i miei lavori",en:"Explore my work",fr:"Consulter mes travaux",es:"Consultar mis trabajos"})[lang]}</Link>
          </div>
        </div>
      </section>

      {/* ── BIO & STORY ── */}
      <section className="py-12 md:py-16 border-b border-border/40">
        <div className="container max-w-5xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Visual avatar / card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-card border border-border/60 rounded-3xl p-6 sm:p-8 shadow-sm">
                <svg aria-hidden="true" focusable="false" width="0" height="0" className="absolute pointer-events-none"><defs><filter id="noemi-about-chroma-key" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  12.75 -6.375 -6.375 0 1.5" /></filter></defs></svg>
                <img
                  src="/noemi-ritratto-editoriale.webp"
                  alt="Noemi Tomassetti"
                  width="1024"
                  height="1536"
                  loading="eager"
                  decoding="async"
                  onError={(event) => { if (!event.currentTarget.src.endsWith("/noemi-ritratto-approvato.webp")) { event.currentTarget.src = "/noemi-ritratto-approvato.webp"; event.currentTarget.style.filter = "none"; event.currentTarget.style.maskImage = "url('/noemi-ritratto-maschera.png')"; event.currentTarget.style.maskSize = "100% 100%"; } }}
                  className="block w-full max-w-[240px] h-auto mx-auto object-contain mb-6"
                  style={{filter:"url(#noemi-about-chroma-key)",maskImage:"linear-gradient(to bottom, black 80%, transparent 100%)",WebkitMaskImage:"linear-gradient(to bottom, black 80%, transparent 100%)"}}
                />
                <h2 className="text-2xl font-bold text-foreground">Noemi Tomassetti</h2>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary mt-1">
                  {dict.hero.badge}
                </p>

                <div className="pt-6 mt-6 border-t border-border/40 space-y-3">
                  {sec.credentials.map((cred, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold text-foreground">{cred.title}</p>
                        <p className="text-xs text-muted-foreground">{cred.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Location & European scope */}
              <div className="bg-secondary/20 border border-border/40 rounded-2xl p-6 text-xs text-muted-foreground space-y-2">
                <p className="font-semibold text-foreground">
                  Castelfidardo (AN), Marche, Italia
                </p>
                <p className="leading-relaxed">
                  {lang === "it" ? "Collaborazione da remoto su misura per attività indipendenti, realtà formative e aziende in Italia e nell’Unione Europea." : lang === "fr" ? "Accompagnement à distance pour les activités indépendantes, organismes de formation et entreprises en Italie et à l’étranger." : lang === "es" ? "Colaboración a distancia para actividades independientes, entidades de formación y empresas de Italia y del extranjero." : "Tailored remote collaboration for independent practices, training providers and businesses across Europe."}
                </p>
              </div>
            </div>

            {/* Story text */}
            <div className="lg:col-span-7 space-y-6 text-base sm:text-lg text-foreground/80 leading-relaxed">
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
                {({it:"Esperienza al servizio del tuo lavoro",en:"Experience that supports your work",fr:"Une expérience au service de votre activité",es:"Experiencia al servicio de tu trabajo"})[lang]}
              </h3>
              {a.storyParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </section>



      {/* ── CORE PRINCIPLES & VALUES ── */}
      <section className="py-12 md:py-16">
        <div className="container max-w-5xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
              {collaboration.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {collaboration.items.map(([title, desc], i) => (
              <div
                key={i}
                className="bg-card border border-border/60 rounded-2xl p-7 shadow-sm flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold">
                    {i === 0 ? <Briefcase className="w-5 h-5" aria-hidden="true"/> : i === 1 ? <Globe className="w-5 h-5" aria-hidden="true"/> : <ShieldCheck className="w-5 h-5" aria-hidden="true"/>}
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{title}</h3>
                  <p className="text-xs sm:text-sm text-foreground/75 leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-9 text-center">
            <BookingButton
              size="lg"
              className="px-8 py-6 rounded-full font-bold text-sm uppercase tracking-wider shadow-md"
            >
              <Calendar className="w-4 h-4 mr-2" />
              {dict.nav.bookCall}
            </BookingButton>
          </div>
        </div>
      </section>
    </Layout>
  );
}

