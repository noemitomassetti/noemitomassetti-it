import { Language } from "./i18n/types";

export interface PricingCategory {
  id: "va" | "trans" | "support";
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
      rate: {it: "35 € / ora", en: "€35 / hour", fr: "35 € / heure", es: "35 € / hora"},
      rateDetail: {it: "Incarichi singoli e pacchetti di ore", en: "Ad hoc tasks and hour packages", fr: "Missions ponctuelles et forfaits horaires", es: "Encargos puntuales y paquetes de horas"},
      items: {
        it: ["Intervento a ore: 35 €/ora", "Pacchetto 5 ore: 135 € — per attività circoscritte", "Pacchetto 10 ore: 330 € — per esigenze operative distribuite su più attività", "Pacchetto 20 ore: 640 € — per un maggior volume di attività concordate", "Pacchetto 40 ore: 1.240 €", "Collaborazioni continuative: preventivo personalizzato"],
        en: ["Hourly work: €35/hour", "5-hour package: €170 — for focused assignments", "10-hour package: €330 — for several agreed operational tasks", "20-hour package: €640 — for a larger agreed workload", "40-hour package: €1,240", "Ongoing work: tailored quote"],
        fr: ["Mission ponctuelle : 35 €/heure", "Forfait 5 heures : 135 € — pour des tâches ciblées", "Forfait 10 heures : 330 € — pour plusieurs tâches convenues", "Forfait 20 heures : 640 € — pour un volume de travail convenu plus important", "Forfait 40 heures : 1 240 €", "Collaboration régulière : devis personnalisé"],
        es: ["Trabajo por horas: 35 €/hora", "Paquete de 5 horas: 135 € — para tareas concretas", "Paquete de 10 horas: 330 € — para varias tareas acordadas", "Paquete de 20 horas: 640 € — para un mayor volumen de trabajo acordado", "Paquete de 40 horas: 1.240 €", "Colaboración continuada: presupuesto a medida"],
      },
      highlight: {it: "Per delegare con flessibilità", en: "Flexible delegation", fr: "Délégation flexible", es: "Delegación flexible"},
    },
    {
      id: "support",
      title: {it: "Customer care e comunicazioni", en: "Customer care & communications", fr: "Relation client et communications", es: "Atención al cliente y comunicaciones"},
      rate: {it: "40 € / ora", en: "€40 / hour", fr: "40 € / heure", es: "40 € / hora"},
      rateDetail: {it: "Supporto scritto, in italiano e multilingue", en: "Written support for customers, in four languages", fr: "Échanges écrits avec les clients en quatre langues", es: "Atención escrita a clientes en cuatro idiomas"},
      items: {
        it: ["Gestione e organizzazione della posta", "Risposte ai clienti in bozza o concordate", "Follow-up e informazioni operative", "FAQ, modelli email e procedure", "Perimetro e ore concordati nel preventivo"],
        en: ["Email inbox organisation", "Drafted or approved customer responses", "Follow-ups and routine information", "FAQs, email templates and processes", "Scope and hours confirmed in the quote"],
        fr: ["Organisation de la messagerie", "Réponses clients rédigées ou validées", "Relances et informations pratiques", "FAQ, modèles d'e-mails et procédures", "Périmètre et heures définis au devis"],
        es: ["Organización del correo", "Respuestas a clientes redactadas o aprobadas", "Seguimientos e información operativa", "Preguntas frecuentes, plantillas y procesos", "Alcance y horas acordados en el presupuesto"],
      },
    },
    {
      id: "trans",
      title: {it: "Traduzione, localizzazione e comunicazione multilingue", en: "IT ↔ EN/FR/ES Translation & Localisation", fr: "Traduction professionnelle IT ↔ EN/FR/ES et localisation", es: "Traducción profesional IT ↔ EN/FR/ES y localización"},
      rate: {it: "Su preventivo", en: "On request", fr: "Sur devis", es: "Según presupuesto"},
      rateDetail: {it: "Da e verso l’italiano, secondo testo e destinazione", en: "Native Italian translation; other directions quoted individually", fr: "Traduction vers l’italien ; autres directions sur devis", es: "Traducción al italiano; otras direcciones bajo presupuesto"},
      items: {
        it: ["Testi generali: 0,10–0,13 €/parola sorgente", "Testi commerciali: 0,12–0,15 €/parola", "Traduzione specialistica: 0,14–0,20 €/parola", "Localizzazione: 0,13–0,20 €/parola", "Revisione: 35–45 €/ora; specialistica: 45–55 €/ora", "Minimo per incarico: 35 €; importo definitivo su preventivo"],
        en: ["General texts: €0.10–0.13/source word", "Commercial texts: €0.12–0.15/word", "Specialist translation: €0.14–0.20/word", "Localisation: €0.13–0.20/word", "Revision: €35–45/hour; specialist revision: €45–55/hour", "Minimum fee: €35; final price confirmed in the quote"],
        fr: ["Textes généraux : 0,10–0,13 €/mot source", "Textes commerciaux : 0,12–0,15 €/mot", "Traduction spécialisée : 0,14–0,20 €/mot", "Localisation : 0,13–0,20 €/mot", "Révision : 35–45 €/heure ; spécialisée : 45–55 €/heure", "Minimum de facturation : 35 € ; prix définitif sur devis"],
        es: ["Textos generales: 0,10–0,13 €/palabra de origen", "Textos comerciales: 0,12–0,15 €/palabra", "Traducción especializada: 0,14–0,20 €/palabra", "Localización: 0,13–0,20 €/palabra", "Revisión: 35–45 €/hora; especializada: 45–55 €/hora", "Importe mínimo: 35 €; precio definitivo según presupuesto"],
      },
      highlight: {it: "Italiano madrelingua", en: "Native Italian expertise", fr: "Italien langue maternelle", es: "Italiano nativo"},
    },
  ],
};

export function getServicePricingSummary(serviceKey: string, lang: Language): string {
  const categoryMap: Record<string, PricingCategory["id"]> = {
    backoffice: "va",
    va: "va",
    translation: "trans",
    trans: "trans",
    writing: "va",
    research: "va",
    support: "support",
    customerCare: "support",
    web: "va",
  };

  const targetId = categoryMap[serviceKey] || "va";
  const cat = PRICING_DATA.categories.find((c) => c.id === targetId);
  if (!cat) return "";

  const items = cat.items[lang] || cat.items.en;
  // Clean presentation without repeating the base rate when items already detail specific breakdowns
  return items.join("; ") + ".";
}

