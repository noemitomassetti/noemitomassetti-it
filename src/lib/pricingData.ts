import { Language } from "./i18n/types";

export interface PricingCategory {
  id: "va" | "trans" | "support" | "content";
  title: Record<Language, string>;
  rate: Record<Language, string>;
  rateDetail: Record<Language, string>;
  items: Record<Language, string[]>;
  highlight?: Record<Language, string>;
}

export interface PricingData {
  badge: Record<Language, string>;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  disclaimer: Record<Language, string>;
  bookCall: Record<Language, string>;
  categories: PricingCategory[];
}

export const PRICING_DATA: PricingData = {
  badge: {
    it: "Compensi chiari, senza sorprese", en: "Clear, transparent fees",
    fr: "Honoraires clairs et transparents", es: "Honorarios claros y transparentes",
  },
  title: {
    it: "Tariffe indicative", en: "Indicative rates", fr: "Tarifs indicatifs", es: "Tarifas orientativas",
  },
  subtitle: {
    it: "Un punto di partenza concreto: ogni incarico viene definito per iscritto, con attività, tempi e compenso concordati prima di iniziare.",
    en: "A clear starting point: scope, timing and fees are confirmed in writing before any work begins.",
    fr: "Une base claire : périmètre, délais et honoraires sont validés par écrit avant le début de la mission.",
    es: "Un punto de partida claro: alcance, plazos y honorarios se acuerdan por escrito antes de empezar.",
  },
  disclaimer: {
    it: "Le tariffe sono indicative e non costituiscono un'offerta vincolante. Gli elenchi di servizi sono esempi di attività possibili: né la tariffa oraria né i pacchetti comprendono automaticamente tutte le attività indicate. Il preventivo scritto definisce ciò che è incluso, volume, tempi, condizioni di pagamento ed eventuali aspetti fiscali applicabili. Le collaborazioni continuative sono valutate singolarmente. I pacchetti si attivano dopo l'accettazione del preventivo e il pagamento anticipato, salvo diverso accordo scritto.",
    en: "Rates are indicative, not a binding offer. Service lists show possible tasks: neither the hourly rate nor an hour package automatically includes every activity shown. The written quote specifies exactly what is included, the volume, deadlines, payment terms and applicable tax details. Ongoing work is quoted individually. Hour packages start after acceptance and advance payment, unless agreed otherwise in writing.",
    fr: "Les tarifs sont indicatifs et ne constituent pas une offre ferme. Les listes présentent des prestations possibles : ni le tarif horaire ni un forfait d'heures ne comprennent automatiquement toutes les tâches proposées. Le devis écrit précise les prestations incluses, le volume, les délais, les conditions de paiement et les informations fiscales applicables. Les collaborations régulières sont chiffrées au cas par cas. Les forfaits sont activés après acceptation et paiement anticipé, sauf accord écrit contraire.",
    es: "Las tarifas son orientativas y no constituyen una oferta vinculante. Las listas muestran tareas posibles: ni la tarifa por horas ni los paquetes incluyen automáticamente todas las actividades mencionadas. El presupuesto escrito especifica qué servicios se incluyen, el volumen, los plazos, las condiciones de pago y los datos fiscales aplicables. Las colaboraciones continuadas se presupuestan individualmente. Los paquetes se activan tras la aceptación y el pago anticipado, salvo acuerdo escrito en contrario.",
  },
  bookCall: {
    it: "Richiedi un preventivo", en: "Request a quote",
    fr: "Demander un devis", es: "Solicitar un presupuesto",
  },
  categories: [
    {
      id: "va",
      title: {it: "Segreteria e back office", en: "Virtual assistance & back office", fr: "Secrétariat et back-office", es: "Secretaría y back office"},
      rate: {it: "28 € / ora", en: "€28 / hour", fr: "28 € / heure", es: "28 € / hora"},
      rateDetail: {it: "Incarichi singoli e pacchetti di ore", en: "Ad hoc tasks and hour packages", fr: "Missions ponctuelles et forfaits horaires", es: "Encargos puntuales y paquetes de horas"},
      items: {
        it: ["Intervento a ore: 28 €/ora", "Pacchetto 5 ore: 135 € — per attività circoscritte", "Pacchetto 10 ore: 260 € — per esigenze operative distribuite su più attività", "Pacchetto 20 ore: 510 € — per un maggior volume di attività concordate", "Pacchetto 40 ore: 1.000 €", "Collaborazioni continuative: preventivo personalizzato"],
        en: ["Hourly work: €28/hour", "5-hour package: €135 — for focused assignments", "10-hour package: €260 — for several agreed operational tasks", "20-hour package: €510 — for a larger agreed workload", "40-hour package: €1,000", "Ongoing work: tailored quote"],
        fr: ["Mission ponctuelle : 28 €/heure", "Forfait 5 heures : 135 € — pour des tâches ciblées", "Forfait 10 heures : 260 € — pour plusieurs tâches convenues", "Forfait 20 heures : 510 € — pour un volume de travail convenu plus important", "Forfait 40 heures : 1 000 €", "Collaboration régulière : devis personnalisé"],
        es: ["Trabajo por horas: 28 €/hora", "Paquete de 5 horas: 135 € — para tareas concretas", "Paquete de 10 horas: 260 € — para varias tareas acordadas", "Paquete de 20 horas: 510 € — para un mayor volumen de trabajo acordado", "Paquete de 40 horas: 1.000 €", "Colaboración continuada: presupuesto a medida"],
      },
      highlight: {it: "Per delegare con flessibilità", en: "Flexible delegation", fr: "Délégation flexible", es: "Delegación flexible"},
    },
    {
      id: "support",
      title: {it: "Customer care e comunicazioni", en: "Customer care & communications", fr: "Relation client et communications", es: "Atención al cliente y comunicaciones"},
      rate: {it: "Da 28 € / ora", en: "From €28 / hour", fr: "Dès 28 € / heure", es: "Desde 28 € / hora"},
      rateDetail: {it: "Supporto scritto, in italiano e multilingue", en: "Written support for customers, in four languages", fr: "Échanges écrits avec les clients en quatre langues", es: "Atención escrita a clientes en cuatro idiomas"},
      items: {
        it: ["Assistenza in italiano: 28 €/ora", "Assistenza multilingue: 30 €/ora", "Gestione e organizzazione della posta", "Risposte ai clienti in bozza o concordate", "Follow-up e informazioni operative", "FAQ, modelli email e procedure", "Perimetro e ore concordati nel preventivo"],
        en: ["Italian-language support: €28/hour", "Multilingual support: €30/hour", "Email inbox organisation", "Drafted or approved customer responses", "Follow-ups and routine information", "FAQs, email templates and processes", "Scope and hours confirmed in the quote"],
        fr: ["Assistance en italien : 28 €/heure", "Assistance multilingue : 30 €/heure", "Organisation de la messagerie", "Réponses clients rédigées ou validées", "Relances et informations pratiques", "FAQ, modèles d'e-mails et procédures", "Périmètre et heures définis au devis"],
        es: ["Atención en italiano: 28 €/hora", "Atención multilingüe: 30 €/hora", "Organización del correo", "Respuestas a clientes redactadas o aprobadas", "Seguimientos e información operativa", "Preguntas frecuentes, plantillas y procesos", "Alcance y horas acordados en el presupuesto"],
      },
    },
    {
      id: "trans",
      title: {it: "Traduzione, localizzazione e comunicazione multilingue", en: "IT ↔ EN/FR/ES Translation & Localisation", fr: "Traduction professionnelle IT ↔ EN/FR/ES et localisation", es: "Traducción profesional IT ↔ EN/FR/ES y localización"},
      rate: {it: "Da 0,08 € / parola", en: "From €0.08 / word", fr: "Dès 0,08 € / mot", es: "Desde 0,08 € / palabra"},
      rateDetail: {it: "Da e verso l’italiano, secondo testo e destinazione", en: "EN/FR/ES → IT and IT → EN/FR/ES; individual quotes based on the text and target audience", fr: "EN/FR/ES → IT et IT → EN/FR/ES ; devis selon le texte et le public cible", es: "EN/FR/ES → IT e IT → EN/FR/ES; presupuesto según texto y público destinatario"},
      items: {
        it: ["EN/FR → IT: da 0,09 €/parola sorgente", "ES → IT: da 0,08 €/parola", "IT → EN/FR: da 0,11 €/parola; IT → ES: da 0,10 €/parola, previa valutazione", "Testi commerciali: 0,10–0,12 €/parola", "Traduzione specialistica: 0,12–0,15 €/parola", "Localizzazione: 0,10–0,15 €/parola", "Revisione: 28–35 €/ora; specialistica: 35–40 €/ora", "Minimo per incarico: 25 €; importo definitivo su preventivo"],
        en: ["EN/FR → IT: from €0.09/source word", "ES → IT: from €0.08/word", "IT → EN/FR: from €0.11/word; IT → ES: from €0.10/word, subject to review", "Commercial texts: €0.10–0.12/word", "Specialist translation: €0.12–0.15/word", "Localisation: €0.10–0.15/word", "Revision: €28–35/hour; specialist revision: €35–40/hour", "Minimum fee: €25; final price confirmed in the quote"],
        fr: ["EN/FR → IT : dès 0,09 €/mot source", "ES → IT : dès 0,08 €/mot", "IT → EN/FR : dès 0,11 €/mot ; IT → ES : dès 0,10 €/mot, après examen", "Textes commerciaux : 0,10–0,12 €/mot", "Traduction spécialisée : 0,12–0,15 €/mot", "Localisation : 0,10–0,15 €/mot", "Révision : 28–35 €/heure ; spécialisée : 35–40 €/heure", "Minimum de facturation : 25 € ; prix définitif sur devis"],
        es: ["EN/FR → IT: desde 0,09 €/palabra de origen", "ES → IT: desde 0,08 €/palabra", "IT → EN/FR: desde 0,11 €/palabra; IT → ES: desde 0,10 €/palabra, previa evaluación", "Textos comerciales: 0,10–0,12 €/palabra", "Traducción especializada: 0,12–0,15 €/palabra", "Localización: 0,10–0,15 €/palabra", "Revisión: 28–35 €/hora; especializada: 35–40 €/hora", "Importe mínimo: 25 €; precio definitivo según presupuesto"],
      },
      highlight: {it: "Italiano madrelingua", en: "Native Italian expertise", fr: "Italien langue maternelle", es: "Italiano nativo"},
    },
    {
      id: "content",
      title: {it: "Contenuti e ricerca", en: "Content and research", fr: "Contenus et recherche documentaire", es: "Contenidos e investigación documental"},
      rate: {it: "Da 28 € / ora", en: "From €28 / hour", fr: "Dès 28 € / heure", es: "Desde 28 € / hora"},
      rateDetail: {it: "Compenso concordato secondo l’incarico", en: "Fees agreed for each assignment", fr: "Honoraires définis selon la mission", es: "Honorarios acordados según el encargo"},
      items: {
        it: ["Ricerche informative e documentali: 28–32 €/ora", "Scrittura e adattamento di contenuti web: 30–35 €/ora", "Revisione di contenuti: 28–35 €/ora"],
        en: ["Online and documentary research: €28–32/hour", "Content writing and web content adaptation: €30–35/hour", "Content revision: €28–35/hour"],
        fr: ["Recherche d’informations et documentaire : 28–32 €/heure", "Rédaction et adaptation de contenus web : 30–35 €/heure", "Révision de contenus : 28–35 €/heure"],
        es: ["Búsqueda de información y documentación: 28–32 €/hora", "Redacción y adaptación de contenidos web: 30–35 €/hora", "Revisión de contenidos: 28–35 €/hora"],
      },
    },
  ],
};

export function getServicePricingSummary(serviceKey: string, lang: Language): string {
  const categoryMap: Record<string, PricingCategory["id"]> = {
    backoffice: "va",
    va: "va",
    translation: "trans",
    trans: "trans",
    writing: "content",
    research: "content",
    support: "support",
    customerCare: "support",
    web: "content",
  };

  const targetId = categoryMap[serviceKey] || "va";
  const cat = PRICING_DATA.categories.find((c) => c.id === targetId);
  if (!cat) return "";

  const items = cat.items[lang] || cat.items.en;
  // Clean presentation without repeating the base rate when items already detail specific breakdowns
  return items.join("; ") + ".";
}

