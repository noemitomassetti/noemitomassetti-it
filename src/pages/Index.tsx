import { useLocation, Link } from "react-router-dom";
import { useState } from "react";
import { Layout } from "@/components/Layout";
import { PUBLIC_SERVICE_COPY } from "@/lib/publicServiceCopy";
import { useSEO } from "@/hooks/useSEO";
import { BookingButton } from "@/components/BookingButton";
import { ContactForm } from "@/components/ContactForm";
import { PricingSection } from "@/components/PricingSection";
import { PUBLICATIONS_VISIBLE, getPublishedBooks } from "@/lib/publicationsCatalog";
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

  const pick=(it:string,en:string,fr:string,es:string)=>({it,en,fr,es}[lang]);
  const services=[
    {id:"virtual-assistance",icon:Mail,doc:"13",title:pick("Segreteria e back office","Secretarial & back-office support","Secrétariat & back-office","Secretaría y back office"),body:pick("Organizzo email, agenda, ordini e richieste. Gestisco le comunicazioni scritte con la clientela e i contatti che mi indichi, seguendo le tue istruzioni.","I organise email, calendars, orders and enquiries. I handle written communication with customers and contacts you provide, following your instructions.","J’organise courriels, agenda, commandes et demandes. Je gère les échanges écrits avec la clientèle et les contacts que vous indiquez, selon vos consignes.","Organizo correos, agenda, pedidos y solicitudes. Gestiono la comunicación escrita con la clientela y los contactos que indiques, según tus instrucciones."),out:pick("Registro ordini, scadenze e follow-up","Order, deadline and follow-up trackers","Registres de commandes, délais et suivi","Registros de pedidos, plazos y seguimiento")},
    {id:"translation-localization",icon:Globe,doc:"22",title:pick("Traduzione e localizzazione","Translation & localisation","Traduction & localisation","Traducción y localización"),body:pick("Traduco tra italiano, inglese, francese e spagnolo, adattando tono, terminologia e contenuti al pubblico di destinazione. Valuto il testo prima di confermare l’incarico.","I translate between Italian and English, French or Spanish, adapting tone, terminology and content for the intended audience. I assess the material before accepting a project.","Je traduis entre l’italien et l’anglais, le français ou l’espagnol, en adaptant ton, terminologie et contenus au public visé. J’évalue le texte avant d’accepter la mission.","Traduzco entre italiano e inglés, francés o español, adaptando tono, terminología y contenidos al público de destino. Evalúo el texto antes de confirmar el encargo."),out:pick("Traduzioni integrali e testi a fronte","Complete translations and parallel texts","Traductions intégrales et textes en regard","Traducciones íntegras y textos en paralelo")},
    {id:"content-writing",icon:PenTool,doc:"10",title:pick("Scrittura e revisione testi","Writing & editing","Rédaction & révision","Redacción y revisión"),body:pick("Preparo e revisiono comunicazioni, newsletter, schede di servizio, articoli e materiali informativi, anche partendo da bozze esistenti.","I prepare and edit communications, newsletters, service descriptions, articles and informational material, including existing drafts.","Je rédige et révise communications, newsletters, fiches de prestation, articles et documents informatifs, y compris à partir de brouillons.","Preparo y reviso comunicaciones, boletines, fichas de servicios, artículos y materiales informativos, también a partir de borradores."),out:pick("Testi chiari, coerenti e pronti all’uso","Clear, consistent, ready-to-use copy","Textes clairs, cohérents et prêts à l’emploi","Textos claros, coherentes y listos para usar")},
    {id:"online-research",icon:Search,doc:"07",title:pick("Ricerca documentale","Desk research","Recherche documentaire","Investigación documental"),body:pick("Raccolgo informazioni pubbliche, confronto fornitori e strumenti, verifico le fonti e sintetizzo i dati per esigenze di progetto definite.","I gather public information, compare suppliers and tools, verify sources and summarise findings for clearly defined project needs.","Je collecte des informations publiques, compare fournisseurs et outils, vérifie les sources et synthétise les données selon les besoins définis.","Recopilo información pública, comparo proveedores y herramientas, verifico fuentes y sintetizo datos para necesidades definidas."),out:pick("Report, confronti e fonti consultabili","Reports, comparisons and traceable sources","Rapports, comparatifs et sources consultables","Informes, comparativas y fuentes consultables")},
    {id:"digital-support",icon:Cpu,doc:"14",title:pick("Organizzazione digitale","Digital organisation","Organisation numérique","Organización digital"),body:pick("Strutturo cartelle e archivi condivisi, organizzo dati e materiali e preparo procedure per gli strumenti digitali che utilizzi già.","I organise shared folders and archives, structure data and materials, and prepare procedures for the digital tools you already use.","Je structure les dossiers et archives partagés, organise les données et prépare des procédures pour les outils numériques existants.","Estructuro carpetas y archivos compartidos, organizo datos y materiales y preparo procedimientos para las herramientas digitales que ya utilizas."),out:pick("Archivi ordinati e procedure riutilizzabili","Organised archives and reusable procedures","Archives structurées et procédures réutilisables","Archivos organizados y procedimientos reutilizables")},
    {id:"web-landing",icon:LayoutIcon,doc:"21",title:pick("Contenuti per siti web","Website content","Contenus web","Contenidos web"),body:pick("Rendo più chiari i testi delle pagine esistenti: titoli, struttura, FAQ, percorsi di contatto e adattamento multilingue. Il servizio è editoriale.","I refine copy for existing pages: headings, structure, FAQs, contact journeys and multilingual adaptation. This is an editorial service.","J’améliore les textes des pages existantes : titres, structure, FAQ, parcours de contact et adaptation multilingue. La prestation est éditoriale.","Mejoro los textos de páginas existentes: títulos, estructura, preguntas frecuentes, procesos de contacto y adaptación multilingüe. Es un servicio editorial."),out:pick("Copy strutturato, pronto per il CMS","Structured, CMS-ready copy","Contenus structurés, prêts pour le CMS","Textos estructurados, listos para el CMS")},
  ];
  const benefits=[
    [pick("Più ordine","More structure","Plus de clarté","Más orden"),pick("Richieste, scadenze e attività raccolte in un flusso di lavoro condiviso.","Enquiries, deadlines and tasks kept in a shared workflow.","Demandes, délais et tâches dans un processus de travail partagé.","Solicitudes, plazos y tareas en un flujo de trabajo compartido.")],
    [pick("Più tempo","More time","Plus de temps","Más tiempo"),pick("Delega ciò che assorbe attenzione e concentrati sulle priorità della tua attività.","Delegate the tasks that take attention away from your priorities.","Déléguez les tâches qui détournent votre attention des priorités de votre activité.","Delega las tareas que desvían tu atención de las prioridades de tu actividad.")],
    [pick("Comunicazioni curate","Clear communication","Échanges soignés","Comunicación cuidada"),pick("Documenti, testi e risposte coerenti con il tuo tono e le lingue di lavoro.","Documents, copy and replies aligned with your tone and working languages.","Documents, textes et réponses cohérents avec votre ton et vos langues de travail.","Documentos, textos y respuestas coherentes con tu tono e idiomas de trabajo.")],
    [pick("Controllo e riservatezza","Control and discretion","Contrôle et discrétion","Control y discreción"),pick("Attività concordate, aggiornamenti scritti e gestione attenta delle informazioni.","Agreed tasks, written updates and careful handling of information.","Tâches convenues, suivi écrit et traitement attentif des informations.","Tareas acordadas, actualizaciones escritas y tratamiento cuidadoso de la información.")],
  ];
  const audiences=[
    {icon:Briefcase,title:pick("Attività indipendenti e consulenza","Independent practice & consulting","Activités indépendantes et conseil","Actividad independiente y consultoría"),body:pick("Agenda, richieste, documenti e comunicazioni per chi gestisce in autonomia la propria attività.","Scheduling, enquiries, documents and communication for people running their own practice.","Agenda, demandes, documents et échanges pour toute activité exercée en autonomie.","Agenda, solicitudes, documentos y comunicación para quienes gestionan su propia actividad.")},
    {icon:GraduationCap,title:pick("Formazione e corsi","Training & courses","Formation et cours","Formación y cursos"),body:pick("Organizzazione di iscrizioni, materiali, inviti e informazioni per le persone che partecipano.","Organisation of enrolments, materials, invitations and participant information.","Organisation des inscriptions, supports, invitations et informations pour les personnes participantes.","Organización de inscripciones, materiales, invitaciones e información para las personas participantes.")},
    {icon:Clock,title:pick("Studi, team e imprese","Practices, teams & businesses","Cabinets, équipes et entreprises","Despachos, equipos y empresas"),body:pick("Continuità operativa, archivi, comunicazioni e back office per sostenere il lavoro del team.","Operational continuity, archives, communication and back-office support for teams.","Continuité opérationnelle, archives, échanges et back-office pour soutenir les équipes.","Continuidad operativa, archivos, comunicación y back office para apoyar al equipo.")},
    {icon:Globe,title:pick("Attività internazionali","International business","Activités internationales","Actividad internacional"),body:pick("Traduzione, localizzazione e assistenza scritta in italiano, inglese, francese e spagnolo.","Translation, localisation and written support in Italian, English, French and Spanish.","Traduction, localisation et assistance écrite en italien, anglais, français et espagnol.","Traducción, localización y asistencia escrita en italiano, inglés, francés y español.")},
  ];
  const process=[
    [pick("Descrivi il progetto","Share your project","Décrivez votre projet","Describe tu proyecto"),pick("Invia esigenze, obiettivi, materiali e scadenze.","Send your needs, goals, materials and deadlines.","Transmettez vos besoins, objectifs, documents et délais.","Envía necesidades, objetivos, materiales y plazos.")],
    [pick("Valuto la richiesta","I assess the enquiry","J’évalue la demande","Evalúo la solicitud"),pick("Chiarisco attività, lingue e condizioni necessarie.","I clarify tasks, languages and requirements.","Je précise les tâches, les langues et les conditions.","Aclaro tareas, idiomas y condiciones.")],
    [pick("Concordiamo il preventivo","Agree a written quote","Convenons d’un devis","Acordamos el presupuesto"),pick("Ricevi una proposta scritta con tempi, consegne e compenso.","Receive a written proposal with timing, deliverables and fees.","Recevez une proposition écrite : délais, livrables et honoraires.","Recibe una propuesta escrita con plazos, entregas y honorarios.")],
    [pick("Esecuzione e consegna","Work and handover","Réalisation et livraison","Ejecución y entrega"),pick("Svolgo le attività concordate, condivido gli aggiornamenti e consegno i materiali verificati.","I carry out the agreed tasks, share updates and deliver checked materials.","Je réalise les tâches convenues, partage le suivi et livre les documents vérifiés.","Realizo las tareas acordadas, comparto avances y entrego materiales revisados.")],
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
          ? "Sì. Lavoro da remoto con attività professionali italiane e realtà estere che hanno già clienti o progetti in Italia. Offro traduzioni professionali in entrambe le direzioni tra italiano, inglese, francese e spagnolo, adattamento dei contenuti per il pubblico italiano o estero e supporto scritto ai clienti in italiano, inglese, francese e spagnolo."
          : lang === "fr"
          ? "Oui. Je travaille à distance avec des activités indépendantes et de petites entreprises, en Italie comme à l'étranger. Je propose du secrétariat organisationnel, du back-office, un soutien écrit aux clients et des traductions dans les deux sens entre l’italien et l’anglais, le français et l’espagnol."
          : lang === "es"
          ? "Sí. Trabajo a distancia con actividades independientes y pequeñas empresas de Italia y del extranjero. Ofrezco secretaría organizativa, back office, atención escrita a clientes y traducción en ambas direcciones entre el italiano y el inglés, francés y español."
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
    {q:pick("Come gestisci le informazioni riservate?","How do you handle confidential information?","Comment traitez-vous les informations confidentielles ?","¿Cómo gestionas la información confidencial?"),a:pick("Concordiamo in anticipo materiali, accessi e modalità di condivisione. Utilizzo soltanto i documenti necessari alle attività definite; eventuali condizioni specifiche di riservatezza vengono formalizzate prima di iniziare.","We agree on materials, access and sharing arrangements in advance. I use only the documents required for the agreed tasks; any specific confidentiality terms are confirmed before work begins.","Nous convenons à l’avance des documents, accès et modalités de partage. Je n’utilise que les documents nécessaires aux tâches définies ; les conditions particulières de confidentialité sont formalisées avant le début.","Acordamos previamente materiales, accesos y formas de compartir. Uso únicamente los documentos necesarios para las tareas definidas; las condiciones específicas de confidencialidad se formalizan antes de empezar.")},
    {q:pick("Posso vedere i lavori completi prima di contattarti?","Can I review complete work before contacting you?","Puis-je consulter des travaux intégraux avant de vous contacter ?","¿Puedo consultar trabajos completos antes de contactar?"),a:pick("Sì. Il portfolio contiene elaborati indipendenti integrali, strumenti scaricabili e ricerche con fonti pubbliche. Puoi leggerli nelle quattro lingue di lavoro, prima di valutare una collaborazione.","Yes. The portfolio contains complete independent work, downloadable tools and research with public sources. Read it in all four working languages before deciding whether to enquire.","Oui. Le portfolio contient des travaux indépendants intégraux, des outils téléchargeables et des recherches sur sources publiques. Consultez-les dans les quatre langues de travail avant d’envisager une collaboration.","Sí. El portfolio contiene trabajos independientes íntegros, herramientas descargables e investigaciones con fuentes públicas. Puedes consultarlos en los cuatro idiomas de trabajo antes de valorar una colaboración.")},
  ];

  return (
    <Layout lang={lang}>
      <section id="home" className="nt-hero relative isolate overflow-hidden text-[#fbf6ed]">
        <svg aria-hidden="true" focusable="false" width="0" height="0" className="pointer-events-none absolute overflow-hidden"><defs><filter id="noemi-editorial-chroma-key" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  12.75 -6.375 -6.375 0 1.5" /></filter></defs></svg>
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="nt-hero-grid grid items-center gap-8 pt-10 pb-8 md:pt-14 md:pb-12 lg:pt-16 lg:pb-14 md:grid-cols-[minmax(0,1.65fr)_minmax(0,.8fr)] lg:gap-16">
            <div className="min-w-0">
              <p className="nt-kicker mb-4">{{it:"Assistenza virtuale · Traduzione · Comunicazione",en:"Virtual assistance · Translation · Communication",fr:"Assistance virtuelle · Traduction · Communication",es:"Asistencia virtual · Traducción · Comunicación"}[lang]}</p>
              <h1 className="nt-display max-w-[900px]">{{it:"Assistenza virtuale e traduzione.",en:"Virtual assistance and translation.",fr:"Assistance virtuelle et traduction.",es:"Asistencia virtual y traducción."}[lang]} <span className="nt-display-accent">{{it:"Più tempo per il tuo lavoro.",en:"More time for your business.",fr:"Plus de temps pour votre activité.",es:"Más tiempo para tu actividad."}[lang]}</span></h1>
              <p className="mt-5 max-w-[690px] text-[16px] sm:text-[18px] leading-relaxed text-[#d9e3dd]">{{it:"Supporto attività indipendenti, studi e aziende nella gestione operativa, nelle comunicazioni con i clienti e nella traduzione di documenti e contenuti. Da remoto, in italiano, inglese, francese e spagnolo.",en:"I support independent practices, teams and businesses with day-to-day operations, written customer communication, translation and content. Working remotely in Italian, English, French and Spanish.",fr:"J’accompagne les activités indépendantes, cabinets et entreprises dans leur organisation, les échanges écrits, la traduction et les contenus. À distance, en italien, anglais, français et espagnol.",es:"Apoyo a actividades independientes, despachos y empresas en la gestión diaria, la comunicación escrita, la traducción y los contenidos. A distancia, en italiano, inglés, francés y español."}[lang]}</p>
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
      <section className="nt-service-ribbon" aria-label={pick("Aree di intervento","Areas of support","Domaines d’intervention","Áreas de apoyo")}>
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-4 flex flex-wrap gap-2">
          {services.map(x=><a key={x.id} href={"#home-"+x.id} className="text-sm font-medium border border-white/15 hover:border-primary rounded-full px-3 py-2">{x.title}</a>)}
        </div>
      </section>

      <section id="servizi" className="nt-section">
        <div className="nt-section-inner">
          <div className="nt-section-heading"><div><h2 className="nt-section-title">{pick("Le attività che puoi affidarmi","Work you can delegate","Les missions que vous pouvez me confier","Las tareas que puedes delegar")}</h2><p>{pick("Dalla gestione quotidiana alla comunicazione multilingue: scegli il supporto più adatto alle tue esigenze.","From day-to-day operations to multilingual communication, choose the support that fits your needs.","De l’organisation quotidienne à la communication multilingue, choisissez l’accompagnement adapté à vos besoins.","De la gestión diaria a la comunicación multilingüe, elige el apoyo que mejor se adapte a tus necesidades.")}</p></div><Link to={servicesPath} className="nt-text-link">{pick("Tutti i servizi","All services","Toutes les prestations","Todos los servicios")}<ArrowRight size={17}/></Link></div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map(x=><article key={x.id} id={"home-"+x.id} className="nt-service-card scroll-mt-24 flex flex-col"><x.icon className="text-primary mb-5" size={27} strokeWidth={1.5}/><h3 className="text-xl font-semibold leading-snug mb-3">{x.title}</h3><p className="text-sm leading-relaxed text-foreground/85 mb-5">{x.body}</p><p className="nt-output mt-auto"><CheckCircle2 size={16} className="shrink-0"/>{x.out}</p><div className="mt-4 border-t border-border pt-4 flex flex-wrap gap-x-4 gap-y-2"><Link className="nt-text-link" to={servicesPath+"#"+x.id}>{pick("Dettagli servizio","Service details","Détails de la prestation","Detalles del servicio")}<ArrowRight size={16}/></Link><Link className="text-sm text-foreground/80 hover:text-primary hover:underline" to={getPortfolioDocumentPath(x.doc,lang)}>{pick("Lavoro completo","Complete work","Travail intégral","Trabajo completo")}</Link></div></article>)}
          </div>
          <details className="mt-6 border-t border-border pt-4 text-sm text-muted-foreground"><summary className="cursor-pointer font-medium text-foreground/90">{pick("Ambito e limiti delle prestazioni","Scope and service boundaries","Périmètre et limites des prestations","Alcance y límites de los servicios")}</summary><p className="mt-3 max-w-4xl leading-relaxed">{PUBLIC_SERVICE_COPY[lang].scope}</p></details>
        </div>
      </section>

      <section id="portfolio" className="nt-section nt-section-accent">
        <div className="nt-section-inner">
          <div className="nt-section-heading"><div><h2 className="nt-section-title">{pick("Il mio lavoro, da vicino","A closer look at my work","Mon travail, de près","Mi trabajo, de cerca")}</h2><p>{pick("Esplora 22 elaborati integrali: traduzioni, documenti operativi, ricerche documentate e contenuti web, in quattro lingue.","Explore 22 complete works: translations, operational documents, documented research and web content, in four languages.","Découvrez 22 travaux intégraux : traductions, documents opérationnels, recherches documentées et contenus web, en quatre langues.","Explora 22 trabajos íntegros: traducciones, documentos operativos, investigaciones documentadas y contenidos web, en cuatro idiomas.")}</p></div><Link to={getLocalizedPath("portfolio",lang)} className="nt-primary-cta rounded-lg px-5 py-3.5 text-sm font-semibold flex items-center gap-2 shrink-0">{pick("Esplora il portfolio","Explore the portfolio","Découvrir le portfolio","Explorar el portfolio")}<ArrowRight size={18}/></Link></div>
          <div className="grid gap-4 md:grid-cols-3">
          {[
            {icon:Briefcase,doc:"13",category:pick("Back office","Back office","Back-office","Back office"),title:pick("Controllo ordini e listini","Order and price-list control","Contrôle des commandes et tarifs","Control de pedidos y tarifas"),body:pick("Registro operativo e tabelle CSV riutilizzabili.","Operational register and reusable CSV tables.","Registre opérationnel et tableaux CSV réutilisables.","Registro operativo y tablas CSV reutilizables.")},
            {icon:BookOpen,doc:"22",category:pick("Traduzione","Translation","Traduction","Traducción"),title:pick("Kate Chopin — Storia di un’ora","Kate Chopin — The Story of an Hour","Kate Chopin — Histoire d’une heure","Kate Chopin — Historia de una hora"),body:pick("Racconto integrale e confronto tra quattro lingue.","Complete story and four-language comparison.","Récit intégral et comparaison en quatre langues.","Relato íntegro y comparación en cuatro idiomas.")},
            {icon:Search,doc:"07",category:pick("Ricerca","Research","Recherche","Investigación"),title:pick("Ricerca fornitori: imballaggi","Supplier research: packaging","Recherche fournisseurs : emballages","Investigación de proveedores: embalajes"),body:pick("Confronto strutturato con fonti pubbliche reali.","Structured comparison with real public sources.","Comparatif structuré à partir de sources publiques réelles.","Comparativa estructurada con fuentes públicas reales.")},
          ].map(x=><Link key={x.doc} to={getPortfolioDocumentPath(x.doc,lang)} className="nt-work-card rounded-xl border border-border p-3 flex flex-col"><div className="nt-work-preview px-5 py-4 flex flex-wrap items-center justify-between gap-3"><x.icon size={29} strokeWidth={1.5}/><span className="text-sm font-semibold">{x.category}</span></div><div className="p-3 flex flex-col flex-1"><h3 className="text-lg font-semibold mb-2">{x.title}</h3><p className="text-sm leading-relaxed text-foreground/80 mb-4">{x.body}</p><span className="nt-text-link mt-auto">{pick("Apri il documento","Open document","Ouvrir le document","Abrir documento")}<ArrowRight size={16}/></span></div></Link>)}
          </div>
          <p className="text-xs text-muted-foreground mt-5">{pick("Elaborati indipendenti, ricerche su fonti pubbliche e materiali per il sito reale; non incarichi attribuiti a clienti.","Independent work, public-source research and materials for the live site; not attributed to client commissions.","Travaux indépendants, recherches sur sources publiques et contenus du site réel ; sans attribution à des missions client.","Trabajos independientes, investigación con fuentes públicas y materiales para el sitio real; no atribuidos a encargos de clientes.")}</p>
        </div>
      </section>

      <section id="chi-sono" className="nt-section">
        <div className="nt-section-inner grid lg:grid-cols-[1fr_1fr] gap-8 lg:gap-16 items-start">
         <div><h2 className="nt-section-title">{pick("Esperienza che diventa supporto concreto","Experience that becomes practical support","Une expérience au service de votre activité","Experiencia que se traduce en apoyo concreto")}</h2><p className="text-lg text-foreground/90 mt-5 leading-relaxed">{pick("Sono Noemi Tomassetti. Metto a disposizione oltre vent’anni di esperienza in customer care, back office e organizzazione, insieme a una formazione specialistica in mediazione linguistica e traduzione.","I’m Noemi Tomassetti. I bring more than twenty years of experience in customer care, back office and organisation, combined with specialist training in linguistic mediation and translation.","Je suis Noemi Tomassetti. Je mets à votre disposition plus de vingt ans d’expérience en relation client, back-office et organisation, associés à une formation spécialisée en médiation linguistique et traduction.","Soy Noemi Tomassetti. Aporto más de veinte años de experiencia en atención al cliente, back office y organización, junto con formación especializada en mediación lingüística y traducción.")}</p><p className="mt-4 text-foreground/80 leading-relaxed">{pick("L’italiano è la mia lingua madre. Lavoro anche in inglese, francese e spagnolo, con un approccio basato sulla chiarezza, sulla cura dei dettagli e su accordi scritti.","Italian is my native language. I also work in English, French and Spanish, with an approach grounded in clarity, attention to detail and written agreements.","L’italien est ma langue maternelle. Je travaille aussi en anglais, français et espagnol, avec une approche fondée sur la clarté, le soin des détails et des accords écrits.","El italiano es mi lengua materna. También trabajo en inglés, francés y español, con un enfoque basado en la claridad, el cuidado de los detalles y acuerdos escritos.")}</p><Link className="nt-text-link mt-6" to={getLocalizedPath("about",lang)}>{pick("Il mio profilo professionale","My professional profile","Mon profil professionnel","Mi perfil profesional")}<ArrowRight size={18}/></Link></div>
         <aside className="nt-credential-panel p-6 md:p-8 rounded-xl"><h3 className="nt-editorial-heading text-2xl mb-5">{pick("Formazione e competenze","Qualifications & skills","Formation et compétences","Formación y competencias")}</h3><div className="space-y-5"><div><p className="text-sm font-semibold">{pick("Laurea in Discipline della Mediazione Linguistica","Degree in Linguistic Mediation","Diplôme en médiation linguistique","Grado en Mediación Lingüística")}</p><p className="text-sm mt-1">{pick("Università di Macerata · 110 e lode","University of Macerata · highest honours","Université de Macerata · mention maximale","Universidad de Macerata · máxima calificación con honores")}</p></div><div className="border-t border-[#ced8ce] pt-4"><p className="font-semibold text-sm">{pick("Master di I livello in Traduzione Specialistica — Inglese","First-level Master’s in Specialist Translation — English","Master universitaire de premier niveau en traduction spécialisée — anglais","Máster universitario de primer nivel en Traducción Especializada — inglés")}</p><p className="text-sm mt-1">SSML Ancona</p></div><div className="border-t border-[#ced8ce] pt-4"><p className="font-semibold text-sm">{pick("Quattro lingue di lavoro","Four working languages","Quatre langues de travail","Cuatro idiomas de trabajo")}</p><p className="text-sm mt-1">{pick("Italiano · Inglese · Francese · Spagnolo","Italian · English · French · Spanish","Italien · Anglais · Français · Espagnol","Italiano · Inglés · Francés · Español")}</p></div></div></aside>
        </div>
        <div className="nt-section-inner mt-10"><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
           {benefits.map(([title,body])=><div key={title} className="border-t border-primary/40 pt-5"><h3 className="text-lg font-semibold text-primary mb-3">{title}</h3><p className="text-sm text-foreground/80 leading-relaxed">{body}</p></div>)}
        </div></div>
      </section>

      <PricingSection lang={lang}/>

      <section id="supporto" className="nt-section">
       <div className="nt-section-inner"><div className="nt-section-heading"><div><h2 className="nt-section-title">{pick("Un supporto per attività diverse","Support for different types of work","Un accompagnement pour différentes activités","Apoyo para distintas actividades")}</h2><p>{pick("Ogni realtà professionale ha esigenze diverse. Adatto le attività al tuo modo di lavorare.","Every professional setting has different needs. I adapt the work to your way of operating.","Chaque activité a des besoins différents. J’adapte les prestations à votre manière de travailler.","Cada actividad tiene necesidades distintas. Adapto las tareas a tu manera de trabajar.")}</p></div></div><div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">{audiences.map(x=><article key={x.title} className="nt-service-card"><x.icon className="text-primary mb-4" size={26} strokeWidth={1.5}/><h3 className="text-lg font-semibold mb-3">{x.title}</h3><p className="text-sm leading-relaxed text-foreground/80">{x.body}</p></article>)}</div><p className="mt-6 text-sm text-foreground/80">{pick("Hai esigenze diverse? Raccontami il tuo progetto.","Have different needs? Tell me about your project.","Vous avez d’autres besoins ? Parlez-moi de votre projet.","¿Tienes otras necesidades? Cuéntame tu proyecto.")} <Link className="text-primary hover:underline font-semibold" to={getLocalizedPath("contact",lang)}>{pick("Contattami","Get in touch","Contactez-moi","Contacta conmigo")} →</Link></p></div>
      </section>

      <section id="collaborazione" className="nt-section nt-section-accent">
        <div className="nt-section-inner"><div className="nt-section-heading"><div><h2 className="nt-section-title">{pick("Come lavoriamo insieme","How we work together","Comment nous collaborons","Cómo trabajamos en conjunto")}</h2><p>{pick("Un percorso chiaro, dalla prima richiesta alla consegna.","A clear process, from the first enquiry to delivery.","Un parcours clair, de la première demande à la livraison.","Un proceso claro, desde la primera solicitud hasta la entrega.")}</p></div></div><ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{process.map(([title,body],i)=><li className="border-t border-primary/50 py-5" key={title}><span className="text-primary font-serif text-3xl">{i+1}.</span><h3 className="text-lg font-semibold my-3">{title}</h3><p className="text-sm leading-relaxed text-foreground/80">{body}</p></li>)}</ol><BookingButton lang={lang} className="nt-primary-cta rounded-lg px-6 py-3.5 h-auto mt-5 font-semibold">{pick("Richiedi un preventivo","Request a quote","Demander un devis","Solicitar presupuesto")}<ArrowRight className="ml-2" size={17}/></BookingButton></div>
      </section>

      {PUBLICATIONS_VISIBLE && (
        <section aria-labelledby="books-home-title" className="border-y border-border/40 bg-card/35">
          <div className="nt-section-inner py-12 md:py-16">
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
        <div className="nt-section-inner py-12 md:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
            <div className="max-w-3xl space-y-3">
              <h2 className="nt-section-title">{({it:"Articoli e risorse professionali",en:"Articles and professional resources",fr:"Articles et ressources professionnelles",es:"Artículos y recursos profesionales"})[lang]}</h2>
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
        <div className="nt-section-inner py-12 md:py-16 max-w-4xl">
          <div className="mb-8">
            <h2 className="nt-section-title mb-4">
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
                className="bg-card border border-border rounded-lg px-5 data-[state=open]:border-primary/50 transition-colors"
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
        className="nt-section-accent border-t border-border/30 scroll-mt-24"
      >
        <div className="nt-section-inner py-12 md:py-16">
          <h2 className="nt-section-title mb-4">
            {lang === "it" ? "Parliamo del tuo prossimo progetto." : lang === "fr" ? "Parlons de votre prochain projet." : lang === "es" ? "Hablemos de tu próximo proyecto." : "Let’s discuss your next project."}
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
                      {lang === "it" ? "Supporto da remoto in Italia e all’estero" : lang === "fr" ? "Prestations à distance en Italie et à l’international" : lang === "es" ? "Servicios a distancia en Italia y otros países" : "Remote support for clients in Italy and abroad"}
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

