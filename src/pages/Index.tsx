import { useLocation, Link } from "react-router-dom";
import { useState } from "react";
import { Layout } from "@/components/Layout";
import { PUBLIC_SERVICE_COPY } from "@/lib/publicServiceCopy";
import { useSEO } from "@/hooks/useSEO";
import { BookingButton } from "@/components/BookingButton";
import { ContactForm } from "@/components/ContactForm";
import { PricingSection } from "@/components/PricingSection";
import { PUBLICATIONS_VISIBLE, getPublishedBooks } from "@/lib/publicationsCatalog";
import { SERVICE_DECISION_PATHS } from "@/lib/serviceDecisionPaths";
import { getPortfolioDocumentPath } from "@/lib/portfolioDocumentPaths";
import {
  Language,
  getLanguageFromPath,
  getDictionary,
  getHreflangAlternates,
  getLocalizedPath,
} from "@/lib/i18n";
import { getBlogPosts, isBlogPostPublic, getBlogPostPath, getBlogIndexPath } from "@/lib/blogData";
import {
  Mail,
  BookOpen,
  Globe,
  PenTool,
  Search,
  Cpu,
  Layout as LayoutIcon,
  CheckCircle2,
  Clock,
  Briefcase,
  GraduationCap,
  Sparkles,
  Star,
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  Bot,
  MapPin,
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
  const [editorialPortraitUnavailable, setEditorialPortraitUnavailable] = useState(false);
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
  const resourcesPath = getLocalizedPath("resources", lang);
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

  const delegationBenefits = [
    {
      title:
        lang === "it"
          ? "Lavorare con più ordine"
          : lang === "fr"
          ? "Travailler avec plus d'ordre"
          : lang === "es"
          ? "Trabajar con más orden"
          : "Work with greater clarity",
      description:
        lang === "it"
          ? "Avere una gestione più organizzata delle attività quotidiane."
          : lang === "fr"
          ? "Bénéficier d'une organisation fluide pour vos activités quotidiennes."
          : lang === "es"
          ? "Disfrutar de una gestión más estructurada en el día a día."
          : "Keep day-to-day tasks organised and easier to follow.",
    },
    {
      title:
        lang === "it"
          ? "Recuperare tempo"
          : lang === "fr"
          ? "Gagner du temps précieux"
          : lang === "es"
          ? "Recuperar tiempo"
          : "Make more time for your work",
      description:
        lang === "it"
          ? "Ridurre il tempo dedicato alle attività operative e organizzative."
          : lang === "fr"
          ? "Réduire le temps consacré aux tâches opérationnelles et organisationnelles."
          : lang === "es"
          ? "Reducir el tiempo dedicado a tareas operativas y de organización."
          : "Spend less time on repetitive operational and organisational tasks.",
    },
    {
      title:
        lang === "it"
          ? "Essere più presente per i tuoi clienti"
          : lang === "fr"
          ? "Être plus disponible pour vos clients"
          : lang === "es"
          ? "Estar más presente para tus clientes"
          : "Be fully present for your clients",
      description:
        lang === "it"
          ? "Senza dover interrompere continuamente il tuo lavoro."
          : lang === "fr"
          ? "Sans devoir interrompre continuellement votre travail principal."
          : lang === "es"
          ? "Sin tener que interrumpir constantemente tu trabajo de fondo."
          : "Spend less time switching between client work and routine tasks.",
    },
    {
      title:
        lang === "it"
          ? "Avere un punto di riferimento"
          : lang === "fr"
          ? "Avoir un repère de confiance"
          : lang === "es"
          ? "Contar con un punto de referencia"
          : "Have a reliable point of contact",
      description:
        lang === "it"
          ? "Una persona con cui coordinarti e a cui affidare attività definite."
          : lang === "fr"
          ? "Une professionnelle à qui confier des tâches précises, selon vos besoins."
          : lang === "es"
          ? "Una persona de confianza con quien coordinar tareas definidas."
          : "A professional you can delegate clearly defined tasks to.",
    },
  ];

  const experienceItems = [
    {
      icon: Clock,
      title:
        lang === "it"
          ? "Oltre 20 anni di esperienza"
          : lang === "fr"
          ? "Plus de 20 ans d'expérience"
          : lang === "es"
          ? "Más de 20 años de experiencia"
          : "Over 20 years of experience",
      description:
        lang === "it"
          ? "Un percorso professionale maturato attraverso attività organizzative, linguistiche e di supporto."
          : lang === "fr"
          ? "Un parcours riche forgé dans l'organisation, le support opérationnel et les langues."
          : lang === "es"
          ? "Una trayectoria sólida en labores organizativas, lingüísticas y de soporte."
          : "A professional background spanning organisational, customer-facing and language-related roles.",
    },
    {
      icon: GraduationCap,
      title:
        lang === "it"
          ? "Una formazione specialistica"
          : lang === "fr"
          ? "Une formation spécialisée"
          : lang === "es"
          ? "Una formación especializada"
          : "Specialist language training",
      description:
        lang === "it"
          ? "Laurea in Discipline della Mediazione Linguistica (110 e lode), Università degli Studi di Macerata\nMaster di I livello in Traduzione Specialistica – Inglese, SSML Ancona"
          : lang === "fr"
          ? "Diplôme universitaire italien en médiation linguistique (110/110 avec mention d’honneur), Université de Macerata\nMaster italien de premier niveau en traduction spécialisée – anglais, SSML Ancona"
          : lang === "es"
          ? "Título universitario italiano en Mediación Lingüística (110/110 con mención de honor), Universidad de Macerata\nMáster italiano de primer nivel en Traducción Especializada – inglés, SSML Ancona"
          : "Degree in Language Mediation (110/110 with honours), University of Macerata\nFirst-level Italian master’s qualification in Specialised Translation (English), SSML Ancona",
    },
    {
      icon: Globe,
      title:
        lang === "it"
          ? "Quattro lingue di lavoro"
          : lang === "fr"
          ? "Quatre langues de travail"
          : lang === "es"
          ? "Cuatro idiomas de trabajo"
          : "Four working languages",
      description:
        lang === "it"
          ? "Italiano, inglese, francese e spagnolo."
          : lang === "fr"
          ? "Italien, anglais, français et espagnol."
          : lang === "es"
          ? "Italiano, inglés, francés y español."
          : "Italian, English, French, and Spanish.",
    },
    {
      icon: CheckCircle2,
      title:
        lang === "it"
          ? "Un approccio concreto"
          : lang === "fr"
          ? "Une approche concrète"
          : lang === "es"
          ? "Un enfoque práctico"
          : "A pragmatic approach",
      description:
        lang === "it"
          ? "Organizzazione, precisione, attenzione alle comunicazioni e alle esigenze delle persone con cui lavoro."
          : lang === "fr"
          ? "Rigueur, discrétion et écoute attentive pour s'adapter parfaitement à vos habitudes."
          : lang === "es"
          ? "Organización, rigor y atención a los detalles y necesidades de cada persona."
          : "Careful work, discretion and clear communication, adapted to the way you work.",
    },
  ];

  const targets = [
    {
      icon: Briefcase,
      title:
        lang === "it"
          ? "Professionisti e consulenti"
          : lang === "fr"
          ? "Professionnels et consultants"
          : lang === "es"
          ? "Profesionales y consultores"
          : "Professionals & Consultants",
      description:
        lang === "it"
          ? "Se lavori su appuntamento o gestisci direttamente i tuoi clienti, posso supportarti nella gestione di agenda, email, richieste e comunicazioni."
          : lang === "fr"
          ? "Si vous travaillez sur rendez-vous, je peux organiser votre agenda, vos courriels et les demandes de vos clients selon vos consignes."
          : lang === "es"
          ? "Si trabajas con citas o clientes directos, te ayudo a gestionar agenda, correos y comunicaciones."
          : "If your work involves appointments and customers, I can manage agreed scheduling, email organisation and professional correspondence.",
    },
    {
      icon: GraduationCap,
      title:
        lang === "it"
          ? "Formatori e creatori di corsi"
          : lang === "fr"
          ? "Formateurs et créateurs de cours"
          : lang === "es"
          ? "Formadores y creadores de cursos"
          : "Trainers & Course Creators",
      description:
        lang === "it"
          ? "Posso aiutarti nell'organizzazione di corsi ed eventi, nelle iscrizioni, nelle comunicazioni e nel rapporto con i partecipanti."
          : lang === "fr"
          ? "Je vous accompagne dans la coordination des inscriptions, la préparation des supports et les échanges avec les participants."
          : lang === "es"
          ? "Te acompaño en la coordinación de cursos, inscripciones, avisos y atención a los participantes."
          : "I can help coordinate courses and events, manage registrations and prepare communications for participants.",
    },
    {
      icon: Clock,
      title:
        lang === "it"
          ? "Piccole aziende e studi professionali"
          : lang === "fr"
          ? "Petites entreprises et cabinets professionnels"
          : lang === "es"
          ? "Pequeñas empresas y despachos"
          : "Small businesses and professional practices",
      description:
        lang === "it"
          ? "Un supporto operativo per le attività di segreteria, organizzazione e back office che richiedono tempo e continuità."
          : lang === "fr"
          ? "Un soutien fiable pour le secrétariat organisationnel, le classement documentaire et le back-office opérationnel."
          : lang === "es"
          ? "Un respaldo continuo para secretaría, organización de datos y gestiones de back office."
          : "Practical organisational and back-office support for agreed day-to-day activities.",
    },
    {
      icon: Globe,
      title:
        lang === "it"
          ? "Professionisti che lavorano con l'estero"
          : lang === "fr"
          ? "Professionnels travaillant à l’international"
          : lang === "es"
          ? "Profesionales con actividad internacional"
          : "Professionals Working Internationally",
      description:
        lang === "it"
          ? "Traduco dall’italiano verso l’inglese, il francese e lo spagnolo e da queste lingue verso l’italiano. Supporto inoltre le comunicazioni professionali con interlocutori internazionali."
          : lang === "fr"
          ? "Je traduis dans les deux sens entre l’italien et l’anglais, le français et l’espagnol. J’accompagne également les échanges écrits convenus avec vos clients et interlocuteurs professionnels que vous avez identifiés."
          : lang === "es"
          ? "Traduzco en ambas direcciones entre el italiano y el inglés, francés y español. También apoyo las comunicaciones escritas acordadas con tus clientes y contactos profesionales existentes."
          : "I translate in both directions between Italian and English, French and Spanish. I also support agreed written communication with customers and professional contacts.",
    },
  ];

  const steps = [
    { number: "01", icon: Mail, title: ({it: "Mi racconti le tue esigenze", en: "Tell me what you need", fr: "Présentez-moi vos besoins", es: "Cuéntame qué necesitas"})[lang], description: ({it: "Descrivimi il servizio di cui hai bisogno, i tuoi obiettivi e le eventuali scadenze.", en: "Describe the service you need, your objectives and any deadlines.", fr: "Précisez le service recherché, vos objectifs et vos éventuelles échéances.", es: "Descríbeme el servicio que necesitas, tus objetivos y los plazos previstos."})[lang] },
    { number: "02", icon: Search, title: ({it: "Valuto la tua richiesta", en: "I review your request", fr: "J’étudie votre demande", es: "Valoro tu solicitud"})[lang], description: ({it: "Analizzo le tue esigenze e individuo il supporto più adatto al tuo incarico.", en: "I review your needs and identify how I can best support your project.", fr: "J’analyse vos besoins et identifie les prestations adaptées à votre projet.", es: "Analizo tus necesidades y determino cómo puedo ayudarte."})[lang] },
    { number: "03", icon: Briefcase, title: ({it: "Concordiamo il preventivo", en: "We agree the quote", fr: "Nous validons le devis", es: "Acordamos el presupuesto"})[lang], description: ({it: "Definiamo attività, modalità di collaborazione, tempi di consegna e compenso.", en: "We agree the scope, working arrangements, deadlines and fees.", fr: "Nous convenons des prestations, des modalités de collaboration, des délais et des honoraires.", es: "Acordamos las tareas, las condiciones de colaboración, los plazos y los honorarios."})[lang] },
    { number: "04", icon: CheckCircle2, title: ({it: "Avviamo il lavoro", en: "Work begins", fr: "La mission commence", es: "Empezamos a trabajar"})[lang], description: ({it: "Mi occupo delle attività concordate, mantenendoti aggiornato sul loro avanzamento.", en: "I carry out the agreed work and keep you informed of progress.", fr: "Je réalise les prestations convenues et vous tiens au courant de leur avancement.", es: "Me ocupo de las tareas acordadas y te mantengo al tanto de su evolución."})[lang] },
  ];

  const blogPosts = getBlogPosts(lang).filter(post => isBlogPostPublic(post)).sort((a,b) => b.dateISO.localeCompare(a.dateISO)).slice(0, 3);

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
          ? "Lavori anche con clienti internazionali?"
          : lang === "fr"
          ? "Travaillez-vous avec des clients internationaux ?"
          : lang === "es"
          ? "¿Trabajas con clientes internacionales?"
          : "Are you available for international clients?",
      a:
        lang === "it"
          ? "Sì. Lavoro da remoto con professionisti italiani e attività estere che hanno già clienti o progetti in Italia. Offro traduzioni professionali in entrambe le direzioni tra italiano, inglese, francese e spagnolo, adattamento dei contenuti per il pubblico italiano o estero e supporto scritto ai clienti in italiano, inglese, francese e spagnolo."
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
          : "Do you handle accounting and fiscal filings?",
      a:
        lang === "it"
          ? "No. Non offro servizi amministrativi, contabili, di fatturazione o fiscali. Posso invece organizzare documenti e informazioni relativi alle attività operative concordate."
          : lang === "fr"
          ? "Non. Je ne propose ni gestion administrative, ni comptabilité, ni facturation, ni services fiscaux. Je peux toutefois organiser les documents et informations liés aux tâches opérationnelles convenues."
          : lang === "es"
          ? "No. No ofrezco servicios administrativos, contables, de facturación ni fiscales. Sí puedo organizar documentos e información vinculados a las tareas operativas acordadas."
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
      <section id="home" className="nt-hero relative isolate overflow-hidden text-[#fbf6ed]">
        <svg aria-hidden="true" focusable="false" width="0" height="0" className="pointer-events-none absolute overflow-hidden"><defs><filter id="noemi-editorial-chroma-key" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  12.75 -6.375 -6.375 0 1.5" /></filter></defs></svg>
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="nt-hero-grid grid items-center gap-8 pt-10 pb-8 md:pt-14 md:pb-12 lg:pt-16 lg:pb-14 md:grid-cols-[minmax(0,1.65fr)_minmax(0,.8fr)] lg:gap-16">
            <div className="min-w-0">
              <p className="nt-kicker mb-4">{{it:"Assistenza virtuale · Traduzione · Comunicazione",en:"Virtual assistance · Translation · Italian communication",fr:"Assistance virtuelle · Traduction · Communication en italien",es:"Asistencia virtual · Traducción · Comunicación en italiano"}[lang]}</p>
              <h1 className="nt-display max-w-[900px]">{{it:"Assistenza virtuale e traduzione.",en:"Virtual assistance and translation.",fr:"Assistance virtuelle et traduction.",es:"Asistencia virtual y traducción."}[lang]} <span className="nt-display-accent">{{it:"Più tempo per il tuo lavoro.",en:"More time for your business.",fr:"Plus de temps pour votre activité.",es:"Más tiempo para tu actividad."}[lang]}</span></h1>
              <p className="mt-5 max-w-[690px] text-[16px] sm:text-[18px] leading-relaxed text-[#d9e3dd]">{{it:"Supporto professionisti e aziende nella gestione operativa, nelle comunicazioni con i clienti e nella traduzione di documenti e contenuti. Da remoto, in italiano, inglese, francese e spagnolo.",en:"Native Italian speaker supporting businesses with Italian-language customer communication, translation, content and day-to-day organisational tasks. Reliable remote collaboration, with a clearly agreed scope.",fr:"Italienne de langue maternelle, j’accompagne les entreprises dans leurs échanges écrits avec le marché italien, la traduction, les contenus et l’organisation quotidienne. Une collaboration à distance, au périmètre défini.",es:"Italiana nativa, apoyo a empresas en la comunicación escrita con el mercado italiano, la traducción, los contenidos y la organización diaria. Colaboración profesional a distancia con un alcance acordado."}[lang]}</p>
              <div className="mt-6 grid gap-2 sm:grid-cols-3 text-[13px] text-[#e2ece4]">
                {({it:["Richieste e scadenze sotto controllo","Documenti e testi pronti all’uso","Comunicazioni chiare in quattro lingue"],en:["Organised tasks and deadlines","Ready-to-use documents and copy","Clear communication in four languages"],fr:["Demandes et délais suivis","Documents et textes prêts à l’emploi","Échanges clairs en quatre langues"],es:["Solicitudes y plazos organizados","Documentos y textos listos para usar","Comunicación clara en cuatro idiomas"]})[lang].map(item=><div key={item} className="flex items-start gap-2 border-t border-[#d4b69c]/30 pt-3"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#e7c6a9]" aria-hidden="true"/><span>{item}</span></div>)}
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <BookingButton lang={lang} size="lg" className="nt-primary-cta h-auto min-h-[50px] rounded-lg px-5 py-3.5 text-sm font-semibold shadow-none">{{it:"Richiedi un preventivo",en:"Request a quote",fr:"Demander un devis",es:"Solicitar presupuesto"}[lang]}<ArrowRight className="ml-2 h-4 w-4 shrink-0" aria-hidden="true"/></BookingButton>
                <Link to={getLocalizedPath("portfolio",lang)} className="nt-outline-cta group inline-flex min-h-[50px] items-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold">{{it:"Esplora il portfolio",en:"Explore my portfolio",fr:"Découvrir mon portfolio",es:"Explorar mi portfolio"}[lang]}<ArrowRight className="h-4 w-4" aria-hidden="true"/></Link>
                <Link to={servicesPath} className="inline-flex min-h-[44px] items-center px-2 text-sm text-[#ead0b7] hover:underline underline-offset-4">{{it:"Tutti i servizi",en:"All services",fr:"Toutes les prestations",es:"Todos los servicios"}[lang]}</Link>
              </div>
            </div>
            <figure className="nt-portrait mx-auto w-full max-w-[235px] sm:max-w-[264px] md:max-w-[280px] lg:max-w-[312px]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-[44%] rounded-b-md">
              {editorialPortraitUnavailable ? <img src="/noemi-ritratto-approvato.webp" alt="Noemi Tomassetti" width="1122" height="1402" loading="eager" decoding="async" fetchPriority="high" className="absolute inset-0 h-full w-full object-contain" style={{maskImage:"url('/noemi-ritratto-maschera.png')",WebkitMaskImage:"url('/noemi-ritratto-maschera.png')",maskSize:"100% 100%",WebkitMaskSize:"100% 100%",maskRepeat:"no-repeat",WebkitMaskRepeat:"no-repeat"}}/> : <img src="/noemi-ritratto-editoriale.webp" alt="Noemi Tomassetti" width="1024" height="1536" loading="eager" decoding="async" fetchPriority="high" onError={()=>setEditorialPortraitUnavailable(true)} className="absolute inset-0 h-full w-full object-cover object-[center_33%]" style={{filter:"url(#noemi-editorial-chroma-key)",maskImage:"linear-gradient(to bottom, black 80%, transparent 100%)",WebkitMaskImage:"linear-gradient(to bottom, black 80%, transparent 100%)"}}/>}
              </div>
              <figcaption className="border-t border-[#e5c4a4]/30 pt-4 text-center"><p className="font-serif text-xl text-[#f5e1ca]">Noemi Tomassetti</p><p className="mt-1 text-[12px] text-[#cbd9d0]">{{it:"Assistente virtuale e traduttrice",en:"Virtual assistant & translator",fr:"Assistante virtuelle et traductrice",es:"Asistente virtual y traductora"}[lang]}</p></figcaption>
            </figure>
          </div>
          <div className="nt-heritage grid grid-cols-1 divide-y divide-[#c4d6c6]/15 border-t border-[#d3e2d9]/20 py-2 sm:grid-cols-3 sm:divide-y-0 sm:divide-x">
            <div className="py-4 sm:pr-5"><p className="text-2xl font-serif text-[#f4d0ae]">20+</p><p className="text-sm text-[#e0e8df]">{{it:"anni di esperienza lavorativa",en:"years of professional experience",fr:"ans d’expérience professionnelle",es:"años de experiencia profesional"}[lang]}</p></div>
            <div className="py-4 sm:px-5"><p className="text-2xl font-serif text-[#f4d0ae]">{{it:"4 lingue",en:"4 languages",fr:"4 langues",es:"4 idiomas"}[lang]}</p><p className="text-sm text-[#e0e8df]">{{it:"Italiano · Inglese · Francese · Spagnolo",en:"Italian · English · French · Spanish",fr:"Italien · Anglais · Français · Espagnol",es:"Italiano · Inglés · Francés · Español"}[lang]}</p></div>
            <div className="py-4 sm:pl-5"><p className="text-2xl font-serif text-[#f4d0ae]">{{it:"Su misura",en:"Tailored",fr:"Sur mesure",es:"A medida"}[lang]}</p><p className="text-sm text-[#e0e8df]">{{it:"Collaborazioni occasionali e continuative",en:"One-off and ongoing assignments",fr:"Missions ponctuelles et régulières",es:"Colaboraciones puntuales y continuadas"}[lang]}</p></div>
          </div>
        </div>
      </section>
      <section aria-label={{it:"Aree di intervento",en:"Areas of support",fr:"Domaines d’intervention",es:"Áreas de apoyo"}[lang]} className="nt-service-ribbon">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          {({it:["Segreteria e back office","Assistenza clienti","Traduzione e localizzazione","Ricerca documentale","Scrittura e revisione","Contenuti web"],en:["Secretarial & back office","Customer support","Translation & localisation","Desk research","Writing & editing","Web content"],fr:["Secrétariat & back-office","Relation client","Traduction & localisation","Recherche documentaire","Rédaction & révision","Contenus web"],es:["Secretaría y back office","Atención al cliente","Traducción y localización","Investigación documental","Redacción y revisión","Contenidos web"]})[lang].map(item=><Link key={item} to={servicesPath} className="inline-flex items-center gap-2 text-sm font-medium hover:underline underline-offset-4"><span className="h-1 w-1 rounded-full bg-[#eed0b5]" aria-hidden="true"/>{item}</Link>)}
        </div>
      </section>

      {/* ── SECTION 2: TASKS AND OUTCOMES ── */}
      <section className="bg-muted/50 border-y border-border/30">
        <div className="container px-4 md:px-6 py-12 md:py-16 max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-3">{PUBLIC_SERVICE_COPY[lang].heading}</h2>
          <p className="text-base text-foreground/80 mb-6">{PUBLIC_SERVICE_COPY[lang].intro}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {PUBLIC_SERVICE_COPY[lang].items.map(([need, result]) => (
              <Link key={need} to={servicesPath} className="block rounded-xl border border-border bg-card p-5 hover:border-primary focus-visible:ring-2 focus-visible:ring-primary">
                <h3 className="text-lg font-semibold text-primary mb-2">{need}</h3>
                <p className="text-sm leading-relaxed text-foreground/80">{result}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">{dict.hero.ctaServices}<ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
          <p className="mt-6 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">{PUBLIC_SERVICE_COPY[lang].scope}</p>
        </div>
      </section>

      {/* ── SECTION 3: PIACERE, SONO NOEMI (#chi-sono) ── */}
      <section
        id="chi-sono"
        className="container px-4 md:px-6 py-12 md:py-20 max-w-4xl mx-auto scroll-mt-16 animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-both"
      >
        <div className="space-y-5 text-base md:text-lg text-foreground/85 leading-relaxed">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-6">
            {lang === "it"
              ? "Piacere, sono Noemi."
              : lang === "fr"
              ? "Enchantée, je suis Noemi."
              : lang === "es"
              ? "Encantada, soy Noemi."
              : "Hello, I am Noemi."}
          </h2>
          <p>
            {lang === "it" ? (
              <>
                Metto a disposizione{" "}
                <strong>oltre 20 anni di esperienza professionale</strong> maturata in customer care, back office, organizzazione e supporto operativo, unita a una solida formazione linguistica.
              </>
            ) : lang === "fr" ? (
              <>
                Je mets à votre disposition{" "}
                <strong>plus de 20 ans d’expérience professionnelle</strong> acquise dans le service client, le back-office, l’organisation et le soutien opérationnel, alliée à une solide formation linguistique.
              </>
            ) : lang === "es" ? (
              <>
                Pongo a tu disposición{" "}
                <strong>más de 20 años de experiencia profesional</strong> adquirida en atención al cliente, back office, organización y soporte operativo, junto con una sólida formación lingüística.
              </>
            ) : (
              <>
                I offer{" "}
                <strong>over 20 years of professional experience</strong> gained across customer care, back-office operations, organisational support, and operational support, paired with strong linguistic credentials.
              </>
            )}
          </p>
          <p>
            {lang === "it" ? (
              <>Ho una <strong>laurea in Discipline della Mediazione Linguistica (110 e lode), Università degli Studi di Macerata</strong> e un <strong>Master di I livello in Traduzione Specialistica – Inglese, SSML Ancona</strong>.</>
            ) : lang === "fr" ? (
              <>Je suis titulaire d’un <strong>diplôme universitaire italien en médiation linguistique (110/110 avec mention d’honneur), Université de Macerata</strong> et d’un <strong>master italien de premier niveau en traduction spécialisée (anglais), SSML Ancona</strong>.</>
            ) : lang === "es" ? (
              <>Tengo un <strong>título universitario italiano en Mediación Lingüística (110/110 con honores), Universidad de Macerata</strong> y un <strong>máster italiano de primer nivel en Traducción Especializada (inglés), SSML Ancona</strong>.</>
            ) : (
              <>I hold a <strong>degree in Language Mediation (110/110 with honours), University of Macerata</strong> and a <strong>First-level Italian master’s qualification in Specialised Translation (English), SSML Ancona</strong>.</>
            )}
          </p>
          <p>
            {lang === "it" ? (
              <>
                L'italiano è la mia lingua madre. Traduco professionalmente dall'italiano verso l'inglese, il francese e lo spagnolo e da queste lingue verso l'italiano, valutando il testo e l'ambito specialistico prima di accettare l'incarico. Offro inoltre supporto operativo per le comunicazioni multilingue con clienti, nell'ambito concordato.
              </>
            ) : lang === "fr" ? (
              <>
                L’italien est ma langue maternelle. Je traduis dans les deux sens entre l’italien et l’anglais, le français et l’espagnol. J’assure également un soutien opérationnel convenu pour les échanges multilingues avec des clients.
              </>
            ) : lang === "es" ? (
              <>
                Mi lengua materna es el italiano. Traduzco en ambas direcciones entre el italiano y el inglés, francés y español. También ofrezco apoyo operativo acordado para la comunicación multilingüe con clientes.
              </>
            ) : (
              <>
                Italian is my native language. I translate in both directions between Italian and English, French and Spanish, assessing each text by subject and intended use. I also provide agreed operational support for multilingual correspondence with customers and partners.
              </>
            )}
          </p>
          <p>
            {lang === "it" ? (
              <>
                Oggi metto queste competenze al servizio di{" "}
                <strong>professionisti, consulenti, formatori e piccole attività</strong> che hanno bisogno di un supporto affidabile per gestire meglio il lavoro quotidiano, con precisione, puntualità e riservatezza.
              </>
            ) : lang === "fr" ? (
              <>
                Aujourd’hui, j’apporte ces compétences aux{" "}
                <strong>professionnels indépendants, consultants, formateurs et petites structures</strong> en quête d’un soutien d’excellence pour simplifier leur gestion quotidienne.
              </>
            ) : lang === "es" ? (
              <>
                Hoy pongo estas competencias al servicio de{" "}
                <strong>profesionales independientes, consultores, formadores y pequeñas actividades</strong> que buscan un respaldo riguroso para optimizar su gestión diaria.
              </>
            ) : (
              <>
                Today, I bring these capabilities to{" "}
                <strong>independent professionals, consultants, trainers, and small business owners</strong> seeking high-standard, dependable support to streamline operations and elevate their client experience.
              </>
            )}
          </p>

          <div className="my-8 p-6 bg-primary/10 border-l-4 border-primary rounded-r-xl space-y-3">
            <h3 className="text-xl md:text-2xl font-bold text-primary">
              {lang === "it" ? "Il mio modo di lavorare" : lang === "fr" ? "Ma manière de travailler" : lang === "es" ? "Mi forma de trabajar" : "My Way of Working"}
            </h3>
            <p className="text-foreground/90 leading-relaxed">
              {lang === "it"
                ? "Ogni collaborazione parte dall'ascolto."
                : lang === "fr" ? "Chaque collaboration commence par l’écoute." : lang === "es" ? "Cada colaboración empieza por escuchar." : "Every collaboration begins with attentive listening."}
            </p>
            <p className="text-foreground/90 leading-relaxed">
              {lang === "it"
                ? "Mi racconti la tua attività, le tue esigenze e le attività che ti occupano più tempo. Insieme individuiamo ciò che ha senso delegare e definiamo una modalità di lavoro semplice e sostenibile."
                : lang === "fr" ? "Vous me présentez votre activité, vos besoins et vos priorités. Nous définissons ensemble les tâches à déléguer et une méthode de travail claire et adaptée." : lang === "es" ? "Me explicas cómo funciona tu actividad y cuáles son tus prioridades. Juntos definimos qué tareas delegar y una forma de trabajar clara y sostenible." : "You share your business rhythm, daily friction points, and key priorities. Together, we identify what makes practical sense to delegate and design a sustainable workflow."}
            </p>
            <p className="text-foreground font-semibold">
              {lang === "it"
                ? "Nessuna formula standard. Partiamo da ciò che ti serve davvero."
                : lang === "fr" ? "Pas de formule imposée : nous partons de vos besoins concrets." : lang === "es" ? "Sin fórmulas rígidas: partimos de lo que realmente necesitas." : "No rigid templates. We start from what you genuinely need."}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-4">
            <BookingButton
              size="lg"
              className="text-sm md:text-base px-8 py-6 rounded-md font-semibold bg-primary text-primary-foreground hover:scale-105 transition-all duration-300 uppercase tracking-wide"
            >
              {lang === "it" ? "RICHIEDI PREVENTIVO" : lang === "fr" ? "DEMANDER UN DEVIS" : lang === "es" ? "SOLICITAR UN PRESUPUESTO" : "REQUEST A QUOTE"}
            </BookingButton>
          </div>
        </div>
      </section>

      {/* ── SECTION 4: DELEGARE NON SIGNIFICA PERDERE IL CONTROLLO ── */}
      <section className="bg-muted/50 border-y border-border/30 scroll-mt-16 animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-both">
        <div className="container px-4 md:px-6 py-12 md:py-20 max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-4">
            {lang === "it"
              ? "Delegare non significa perdere il controllo."
              : lang === "fr" ? "Déléguer, ce n’est pas perdre le contrôle." : lang === "es" ? "Delegar no significa perder el control." : "Delegating does not mean losing control."}
          </h2>
          <p className="text-base md:text-lg text-foreground/80 mb-8 leading-relaxed">
            {lang === "it"
              ? "Significa scegliere con attenzione quali attività continuare a gestire personalmente e quali affidare a qualcuno che possa occuparsene con precisione e continuità."
              : lang === "fr" ? "C’est choisir les tâches que vous souhaitez conserver et confier les autres à une professionnelle attentive et fiable." : lang === "es" ? "Significa elegir qué tareas quieres seguir gestionando personalmente y cuáles puedes confiar a una profesional que se ocupe de ellas con rigor." : "It means deliberately choosing which high-value areas to keep close, and entrusting operational execution to a dependable professional."}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {delegationBenefits.map((b, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-5 bg-background border border-border/60 rounded-xl"
              >
                <CheckCircle2 className="w-6 h-6 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-primary mb-1">{b.title}</h3>
                  <p className="text-foreground/80 text-base">{b.description}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-lg md:text-xl font-semibold text-foreground mb-12">
            {lang === "it"
              ? "Il mio obiettivo non è sostituirti. È aiutarti a gestire meglio il lavoro."
              : lang === "fr" ? "Mon rôle n’est pas de vous remplacer, mais de vous aider à mieux organiser votre travail." : lang === "es" ? "Mi objetivo no es sustituirte, sino ayudarte a organizar mejor tu trabajo." : "My goal is not to replace you. It is to help you operate with greater ease and focus."}
          </p>

          <div className="border-t border-border/40 pt-10">
            <h3 className="text-xl md:text-2xl font-bold text-primary mb-6">
              {lang === "it" ? "Competenze costruite nel tempo" : lang === "fr" ? "Des compétences acquises au fil des années" : lang === "es" ? "Competencias desarrolladas con la experiencia" : "Skills Built Over Time"}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {experienceItems.map((item, i) => {
                const IconComp = item.icon;
                return (
                  <div key={i} className="p-5 bg-card border border-border rounded-xl">
                    <div className="flex items-center gap-3 mb-2">
                      <IconComp className="w-5 h-5 text-primary flex-shrink-0" />
                      <h4 className="font-semibold text-primary text-base md:text-lg">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-foreground/80 text-base whitespace-pre-line leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 5: COME POSSO AIUTARTI (#servizi) ── */}
      <section
        id="servizi"
        className="container px-4 md:px-6 py-12 md:py-20 scroll-mt-16 animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-both"
      >
        <div className="max-w-4xl mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-4">
            {lang === "it" ? "Come posso aiutarti" : lang === "fr" ? "Comment puis-je vous aider ?" : lang === "es" ? "¿Cómo puedo ayudarte?" : "How I Can Support You"}
          </h2>
          <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
            {lang === "it"
              ? "Ti presento alcune attività che posso svolgere. Puoi richiedere un intervento specifico o una collaborazione continuativa: contenuti, modalità e tempi vengono definiti insieme nel preventivo."
              : lang === "fr" ? "Voici des exemples de tâches que je peux prendre en charge. Une mission ponctuelle ou une collaboration suivie est définie avec vous dans un devis précisant les prestations, les modalités et les délais." : lang === "es" ? "Estos son ejemplos de tareas que puedo realizar. Tanto en encargos puntuales como en colaboraciones continuadas, el presupuesto define las actividades, las condiciones y los plazos acordados." : "These are examples of tasks I can take on. Whether you need a one-off assignment or ongoing support, the written quote will specify the agreed activities, working arrangements and deadlines."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dict.servicesSection.categories.map((svc) => {
            const Icon = getServiceIcon(svc.id);
            const decision = SERVICE_DECISION_PATHS[svc.id];
            return (
              <div
                key={svc.id}
                className="flex flex-col bg-card p-6 md:p-8 rounded-2xl border border-border hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-primary stroke-[1.5]" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">{svc.title}</h3>
                {svc.subtitle && (
                  <p className="text-xs font-semibold text-primary/85 mb-3">
                    {svc.subtitle}
                  </p>
                )}
                {decision && (
                  <p className="text-sm font-medium text-foreground/90 bg-secondary/25 rounded-lg px-3 py-2 mb-3">
                    {decision.need[lang]}
                  </p>
                )}
                <p className="text-sm text-foreground/80 leading-relaxed mb-4">
                  {svc.description}
                </p>
                <div className="space-y-2 text-foreground/80 text-sm leading-relaxed mb-6 flex-grow">
                  <p className="font-semibold text-foreground/90 text-xs uppercase tracking-wider">
                    {lang === "it"
                      ? "Esempi di attività possibili:"
                      : lang === "fr"
                      ? "Exemples de tâches possibles :"
                      : lang === "es"
                      ? "Ejemplos de tareas posibles:"
                      : "Examples of tasks I can take on:"}
                  </p>
                  <ul className="space-y-1.5 pl-2">
                    {svc.items.map((b, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm">
                        <span className="text-primary text-xs mt-1">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-border/40 mt-auto space-y-3">
                  {decision && (
                    <Link className="inline-flex items-center gap-1.5 text-sm text-primary font-medium hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" to={(({"inbox-calendar-triage":"12","en-it-digital-onboarding":"04","customer-care-escalations":"11","research-existing-italian-customers":"07","catalogue-price-list-proofreading":"19","website-help-page-microcopy":"06"} as Record<string,string>)[decision.dossierId] ? getPortfolioDocumentPath(({"inbox-calendar-triage":"12","en-it-digital-onboarding":"04","customer-care-escalations":"11","research-existing-italian-customers":"07","catalogue-price-list-proofreading":"19","website-help-page-microcopy":"06"} as Record<string,string>)[decision.dossierId],lang) : getLocalizedPath("portfolio",lang))}>
                      {lang === "it" ? "Consulta un lavoro completo" : lang === "fr" ? "Consulter un travail complet" : lang === "es" ? "Consultar un trabajo completo" : "Read a complete work"}
                      <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
                    </Link>
                  )}
                  <Button
                    asChild
                    variant="outline"
                    className="w-full text-xs font-bold uppercase tracking-wider border-primary/40 text-primary hover:bg-primary/10"
                  >
                    <Link to={`${servicesPath}#${svc.id}`}>
                      {lang === "it"
                        ? "SCOPRI IL SERVIZIO"
                        : lang === "fr"
                        ? "DÉCOUVRIR LE SERVICE"
                        : lang === "es"
                        ? "CONOCER EL SERVICIO"
                        : "LEARN MORE"}
                    </Link>
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pricing Teaser & Table directly on homepage (Point 36) */}
        <div className="mt-16">
          <PricingSection lang={lang} />
        </div>
      </section>

      {/* ── SECTION 6: UN SUPPORTO PENSATO PER ATTIVITÀ DIVERSE (#supporto) ── */}
      <section
        id="supporto"
        className="bg-muted/50 border-y border-border/30 container px-4 md:px-6 py-12 md:py-20 scroll-mt-16 animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-both"
      >
        <div className="max-w-4xl mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-4">
            {lang === "it"
              ? "Un supporto pensato per attività diverse"
              : lang === "fr" ? "Un accompagnement adapté à différentes activités" : lang === "es" ? "Apoyo adaptado a distintos profesionales" : "Support Tailored to Diverse Needs"}
          </h2>
          <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
            {lang === "it"
              ? "Ogni professione ha le sue specificità, ma molte esigenze organizzative e di gestione sono comuni:" : lang === "fr" ? "Chaque activité a ses particularités, mais de nombreuses tâches d’organisation se ressemblent." : lang === "es" ? "Cada actividad tiene sus particularidades, pero muchas necesidades de organización son similares." : "Every business has unique characteristics, yet core organisational needs are often similar."}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {targets.map((tgt, idx) => {
            const Icon = tgt.icon;
            return (
              <div
                key={idx}
                className="flex flex-col bg-background p-6 rounded-2xl border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary stroke-[1.5]" />
                </div>
                <h3 className="text-lg font-bold text-primary mb-2">{tgt.title}</h3>
                <p className="text-foreground/80 leading-relaxed text-sm">
                  {tgt.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 border-t border-border/40 pt-6 space-y-2">
          <h3 className="text-lg md:text-xl font-bold text-primary">
            {lang === "it" ? "La tua attività è diversa?" : lang === "fr" ? "Votre activité est différente ?" : lang === "es" ? "¿Tu actividad es diferente?" : "Is your business different?"}
          </h3>
          <p className="text-base md:text-lg text-foreground/85">
            {lang === "it"
              ? "Raccontami di cosa ti occupi. Possiamo valutare insieme se e come posso esserti utile."
              : lang === "fr" ? "Décrivez-moi votre activité : nous verrons ensemble si mes services répondent à vos besoins." : lang === "es" ? "Cuéntame a qué te dedicas y valoraremos si mis servicios encajan con tus necesidades." : "Tell me about your distinct activities. Together we can determine how my support can be most effective."}
          </p>
        </div>
      </section>

      {/* ── SECTION 7: INIZIARE È SEMPLICE (#collaborazione) ── */}
      <section
        id="collaborazione"
        className="container px-4 md:px-6 py-12 md:py-20 scroll-mt-16 animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-both"
      >
        <div className="max-w-3xl mx-auto text-center mb-8 space-y-3">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary">
            {({it: "Come lavoriamo insieme", en: "How we work together", fr: "Comment nous travaillons ensemble", es: "Cómo trabajamos juntos"})[lang]}
          </h2>
          <p className="text-foreground/80 text-base md:text-lg">{({it: "Un processo semplice e trasparente, dalla prima richiesta alla consegna del lavoro.", en: "A clear, straightforward process from your first enquiry to delivery.", fr: "Une démarche simple et transparente, du premier contact à la livraison.", es: "Un proceso sencillo y transparente, desde la primera consulta hasta la entrega."})[lang]}</p>
        </div>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 list-none">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <li key={step.number} className="rounded-2xl border border-primary/30 bg-card p-5 xl:p-6 flex flex-col gap-3">
                <div className="flex items-center justify-between text-primary">
                  <Icon aria-hidden="true" className="w-6 h-6 stroke-[1.5]" />
                  <span className="text-sm font-semibold">{step.number}</span>
                </div>
                <h3 className="text-lg font-semibold text-primary">{step.title}</h3>
                <p className="text-foreground/80 text-sm leading-relaxed">{step.description}</p>
              </li>
            );
          })}
        </ol>
        <div className="mt-8 flex flex-col items-center gap-4 text-center">
          <p className="text-foreground/80 text-sm">{({it: "Per un singolo incarico o una collaborazione continuativa.", en: "For a one-off assignment or ongoing support.", fr: "Pour une mission ponctuelle ou une collaboration régulière.", es: "Para un encargo puntual o una colaboración continuada."})[lang]}</p>
          <BookingButton size="lg" className="px-8 py-6 rounded-md font-semibold bg-primary text-primary-foreground uppercase tracking-wide">
            {dict.hero.ctaButton || "RICHIEDI UN PREVENTIVO"}
          </BookingButton>
        </div>
      </section>

      {/* ── SECTION 9: EVIDENCE OF WORK & TRUST LAYER ── */}
      <section className="container px-4 md:px-6 py-12 md:py-16" aria-labelledby="experience-heading">
        <div className="max-w-4xl mb-8 space-y-3">
          <h2 id="experience-heading" className="text-2xl sm:text-3xl md:text-4xl font-semibold text-primary">{({it: "Esperienza e competenze al servizio del tuo lavoro", en: "Experience and skills to support your work", fr: "Mon expérience et mes compétences au service de votre activité", es: "Experiencia y competencias al servicio de tu actividad"})[lang]}</h2>
          <p className="text-base md:text-lg text-foreground/80 leading-relaxed">{({it: "Metto a disposizione la mia esperienza professionale e la mia formazione linguistica per supportare professionisti e aziende nella gestione delle attività operative e della comunicazione, in Italia e all’estero.", en: "I draw on my professional experience and language training to help businesses and independent professionals with operational tasks and communication, in Italy and abroad.", fr: "Je mets mon expérience professionnelle et ma formation linguistique au service des entreprises et des indépendants pour leurs activités opérationnelles et leur communication, en Italie et à l’étranger.", es: "Pongo mi experiencia profesional y mi formación lingüística al servicio de empresas y profesionales para apoyar sus tareas operativas y su comunicación, en Italia y en el extranjero."})[lang]}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6 mb-10">
          <div className="flex items-start gap-4 py-3">
            <Briefcase aria-hidden="true" className="w-6 h-6 shrink-0 text-primary mt-1 stroke-[1.5]" />
            <div className="space-y-2"><h3 className="text-lg font-semibold text-primary">{({it: "Esperienza professionale", en: "Professional experience", fr: "Expérience professionnelle", es: "Experiencia profesional"})[lang]}</h3><p className="text-sm md:text-base text-foreground/80 leading-relaxed">{({it: "Oltre vent’anni di esperienza in diversi contesti professionali, tra assistenza clienti, organizzazione e back office.", en: "Over twenty years of professional experience across customer support, organisation and back-office roles.", fr: "Plus de vingt ans d’expérience professionnelle dans différents contextes, notamment la relation client, l’organisation et le back-office.", es: "Más de veinte años de experiencia en distintos ámbitos profesionales, entre atención al cliente, organización y back office."})[lang]}</p></div>
          </div>
          <div className="flex items-start gap-4 py-3">
            <GraduationCap aria-hidden="true" className="w-6 h-6 shrink-0 text-primary mt-1 stroke-[1.5]" />
            <div className="space-y-2"><h3 className="text-lg font-semibold text-primary">{({it: "Formazione linguistica", en: "Language qualifications", fr: "Formation linguistique", es: "Formación lingüística"})[lang]}</h3><p className="text-sm md:text-base text-foreground/80 leading-relaxed">{({it: "Laurea in Discipline della Mediazione Linguistica (110 e lode), Università di Macerata. Master di I livello in Traduzione Specialistica – Inglese, SSML Ancona.", en: "Degree in Language Mediation (110/110 with honours), University of Macerata. First-level Italian master’s qualification in Specialised Translation (English), SSML Ancona.", fr: "Diplôme universitaire italien en médiation linguistique (110/110 avec mention d’honneur), Université de Macerata. Master italien de premier niveau en traduction spécialisée (anglais), SSML Ancona.", es: "Título universitario italiano en Mediación Lingüística (110/110 con mención de honor), Universidad de Macerata. Máster italiano de primer nivel en Traducción Especializada (inglés), SSML Ancona."})[lang]}</p></div>
          </div>
          <div className="flex items-start gap-4 py-3">
            <Globe aria-hidden="true" className="w-6 h-6 shrink-0 text-primary mt-1 stroke-[1.5]" />
            <div className="space-y-2"><h3 className="text-lg font-semibold text-primary">{({it: "Competenze multilingue", en: "Multilingual skills", fr: "Compétences multilingues", es: "Competencias multilingües"})[lang]}</h3><p className="text-sm md:text-base text-foreground/80 leading-relaxed">{({it: "Italiano madrelingua, inglese, francese e spagnolo. Traduzione, adattamento dei contenuti e comunicazione professionale.", en: "Native Italian, English, French and Spanish. Translation, content adaptation and professional communication.", fr: "Italien langue maternelle, anglais, français et espagnol. Traduction, adaptation de contenus et communication professionnelle.", es: "Italiano nativo, inglés, francés y español. Traducción, adaptación de contenidos y comunicación profesional."})[lang]}</p></div>
          </div>
          <div className="flex items-start gap-4 py-3">
            <CheckCircle2 aria-hidden="true" className="w-6 h-6 shrink-0 text-primary mt-1 stroke-[1.5]" />
            <div className="space-y-2"><h3 className="text-lg font-semibold text-primary">{({it: "Metodo di lavoro", en: "Working arrangements", fr: "Méthode de travail", es: "Método de trabajo"})[lang]}</h3><p className="text-sm md:text-base text-foreground/80 leading-relaxed">{({it: "Attività, obiettivi, scadenze e compensi definiti prima dell’avvio di ogni incarico.", en: "Scope, objectives, deadlines and fees agreed before each assignment begins.", fr: "Prestations, objectifs, délais et honoraires définis avant chaque mission.", es: "Tareas, objetivos, plazos y honorarios acordados antes de iniciar cada encargo."})[lang]}</p></div>
          </div>
        </div>
        <div className="border-t border-border pt-8 space-y-5">
          <p className="text-xs font-medium uppercase tracking-wider text-primary">{({it:"Portfolio professionale",en:"Professional portfolio",fr:"Portfolio professionnel",es:"Portfolio profesional"})[lang]}</p>
          <h3 className="text-2xl md:text-3xl font-semibold text-primary">{({it:"Le mie competenze, in pratica",en:"My skills in practice",fr:"Mes compétences en pratique",es:"Mis competencias en la práctica"})[lang]}</h3>
          <p className="max-w-3xl text-foreground/80 leading-relaxed">{({it:"Consulta documenti operativi completi, ricerche documentate, traduzioni integrali e contenuti professionali per valutare il mio metodo di lavoro.",en:"Explore complete operational documents, documented research, full translations and professional content to see how I work.",fr:"Découvrez ma méthode de travail à travers des exemples de démonstration, des documents opérationnels, des traductions commentées et des contenus professionnels.",es:"Descubre mi método de trabajo a través de ejemplos demostrativos, documentos operativos, traducciones comentadas y contenidos profesionales."})[lang]}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 border-t border-border/50 pt-5">
            <Link to={getPortfolioDocumentPath("12",lang)} className="group rounded-lg border border-border p-4 hover:border-primary focus-visible:ring-2 focus-visible:ring-primary"><div className="flex items-start gap-2 justify-between"><span className="font-semibold text-sm text-primary">{({"it": "Segreteria e back office", "en": "Secretarial and back-office support", "fr": "Secrétariat et back-office", "es": "Secretaría y back office"})[lang]}</span><ArrowRight className="h-4 w-4 shrink-0 text-primary" aria-hidden="true"/></div><p className="text-sm text-foreground/80 mt-2 leading-relaxed">{({"it": "Registro richieste e piano operativo", "en": "Request tracker and action plan", "fr": "Registre et plan opérationnel", "es": "Registro y plan operativo"})[lang]}</p></Link>
            <Link to={getPortfolioDocumentPath("22",lang)} className="group rounded-lg border border-border p-4 hover:border-primary focus-visible:ring-2 focus-visible:ring-primary"><div className="flex items-start gap-2 justify-between"><span className="font-semibold text-sm text-primary">{({"it": "Traduzione e localizzazione", "en": "Translation and localisation", "fr": "Traduction et localisation", "es": "Traducción y localización"})[lang]}</span><ArrowRight className="h-4 w-4 shrink-0 text-primary" aria-hidden="true"/></div><p className="text-sm text-foreground/80 mt-2 leading-relaxed">{({"it": "Traduzione letteraria integrale con testo a fronte", "en": "Complete literary translation with parallel text", "fr": "Traduction littéraire intégrale avec texte en regard", "es": "Traducción literaria íntegra con texto en paralelo"})[lang]}</p></Link>
            <Link to={getPortfolioDocumentPath("18",lang)} className="group rounded-lg border border-border p-4 hover:border-primary focus-visible:ring-2 focus-visible:ring-primary"><div className="flex items-start gap-2 justify-between"><span className="font-semibold text-sm text-primary">{({"it": "Comunicazione multilingue", "en": "Multilingual communication", "fr": "Communication multilingue", "es": "Comunicación multilingüe"})[lang]}</span><ArrowRight className="h-4 w-4 shrink-0 text-primary" aria-hidden="true"/></div><p className="text-sm text-foreground/80 mt-2 leading-relaxed">{({"it": "Email professionali in quattro lingue", "en": "Professional emails in four languages", "fr": "Courriels professionnels en quatre langues", "es": "Correos profesionales en cuatro idiomas"})[lang]}</p></Link>
            <Link to={getPortfolioDocumentPath("07",lang)} className="group rounded-lg border border-border p-4 hover:border-primary focus-visible:ring-2 focus-visible:ring-primary"><div className="flex items-start gap-2 justify-between"><span className="font-semibold text-sm text-primary">{({"it": "Ricerca documentale", "en": "Documentary research", "fr": "Recherche documentaire", "es": "Investigación documental"})[lang]}</span><ArrowRight className="h-4 w-4 shrink-0 text-primary" aria-hidden="true"/></div><p className="text-sm text-foreground/80 mt-2 leading-relaxed">{({"it": "Matrici e criteri di verifica", "en": "Assessment matrices and verification criteria", "fr": "Matrices et critères de vérification", "es": "Matrices y criterios de verificación"})[lang]}</p></Link>
            <Link to={getPortfolioDocumentPath("19",lang)} className="group rounded-lg border border-border p-4 hover:border-primary focus-visible:ring-2 focus-visible:ring-primary"><div className="flex items-start gap-2 justify-between"><span className="font-semibold text-sm text-primary">{({"it": "Scrittura e revisione", "en": "Writing and editing", "fr": "Rédaction et révision", "es": "Redacción y revisión"})[lang]}</span><ArrowRight className="h-4 w-4 shrink-0 text-primary" aria-hidden="true"/></div><p className="text-sm text-foreground/80 mt-2 leading-relaxed">{({"it": "Revisione cataloghi e controllo coerenza", "en": "Catalogue review and consistency checks", "fr": "Révision des catalogues et cohérence", "es": "Revisión de catálogos y coherencia"})[lang]}</p></Link>
            <Link to={getPortfolioDocumentPath("06",lang)} className="group rounded-lg border border-border p-4 hover:border-primary focus-visible:ring-2 focus-visible:ring-primary"><div className="flex items-start gap-2 justify-between"><span className="font-semibold text-sm text-primary">{({"it": "Contenuti per il web", "en": "Web content", "fr": "Contenus web", "es": "Contenidos web"})[lang]}</span><ArrowRight className="h-4 w-4 shrink-0 text-primary" aria-hidden="true"/></div><p className="text-sm text-foreground/80 mt-2 leading-relaxed">{({"it": "Microcopy e percorso di assistenza", "en": "Microcopy and support journey", "fr": "Microtextes et parcours d’assistance", "es": "Microtextos y recorrido de asistencia"})[lang]}</p></Link>
          </div>
          <Link to={getLocalizedPath("portfolio", lang)} className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            {({it:"Esplora il portfolio",en:"Explore the portfolio",fr:"Découvrir le portfolio",es:"Explorar el portfolio"})[lang]} <ArrowRight aria-hidden="true" className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Books: show prelaunch honestly; Amazon sales only after verified listings exist. */}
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
      <section id="blog" className="bg-muted/30 border-y border-border/30 scroll-mt-16">
        <div className="container px-4 md:px-6 py-10 md:py-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
            <div className="max-w-3xl space-y-3">
              <h2 className="text-2xl md:text-3xl font-semibold text-primary">{({it:"Articoli e risorse professionali",en:"Articles and professional resources",fr:"Articles et ressources professionnelles",es:"Artículos y recursos profesionales"})[lang]}</h2>
              <p className="text-base text-foreground/80 leading-relaxed">{({it:"Metodi, esempi e strumenti per organizzare le attività quotidiane, gestire le comunicazioni e lavorare con contenuti in più lingue.",en:"Practical methods, examples and resources for organising daily tasks, managing communications and working with Italian-language content.",fr:"Méthodes, exemples et outils pour organiser les tâches quotidiennes, gérer les échanges professionnels et travailler avec des contenus en italien.",es:"Métodos, ejemplos y recursos para organizar las tareas diarias, gestionar la comunicación profesional y trabajar con contenidos en italiano."})[lang]}</p>
            </div>
            <Link to={getBlogIndexPath(lang)} className="inline-flex items-center gap-2 self-start md:self-end shrink-0 text-sm font-semibold text-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
              {({it:"Tutti gli articoli",en:"All articles",fr:"Tous les articles",es:"Todos los artículos"})[lang]} <ArrowRight aria-hidden="true" className="w-4 h-4"/>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map(post => (
              <article key={post.id} className="flex flex-col h-full bg-background rounded-xl overflow-hidden border border-border/50">
                <Link to={getBlogPostPath(post.slug,lang)} className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary" aria-label={post.title}>
                  <img src={post.image} alt={post.alt || ""} loading="lazy" decoding="async" width="640" height="360" className="w-full aspect-[16/9] max-h-48 object-cover" />
                </Link>
                <div className="p-5 flex flex-col flex-1 gap-3">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="text-xs font-medium text-primary">{post.category}</span>
                    <time className="text-xs text-muted-foreground" dateTime={post.dateISO}>{new Date(post.dateISO + "T12:00:00").toLocaleDateString({it:"it-IT",en:"en-GB",fr:"fr-FR",es:"es-ES"}[lang],{day:"numeric",month:"short",year:"numeric"})}</time>
                  </div>
                  <h3 className="text-lg font-semibold leading-snug text-foreground"><Link className="hover:text-primary hover:underline" to={getBlogPostPath(post.slug,lang)}>{post.title}</Link></h3>
                  <p className="text-sm text-foreground/80 leading-relaxed">{post.excerpt}</p>
                  <Link to={getBlogPostPath(post.slug,lang)} aria-label={post.title} className="mt-auto pt-3 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
                    {({it:"Leggi l’articolo",en:"Read article",fr:"Lire l’article",es:"Leer el artículo"})[lang]} <ArrowRight aria-hidden="true" className="w-4 h-4"/>
                  </Link>
                </div>
              </article>
            ))}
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
            {faqs.map((faq, idx) => (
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

      {/* ── SECTION 12: CONTATTI (#contatti) ── */}
      <section
        id="contatti"
        className="bg-muted/50 border-t border-border/30 scroll-mt-16 animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-both"
      >
        <div className="container px-4 md:px-6 py-12 md:py-20 max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-4">
            {lang === "it" ? "C'è qualcosa che vorresti smettere di gestire da solo?" : lang === "fr" ? "Besoin d’aide pour vos tâches et communications professionnelles ?" : lang === "es" ? "¿Necesitas apoyo con tus tareas y comunicaciones profesionales?" : "Need support with your daily tasks or multilingual communication?"}
          </h2>
          <div className="text-foreground/85 text-base md:text-lg mb-10 max-w-2xl space-y-3 leading-relaxed">
            <p className="font-semibold text-primary">
              {lang === "it" ? "Parliamone." : lang === "fr" ? "Parlons de votre projet." : lang === "es" ? "Hablemos de tu proyecto." : "Tell me about your project."}
            </p>
            <p>
              {lang === "it" ? "Raccontami di cosa ti occupi, quali attività ti portano via più tempo e cosa vorresti riuscire a delegare." : lang === "fr" ? "Décrivez les tâches que vous souhaitez déléguer ou les textes que vous devez traduire entre l’italien et l’anglais, le français ou l’espagnol." : lang === "es" ? "Cuéntame qué tareas quieres delegar o qué contenidos necesitas traducir entre el italiano y el inglés, francés o español." : "Tell me which tasks you would like to delegate or what content you need translated between Italian and English, French or Spanish."}
            </p>
            <p className="font-medium text-foreground">
              {lang === "it" ? "Partiamo da lì." : lang === "fr" ? "Nous partirons de vos besoins concrets." : lang === "es" ? "Partiremos de tus necesidades concretas." : "We will start with your specific needs."}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left direct contact details */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-primary mb-5">
                {lang === "it" ? "Il mio supporto per te" : lang === "fr" ? "Ce que je peux vous apporter" : lang === "es" ? "Cómo puedo ayudarte" : "How I can support you"}
              </h3>
              <ul className="space-y-4 text-foreground/90 text-base mb-8">
                {[
                  lang === "it" ? "Analisi delle tue esigenze e priorità" : lang === "fr" ? "Évaluation de vos besoins et priorités" : lang === "es" ? "Análisis de tus necesidades y prioridades" : "Review of your priorities and requirements",
                  lang === "it" ? "Soluzioni personalizzate e flessibili" : lang === "fr" ? "Prestations adaptées à votre projet" : lang === "es" ? "Servicios adaptados a tu proyecto" : "Flexible, project-specific support",
                  lang === "it" ? "Gestione operativa precisa e organizzata" : lang === "fr" ? "Soutien linguistique et opérationnel rigoureux" : lang === "es" ? "Apoyo lingüístico y operativo riguroso" : "Careful linguistic and operational support",
                  lang === "it" ? "Comunicazione chiara e costante" : lang === "fr" ? "Communication claire et suivie" : lang === "es" ? "Comunicación clara y constante" : "Clear, consistent communication",
                  lang === "it" ? "Riservatezza e attenzione ai dettagli" : lang === "fr" ? "Confidentialité et attention aux détails" : lang === "es" ? "Confidencialidad y atención al detalle" : "Discretion and attention to detail",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <address
                className="space-y-3.5 not-italic text-sm md:text-base text-foreground/90 border-t border-border/40 pt-6"
                itemScope
                itemType="https://schema.org/LocalBusiness"
              >
                <meta itemProp="name" content="Noemi Tomassetti Virtual Assistant" />
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                  <a
                    href="mailto:info@noemitomassetti.it"
                    itemProp="email"
                    className="text-primary hover:underline"
                  >
                    info@noemitomassetti.it
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                  <a
                    href="tel:+393884718600"
                    itemProp="telephone"
                    className="hover:text-primary transition-colors"
                  >
                    +39 388 471 8600
                  </a>
                </div>
                <div
                  className="flex items-start gap-3"
                  itemProp="address"
                  itemScope
                  itemType="https://schema.org/PostalAddress"
                >
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div className="flex flex-col">
                    <span>
                      <span itemProp="addressLocality">Castelfidardo</span> (
                      <span itemProp="addressRegion">AN</span>) -{" "}
                      <span itemProp="addressCountry">ITALIA</span>
                    </span>
                    <span className="text-muted-foreground text-xs sm:text-sm">
                      {lang === "it" ? "Supporto da remoto in tutta Italia" : lang === "fr" ? "Prestations à distance en Italie et à l’international" : lang === "es" ? "Servicios a distancia en Italia y otros países" : "Remote support for clients in Italy and abroad"}
                    </span>
                  </div>
                </div>
              </address>

              <div className="bg-secondary/30 border border-border rounded-xl p-5 mt-6">
                <p className="text-foreground/80 text-sm md:text-base leading-relaxed">
                  <BookingButton
                    variant="link"
                    className="text-primary font-bold hover:underline p-0 h-auto inline text-sm md:text-base"
                  >
                    {lang === "it" ? "Richiedi un preventivo" : lang === "fr" ? "Demander un devis" : lang === "es" ? "Solicitar un presupuesto" : "Request a quote"}
                  </BookingButton>{" "}
                  {lang === "it" ? "oppure compila il modulo qui accanto." : lang === "fr" ? "ou utilisez le formulaire ci-contre." : lang === "es" ? "o completa el formulario de al lado." : "or complete the form alongside."}
                </p>
              </div>
            </div>

            {/* Right Contact Form */}
            <div>
              <ContactForm lang={lang} />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

