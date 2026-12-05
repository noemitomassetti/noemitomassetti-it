import { useLocation, Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { useSEO } from "@/hooks/useSEO";
import { BookingButton } from "@/components/BookingButton";
import { ContactForm } from "@/components/ContactForm";
import { BlogCoverImage } from "@/components/BlogCoverImage";
import { PUBLICATIONS_VISIBLE, getPublishedBooks } from "@/lib/publicationsCatalog";
import {
  Language,
  getLanguageFromPath,
  getDictionary,
  getHreflangAlternates,
  getLocalizedPath,
} from "@/lib/i18n";
import { getBlogPosts, getBlogPostPath, getBlogIndexPath } from "@/lib/blogData";
import {
  Mail,
  BookOpen,
  Globe,
  PenTool,
  Search,
  Cpu,
  Layout as LayoutIcon,
  CheckCircle2,
  ArrowRight,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function IndexPage() {
  const location = useLocation();
  const lang: Language = getLanguageFromPath(location.pathname);
  const dict = getDictionary(lang);
  const canonicalUrl = `https://www.noemitomassetti.it${getLocalizedPath("home", lang)}`;

  useSEO({
    title: dict.meta.homeTitle,
    description: dict.meta.homeDesc,
    canonical: canonicalUrl,
    alternates: getHreflangAlternates("home"),
    ogType: "website",
  });

  const servicesPath = getLocalizedPath("services", lang);
  const publishedBooks = getPublishedBooks();

  const getServiceIcon = (id: string) => {
    switch (id) {
      case "virtual-assistance":
        return Mail;
      case "translation-localization":
        return Globe;
      case "content-writing":
        return PenTool;
      case "online-research":
        return Search;
      case "digital-support":
        return Cpu;
      case "web-landing":
        return LayoutIcon;
      default:
        return CheckCircle2;
    }
  };

  // One source of truth across the homepage and the dedicated service pages.
  // This prevents a translation from omitting the written quote or changing the workflow.
  const steps = dict.howWeWork.steps.map(step => ({
    number: step.num,
    title: step.title,
    description: step.desc,
  }));

  const blogPosts = getBlogPosts(lang).filter(post => post.published !== false).sort((a,b) => b.dateISO.localeCompare(a.dateISO)).slice(0, 3);

  const faqs = [
    {
      q:
        lang === "it"
          ? "Posso affidarti solo alcune attività?"
          : lang === "fr"
          ? "Puis-je vous confier seulement certaines tâches ?"
          : lang === "es"
          ? "¿Puedo delegarte solo algunas tareas específicas?"
          : "Can I delegate only specific tasks?",
      a:
        lang === "it"
          ? "Sì. Possiamo iniziare anche da una singola esigenza e valutare successivamente se ampliare la collaborazione."
          : lang === "fr"
          ? "Oui. Nous pouvons commencer par un besoin précis et évaluer ensuite l'élargissement de notre collaboration."
          : lang === "es"
          ? "Sí. Podemos empezar por una necesidad puntual y valorar más adelante si ampliamos la colaboración."
          : "Yes. We can begin with a single specific operational need and expand collaboration over time as required.",
    },
    {
      q:
        lang === "it"
          ? "Devo impegnarmi per un numero fisso di ore?"
          : lang === "fr"
          ? "Dois-je m'engager sur un nombre d'heures fixe ?"
          : lang === "es"
          ? "¿Debo comprometerme a un número fijo de horas?"
          : "Do I have to commit to a fixed number of hours?",
      a:
        lang === "it"
          ? "Non necessariamente. Puoi richiedere un intervento a ore, un pacchetto oppure una collaborazione continuativa. Attività, ore e condizioni vengono concordate nel preventivo."
          : lang === "fr"
          ? "Pas nécessairement. Vous pouvez demander une intervention à l'heure, un forfait d'heures ou un accompagnement régulier. Les tâches, les heures et les conditions sont précisées dans le devis."
          : lang === "es"
          ? "No necesariamente. Puedes solicitar un trabajo por horas, un paquete de horas o una colaboración continuada. Las tareas, las horas y las condiciones se concretan en el presupuesto."
          : "Not necessarily. You can request hourly work, an hour package or ongoing support. The agreed tasks, hours and terms will be stated in your written quote.",
    },
    {
      q:
        lang === "it"
          ? "Puoi aiutarmi con comunicazioni in più lingue?"
          : lang === "fr"
          ? "Travaillez-vous avec des clients internationaux ?"
          : lang === "es"
          ? "¿Trabajas con clientes internacionales?"
          : "Are you available for international clients?",
      a:
        lang === "it"
          ? "Sì. Offro traduzioni da e verso l'italiano nelle combinazioni con inglese, francese e spagnolo, revisione linguistica e supporto alle comunicazioni scritte nelle lingue concordate."
          : lang === "fr"
          ? "Oui. Je travaille à distance avec des professionnels et de petites entreprises, en Italie comme à l'étranger. Je propose du secrétariat organisationnel, du back-office, un soutien écrit aux clients et des traductions dans les deux sens entre l’italien et l’anglais, le français et l’espagnol."
          : lang === "es"
          ? "Sí. Trabajo a distancia con profesionales y pequeñas empresas de Italia y del extranjero. Ofrezco secretaría organizativa, back office, atención escrita a clientes y traducción en ambas direcciones entre el italiano y el inglés, francés y español."
          : "Yes. I work remotely with professionals and small businesses in Italy and abroad. My services include organisational secretarial work, operational back office, written support for customers and translation in both directions between Italian and English, French and Spanish.",
    },
    {
      q:
        lang === "it"
          ? "Puoi aiutarmi con il mio sito?"
          : lang === "fr"
          ? "Pouvez-vous m'aider avec mon site internet ?"
          : lang === "es"
          ? "¿Puedes ayudarme con mi página web?"
          : "Can you help me with my website?",
      a:
        lang === "it"
          ? "Sì, per la parte editoriale: posso organizzare, aggiornare e revisionare testi e contenuti di siti e landing page esistenti. Sviluppo tecnico, hosting e manutenzione non fanno parte di questo servizio."
          : lang === "fr"
          ? "Oui, pour la partie éditoriale : je révise, adapte et organise les contenus de sites et de pages de destination existants. Je ne propose pas le développement technique, l’hébergement ou la maintenance web."
          : lang === "es"
          ? "Sí, en la parte editorial: reviso, adapto y organizo textos y contenidos de sitios web y páginas de destino existentes. Este servicio no incluye desarrollo técnico, alojamiento ni mantenimiento web."
          : "Yes, on the editorial side: I review, adapt and organise copy for existing websites and landing pages. Website development, hosting and technical maintenance are not included.",
    },
    {
      q:
        lang === "it"
          ? "Ti occupi di contabilità e fatturazione?"
          : lang === "fr"
          ? "Gérez-vous la comptabilité et la facturation ?"
          : lang === "es"
          ? "¿Te encargas de la contabilidad y facturación?"
          : "Do you handle accounting or invoicing?",
      a:
        lang === "it"
          ? "No. Non offro servizi amministrativi, contabili, di fatturazione o fiscali. Posso invece organizzare documenti e informazioni relativi alle attività operative concordate."
          : lang === "fr"
          ? "Non. Je ne propose ni gestion administrative, ni comptabilité, ni facturation, ni services fiscaux. Je peux toutefois organiser les documents et informations liés aux tâches opérationnelles convenues."
          : lang === "es"
          ? "No. No llevo la contabilidad, la facturación ni los trámites fiscales de una empresa. Sí puedo organizar los documentos y la información necesarios para las tareas de secretaría y back office acordadas."
          : "No. I do not provide business administration, bookkeeping, invoicing or tax services. I can organise documents and information related to agreed operational tasks.",
    },
    {
      q:
        lang === "it"
          ? "Le attività elencate sono tutte incluse?"
          : lang === "fr"
          ? "Toutes les tâches présentées sont-elles incluses ?"
          : lang === "es"
          ? "¿Están incluidas todas las tareas que aparecen en la web?"
          : "Are all the listed activities included in a service?",
      a:
        lang === "it"
          ? "No. Sono esempi delle attività che posso svolgere, non un pacchetto completo. Nel preventivo indico precisamente le prestazioni concordate, gli eventuali materiali da consegnare, i tempi e il compenso."
          : lang === "fr"
          ? "Non. Il s'agit d'exemples de prestations possibles, pas d'un forfait tout compris. Le devis précise les tâches retenues, les éventuels livrables, les délais et les honoraires."
          : lang === "es"
          ? "No. Son ejemplos de tareas que puedo realizar, no un paquete con todo incluido. El presupuesto precisa los servicios acordados, los posibles entregables, los plazos y los honorarios."
          : "No. They illustrate tasks I can take on, not an all-inclusive package. Your written quote will identify the agreed services, any deliverables, deadlines and fees.",
    },
    {
      q:
        lang === "it"
          ? "Come funziona il primo contatto?"
          : lang === "fr"
          ? "Comment fonctionne le premier contact ?"
          : lang === "es"
          ? "¿Cómo es el primer contacto?"
          : "How does the first enquiry work?",
      a:
        lang === "it"
          ? "Descrivi la tua esigenza nel modulo contatti. Valuto il perimetro e ti rispondo per iscritto con eventuali domande e un preventivo, prima di iniziare."
          : lang === "fr"
          ? "Décrivez votre besoin dans le formulaire. Je vous répondrai par écrit, avec les précisions nécessaires et un devis avant toute mission."
          : lang === "es"
          ? "Describe tu necesidad en el formulario. Te responderé por escrito, con las aclaraciones y un presupuesto antes de empezar."
          : "Send a written brief using the contact form. I will reply with any questions and a tailored quote before any work starts.",
    },
  ];

  return (
    <Layout lang={lang}>
      {/* Service-led hero: retain the original palette and portrait, but put work first on small screens. */}
      <section
        id="home"
        className="relative isolate flex flex-col lg:flex-row lg:items-center overflow-hidden lg:min-h-[680px] xl:min-h-[710px] bg-background border-b border-primary/15"
      >
        {/* Portrait follows the service copy on mobile; on desktop it is slightly smaller, vertically centred and softly blended into the brand background. */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none z-0 opacity-40" style={{ backgroundImage: "linear-gradient(rgba(229,192,161,0.075) 1px, transparent 1px), linear-gradient(90deg, rgba(229,192,161,0.075) 1px, transparent 1px)", backgroundSize: "36px 36px", maskImage: "linear-gradient(to right, transparent 12%, black 95%)" }} />
        <div className="relative order-2 lg:order-none lg:absolute lg:inset-0 w-full h-[280px] sm:h-[350px] md:h-[400px] lg:h-full z-0 flex justify-center lg:justify-end lg:items-center lg:pr-[clamp(24px,4vw,72px)] overflow-hidden bg-gradient-to-b from-background to-background/50 lg:bg-none">
          <img
            src="/noemi-tomassetti.webp"
            alt={lang === "it" ? "Noemi Tomassetti, assistente virtuale multilingue" : lang === "fr" ? "Portrait de Noemi Tomassetti, assistante virtuelle italophone" : lang === "es" ? "Retrato de Noemi Tomassetti, asistente virtual en italiano" : "Portrait of Noemi Tomassetti, Italian-speaking virtual assistant"}
            width="1200"
            height="1200"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="block h-full w-full max-w-[460px] object-contain object-center sm:max-w-[490px] lg:h-auto lg:w-[min(40vw,560px)] lg:max-w-[560px] lg:aspect-square lg:object-cover lg:object-center xl:w-[min(38vw,580px)] xl:max-w-[580px] [mask-image:linear-gradient(to_bottom,black_83%,transparent_100%)] lg:[mask-image:radial-gradient(ellipse_78%_82%_at_54%_47%,black_66%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_83%,transparent_100%)] lg:[-webkit-mask-image:radial-gradient(ellipse_78%_82%_at_54%_47%,black_66%,transparent_100%)]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/75 to-transparent z-10 lg:w-[57%] hidden lg:block pointer-events-none" />
        </div>

        {/* Left Hero typography and CTA */}
        <div className="container relative order-1 lg:order-none z-10 px-4 md:px-6 pb-7 pt-10 sm:pt-12 lg:py-16 flex flex-col justify-center">
          <div className="w-full max-w-2xl lg:max-w-[54%] xl:max-w-[56%] animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* SVG Logo: Noemi Tomassetti / VIRTUAL ASSISTANT */}
            <div className="mb-6 md:mb-8 w-full max-w-[280px] sm:max-w-[420px] md:max-w-[520px] lg:max-w-[600px]">
              <svg
                viewBox="0 0 400 68"
                width="100%"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Noemi Tomassetti Virtual Assistant"
                role="img"
              >
                <title>Noemi Tomassetti - Virtual Assistant</title>
                <text
                  x="0"
                  y="42"
                  fontFamily="'Inter', 'Helvetica Neue', Arial, sans-serif"
                  fontWeight="500"
                  fontSize="40"
                  fill="#e5c0a1"
                  textLength="400"
                  lengthAdjust="spacing"
                  style={{ textShadow: "0 2px 4px rgba(0,0,0,0.3)" }}
                >
                  Noemi Tomassetti
                </text>
                <text
                  x="0"
                  y="62"
                  fontFamily="'Inter', 'Helvetica Neue', Arial, sans-serif"
                  fontWeight="300"
                  fontSize="14"
                  fill="rgba(229, 192, 161, 0.9)"
                  letterSpacing="5"
                  textLength="400"
                  lengthAdjust="spacing"
                  style={{ textShadow: "0 1px 2px rgba(0,0,0,0.3)" }}
                >
                  VIRTUAL ASSISTANT
                </text>
              </svg>
            </div>

            <div className="text-base md:text-lg leading-relaxed text-white mb-8 md:mb-10 max-w-xl space-y-4 md:space-y-6">
              <h1 className="font-semibold text-[#e5c0a1] text-2xl sm:text-3xl md:text-4xl leading-tight drop-shadow-md">
                {dict.hero.headline}
              </h1>
              <p className="font-medium text-white text-base sm:text-lg drop-shadow-sm">
                {dict.hero.subtitle}
              </p>
              <div className="space-y-3">
                <p className="font-light text-white/95 text-sm sm:text-base md:text-base lg:text-lg drop-shadow-sm">{dict.hero.desc1}</p>
                {dict.hero.desc2 && (
                  <p className="font-light text-white/95 text-sm sm:text-base md:text-base lg:text-lg drop-shadow-sm">{dict.hero.desc2}</p>
                )}
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-white/95 pt-1" aria-label={lang === "it" ? "Lingue di lavoro: italiano, inglese, francese e spagnolo" : lang === "fr" ? "Langues de travail : italien, anglais, français et espagnol" : lang === "es" ? "Idiomas de trabajo: italiano, inglés, francés y español" : "Working languages: Italian, English, French and Spanish"}>
                <span className="font-semibold text-[#e5c0a1]">
                  {lang === "it" ? "Lingue di lavoro:" : lang === "fr" ? "Langues de travail :" : lang === "es" ? "Idiomas de trabajo:" : "Working languages:"}
                </span>{" "}
                <span>
                  {lang === "it" ? "Italiano · Inglese · Francese · Spagnolo"
                    : lang === "fr" ? "Italien · Anglais · Français · Espagnol"
                    : lang === "es" ? "Italiano · Inglés · Francés · Español"
                    : "Italian · English · French · Spanish"}
                </span>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <BookingButton
                size="lg"
                aria-label={dict.hero.ctaButton || "RICHIEDI UN PREVENTIVO"}
                className="min-h-12 whitespace-normal text-center leading-snug text-sm md:text-base px-5 py-4 sm:px-8 rounded-md font-semibold shadow-[0_0_15px_rgba(229,192,161,0.2)] w-full sm:w-auto bg-[#e5c0a1] text-[#0a2d26] hover:bg-[#e5c0a1] hover:scale-105 hover:shadow-[0_0_25px_rgba(229,192,161,0.4)] uppercase tracking-wide transition-all duration-300"
              >
                {dict.hero.ctaButton || "RICHIEDI UN PREVENTIVO"}
              </BookingButton>
              <a href="#servizi" className="inline-flex min-h-12 items-center justify-center rounded-md border border-[#e5c0a1]/70 px-6 py-3.5 text-center text-sm md:text-base font-semibold text-[#e5c0a1] hover:bg-[#e5c0a1]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e5c0a1]">
                {lang === "it" ? "Scopri i servizi" : lang === "fr" ? "Découvrir les services" : lang === "es" ? "Ver los servicios" : "Explore services"}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SERVIZI — immediatamente dopo la presentazione */}
      <section id="servizi" className="container px-4 md:px-6 py-12 md:py-16 scroll-mt-24">
        <div className="max-w-3xl mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-3">{lang === "it" ? "Come posso aiutarti" : lang === "fr" ? "Comment puis-je vous aider ?" : lang === "es" ? "Cómo puedo ayudarte" : "How I can help"}</h2>
          <p className="text-base md:text-lg text-foreground/85 leading-relaxed">{lang === "it" ? "Scegli un servizio per scoprire le attività disponibili e consultare esempi di lavoro completi." : lang === "fr" ? "Choisissez un service pour découvrir les prestations et consulter des réalisations complètes." : lang === "es" ? "Elige un servicio para conocer las tareas disponibles y consultar trabajos completos." : "Choose a service to explore the work I can take on and view complete examples."}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {dict.servicesSection.categories.map(svc => {
            const Icon = getServiceIcon(svc.id);
            return (
              <article key={svc.id} className="bg-card rounded-xl border border-border/70 p-5 md:p-6 flex flex-col gap-3">
                <div className="flex gap-3 items-center">
                  <Icon aria-hidden="true" className="w-5 h-5 text-primary shrink-0" />
                  <h3 className="font-semibold text-lg text-primary">{svc.title}</h3>
                </div>
                <p className="text-sm md:text-base text-foreground/80 leading-relaxed flex-1">{svc.subtitle}</p>
                <div className="flex flex-wrap gap-x-5 gap-y-2 mt-1">
                  <Link to={`${servicesPath}#${svc.id}`} className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
                    {lang === "it" ? "Dettagli del servizio" : lang === "fr" ? "Détails du service" : lang === "es" ? "Detalles del servicio" : "Service details"}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link to={`${getLocalizedPath("portfolio",lang)}#portfolio-${svc.id}`} className="text-sm font-medium text-foreground/85 hover:text-primary hover:underline inline-flex items-center gap-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
                    {lang === "it" ? "Esempi completi" : lang === "fr" ? "Exemples complets" : lang === "es" ? "Trabajos completos" : "Complete examples"}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* CHI SONO — approfondimenti nella pagina dedicata */}
      <section id="chi-sono" className="bg-muted/50 border-y border-border/30 py-10 md:py-14 scroll-mt-24">
        <div className="container px-4 md:px-6 max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-3">{lang === "it" ? "Piacere, sono Noemi." : lang === "fr" ? "Enchantée, je suis Noemi." : lang === "es" ? "Encantada, soy Noemi." : "Hello, I'm Noemi."}</h2>
          <p className="text-base md:text-lg text-foreground/85 leading-relaxed mb-5">
            {lang === "it" ? "Il mio percorso professionale comprende attività organizzative, back office e rapporto con i clienti. A queste esperienze affianco una laurea in Mediazione Linguistica e una formazione specialistica in traduzione." : lang === "fr" ? "Mon parcours comprend des fonctions d’organisation, de back-office et de relation client, ainsi qu’une formation universitaire en médiation linguistique et en traduction spécialisée." : lang === "es" ? "Mi trayectoria combina experiencia en organización, back office y atención al cliente con estudios universitarios de Mediación Lingüística y formación especializada en traducción." : "My professional background includes organisational work, back-office tasks and customer communication. I also hold a degree in Language Mediation and postgraduate training in specialised translation."}
          </p>
          <Link to={getLocalizedPath("about",lang)} className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            {lang === "it" ? "Scopri chi sono" : lang === "fr" ? "En savoir plus" : lang === "es" ? "Conoce mi trayectoria" : "Read more about me"} <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* COLLABORAZIONE — quattro passaggi, senza duplicare i dettagli */}
      <section id="collaborazione" className="container px-4 md:px-6 py-12 md:py-16 scroll-mt-24">
        <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-6">{lang === "it" ? "Come iniziamo" : lang === "fr" ? "Comment démarrer" : lang === "es" ? "Cómo empezamos" : "How we get started"}</h2>
        <ol className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {steps.map(step => (
            <li key={step.number} className="rounded-xl border border-border/70 bg-card p-5">
              <span className="text-xs font-bold tracking-wider text-primary">{step.number}</span>
              <h3 className="text-base md:text-lg font-semibold text-foreground mt-2 mb-2">{step.title}</h3>
              <p className="text-sm leading-relaxed text-foreground/80">{step.description}</p>
            </li>
          ))}
        </ol>
        <div className="mt-7">
          <BookingButton size="lg" className="px-8 py-5 rounded-md font-semibold bg-primary text-primary-foreground">
            {dict.hero.ctaButton}
          </BookingButton>
        </div>
      </section>

      {/* PORTFOLIO — invito sintetico, esempi completi nella pagina dedicata */}
      <section className="bg-muted/50 border-y border-border/30 py-10 md:py-14">
        <div className="container px-4 md:px-6 max-w-4xl mx-auto flex flex-col md:flex-row md:items-center gap-5 md:gap-8 md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-3">{lang === "it" ? "Esempi di lavoro" : lang === "fr" ? "Exemples de travaux" : lang === "es" ? "Muestras de trabajo" : "Original work samples"}</h2>
            <p className="text-base md:text-lg text-foreground/85 leading-relaxed">
              {lang === "it" ? "Nel portfolio trovi esempi completi e originali di back office, comunicazioni professionali, traduzioni e revisioni. Sono lavori dimostrativi, non incarichi commissionati da clienti." : lang === "fr" ? "Découvrez des exemples originaux et complets de back-office, de communication, de traduction et de révision. Ce sont des travaux de démonstration, et non des missions commandées par des clients." : lang === "es" ? "Consulta ejemplos originales y completos de back office, comunicación, traducción y revisión. Son trabajos demostrativos, no encargos de clientes reales." : "Explore complete, original examples of back-office documents, business communication, translation and editing. These are demonstration pieces, not commissioned client work."}
            </p>
          </div>
          <Link to={getLocalizedPath("portfolio",lang)} className="shrink-0 inline-flex justify-center items-center gap-2 rounded-md bg-primary text-primary-foreground px-6 py-3.5 font-semibold text-sm hover:opacity-90">
            {lang === "it" ? "Esplora il portfolio" : lang === "fr" ? "Voir le portfolio" : lang === "es" ? "Ver el portfolio" : "View portfolio"}
            <ArrowRight className="w-4 h-4" aria-hidden="true"/>
          </Link>
        </div>
      </section>

      {PUBLICATIONS_VISIBLE && (
        <section aria-labelledby="books-home-title" className="border-y border-border/40 bg-card/35">
          <div className="container px-4 md:px-6 py-10 md:py-14">
            <div className="max-w-6xl mx-auto rounded-2xl border border-primary/25 bg-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-3xl">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary mb-3">
                  <BookOpen className="w-4 h-4" aria-hidden="true"/>
                  {lang === "it" ? "Libri e pubblicazioni" : lang === "fr" ? "Livres et publications" : lang === "es" ? "Libros y publicaciones" : "Books & publications"}
                </p>
                <h2 id="books-home-title" className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
                  {publishedBooks.length > 0
                    ? (lang === "it" ? "I miei libri per comunicare e lavorare meglio" : lang === "fr" ? "Mes livres pour mieux communiquer au travail" : lang === "es" ? "Mis libros para comunicarte mejor en el trabajo" : "My practical language and communication books")
                    : "Business English in Practice"}
                </h2>
                <p className="text-sm sm:text-base text-foreground/80 leading-relaxed">
                  {publishedBooks.length > 0
                    ? (lang === "it" ? "Guide pratiche e strumenti editoriali. Consulta i titoli disponibili e acquista attraverso le relative pagine Amazon." : lang === "fr" ? "Des guides pratiques à découvrir et à acheter sur leurs pages Amazon." : lang === "es" ? "Guías prácticas para descubrir y comprar en sus páginas de Amazon." : "Practical guides and editorial resources, available to buy through their Amazon listings.")
                    : (lang === "it" ? "Un prontuario bilingue di inglese professionale, con esempi e risposte per le situazioni di lavoro. In preparazione: non è ancora in vendita." : lang === "fr" ? "Un guide bilingue d’anglais professionnel avec des exemples adaptés au travail. En préparation : pas encore en vente." : lang === "es" ? "Una guía bilingüe de inglés profesional con ejemplos para el trabajo. En preparación: todavía no está a la venta." : "An Italian–English guide to practical workplace communication. In preparation: not yet for sale.")}
                </p>
              </div>
              <Link to={getLocalizedPath("publications", lang)}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                {lang === "it" ? "Scopri i libri" : lang === "fr" ? "Découvrir les livres" : lang === "es" ? "Descubre los libros" : "Explore the books"}
                <ArrowRight className="w-4 h-4" aria-hidden="true"/>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ── SECTION 10: BLOG & RISORSE (#blog) ── */}
      <section
        id="blog"
        className="bg-muted/50 border-y border-border/30 scroll-mt-16 animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-both"
      >
        <div className="container px-4 md:px-6 py-10 md:py-14">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">
              {lang === "it" ? "Blog e risorse" : lang === "fr" ? "Blog et ressources" : lang === "es" ? "Blog y recursos" : "Blog and resources"}
            </h2>
            <p className="text-base md:text-lg text-foreground/80">
              {lang === "it" ? "Articoli su organizzazione del lavoro, comunicazione professionale e lingue." : lang === "fr" ? "Articles sur l’assistance virtuelle en italien, l’organisation et la communication professionnelle." : lang === "es" ? "Artículos sobre asistencia virtual en italiano, organización y comunicación profesional." : "Articles on Italian-speaking virtual assistance, organisation and professional communication."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <div
                key={post.id}
                className="flex flex-col h-full bg-background border border-border/50 rounded-2xl hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5 overflow-hidden group"
              >
                <div className="h-44 w-full overflow-hidden">
                  <BlogCoverImage post={post} lang={lang} compact/>
                </div>
                <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-primary">
                        {post.category}
                      </span>
                      <span className="text-xs text-muted-foreground">{post.date}</span>
                    </div>
                    <h3 className="text-base font-bold text-card-foreground leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-sm text-card-foreground/80 mt-2 line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-2">
                    <Button
                      variant="outline"
                      className="w-full text-xs font-semibold uppercase tracking-wider border-border/60 hover:border-primary text-foreground hover:text-primary"
                      asChild
                    >
                      <Link to={getBlogPostPath(post.slug,lang)}>
                        {lang === "it" ? "Leggi l’articolo" : lang === "fr" ? "Lire l’article" : lang === "es" ? "Leer el artículo" : "Read article"}
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button
              asChild
              variant="outline"
              className="border-primary/50 text-primary hover:bg-primary/10 rounded-md px-6 py-4 text-xs font-bold uppercase tracking-wider"
            >
              <Link to={getBlogIndexPath(lang)}>
                {lang === "it" ? "Vedi tutti gli articoli" : lang === "fr" ? "Tous les articles" : lang === "es" ? "Todos los artículos" : "All articles"}
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── SECTION 11: FAQ (#faq) ── */}
      <section
        id="faq"
        className="scroll-mt-16 animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-both"
      >
        <div className="container px-4 md:px-6 py-12 md:py-20 max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-4">
              {lang === "it" ? "Domande frequenti" : lang === "fr" ? "Questions fréquentes" : lang === "es" ? "Preguntas frecuentes" : "Frequently asked questions"}
            </h2>
            <p className="text-base md:text-lg text-foreground/80">
              {lang === "it" ? "Tutto quello che è utile sapere prima di iniziare a collaborare." : lang === "fr" ? "Les réponses aux questions essentielles avant de collaborer." : lang === "es" ? "Respuestas a las preguntas más habituales antes de colaborar." : "Essential information before we start working together."}
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.filter((_,idx) => [0,1,5,6].includes(idx)).map((faq, idx) => (
              <AccordionItem
                key={idx}
                value={`faq-${idx}`}
                className="bg-background border border-border rounded-xl px-6 data-[state=open]:border-primary/50 transition-colors"
              >
                <AccordionTrigger className="text-left text-base md:text-lg font-medium text-foreground hover:text-primary py-4 hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-foreground/80 text-base leading-relaxed pb-4">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CONTATTO — una richiesta chiara e un solo modulo */}
      <section id="contatti" className="bg-muted/50 border-t border-border/30 py-12 md:py-16 scroll-mt-24">
        <div className="container px-4 md:px-6 max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-3">{lang === "it" ? "Parliamo della tua attività" : lang === "fr" ? "Parlons de vos activités avec l’Italie" : lang === "es" ? "Hablemos de tu actividad con Italia" : "Let's discuss your work with Italy"}</h2>
          <p className="text-base md:text-lg text-foreground/85 max-w-3xl mb-9 leading-relaxed">
            {lang === "it" ? "Descrivimi il supporto che cerchi. Ti risponderò per iscritto per chiarire attività, tempi e preventivo." : lang === "fr" ? "Décrivez le soutien dont vous avez besoin en italien. Je vous répondrai par écrit pour préciser les tâches, les délais et le devis." : lang === "es" ? "Cuéntame qué apoyo necesitas en italiano. Te responderé por escrito para concretar las tareas, los plazos y el presupuesto." : "Tell me what kind of Italian-speaking support you need. I'll reply in writing to clarify scope, timing and a quote."}
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-8">
              <ContactForm lang={lang} />
            </div>
            <aside className="lg:col-span-4 rounded-xl border border-border/70 bg-card p-5 md:p-6 space-y-4">
              <h3 className="font-semibold text-lg text-primary">{lang === "it" ? "Contatti diretti" : lang === "fr" ? "Contact direct" : lang === "es" ? "Contacto directo" : "Direct contact"}</h3>
              <a href="mailto:info@noemitomassetti.it" className="flex gap-2 items-center text-sm text-foreground hover:text-primary break-all">
                <Mail className="w-4 h-4 shrink-0 text-primary" aria-hidden="true"/> info@noemitomassetti.it
              </a>
              <a href="tel:+393884718600" className="flex gap-2 items-center text-sm text-foreground hover:text-primary">
                <Phone className="w-4 h-4 shrink-0 text-primary" aria-hidden="true"/> +39 388 471 8600
              </a>
              <p className="text-sm text-foreground/75">{lang === "it" ? "Lavoro da remoto da Castelfidardo (AN)." : lang === "fr" ? "Services à distance depuis Castelfidardo, en Italie." : lang === "es" ? "Servicios a distancia desde Castelfidardo, Italia." : "Remote support from Castelfidardo, Italy."}</p>
            </aside>
          </div>
        </div>
      </section>
    </Layout>
  );
}
