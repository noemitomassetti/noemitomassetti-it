import type { Language } from "@/lib/i18n/types";

export const PUBLIC_SERVICE_COPY: Record<Language, { heading: string; intro: string; scope: string; short: string; items: [string, string][] }> = {
  "it": {
    "heading": "Le attività che puoi affidarmi",
    "intro": "Seleziona il servizio in base alle tue esigenze operative. Ogni incarico viene definito per iscritto.",
    "scope": "Offro segreteria organizzativa, back office, comunicazioni, traduzioni e ricerche informative. Non svolgo amministrazione aziendale, contabilità, fatturazione, ricerca o acquisizione di clienti, telemarketing, reclutamento o sviluppo software. Posso seguire contatti già indicati dal cliente.",
    "short": "Esclusi amministrazione, contabilità, fatturazione, fiscalità e procacciamento di clienti.",
    "items": [
      [
        "Email, agenda, ordini e richieste dei clienti",
        "Segreteria, back office e assistenza scritta ai clienti: meno arretrati e scadenze sotto controllo. Gestisco anche comunicazioni e follow-up con potenziali clienti indicati dal committente, secondo le sue istruzioni, senza ricercare o procacciare nuovi clienti."
      ],
      [
        "Documenti e comunicazioni in altre lingue",
        "Traduzione specialistica IT ↔ EN/FR/ES e localizzazione: contenuti adatti ai destinatari."
      ],
      [
        "Testi da preparare o revisionare",
        "Redazione, revisione e adattamento di testi: documenti e comunicazioni più chiari."
      ],
      [
        "Informazioni da raccogliere e confrontare",
        "Ricerche documentali per incarichi concordati: fonti verificate e sintesi utilizzabili."
      ],
      [
        "File e dati da organizzare",
        "Organizzazione di archivi, database e procedure: informazioni più facili da reperire."
      ],
      [
        "Contenuti web da aggiornare",
        "Revisione e adattamento dei testi di siti e landing page, senza sviluppo tecnico."
      ]
    ]
  },
  "en": {
    "heading": "What I can help you with",
    "intro": "Choose the service that fits your operational needs. Every assignment is agreed in writing.",
    "scope": "I provide organisational secretarial support, operational back office, communications, translation and informational research. I do not offer business administration, accounting, invoicing, prospecting or customer acquisition, telemarketing, recruitment or software development. I can support contacts identified by the client.",
    "short": "No business administration, accounting, invoicing, tax services or sourcing new customers.",
    "items": [
      [
        "Email, calendars, orders and customer requests",
        "Secretarial and back-office support, including written customer service, to help manage pending tasks and deadlines. I also handle communications and follow-ups with prospective customers identified by the client, following their instructions, without sourcing or acquiring new customers."
      ],
      [
        "Documents and communications in other languages",
        "Specialised IT ↔ EN/FR/ES translation and localisation: content tailored to its audience."
      ],
      [
        "Texts to write or revise",
        "Writing, editing and adaptation: clearer documents and professional communications."
      ],
      [
        "Information to collect and compare",
        "Research for agreed assignments, with source checks and clear summaries."
      ],
      [
        "Files and data to organise",
        "Organise files, databases and procedures to make information easier to retrieve."
      ],
      [
        "Website content to update",
        "Edit and adapt website and landing-page copy, without technical development."
      ]
    ]
  },
  "fr": {
    "heading": "Les tâches que vous pouvez me confier",
    "intro": "Choisissez la prestation adaptée à vos besoins opérationnels. Chaque mission est définie par écrit.",
    "scope": "Je propose du secrétariat organisationnel, du back-office opérationnel, de la communication, de la traduction et de la recherche documentaire. Je n’assure ni gestion administrative, ni comptabilité, ni facturation, ni prospection ou acquisition de clients, ni télémarketing, recrutement ou développement logiciel. Je peux suivre des contacts indiqués par le client.",
    "short": "Hors gestion administrative, comptabilité, facturation, fiscalité et recherche de nouveaux clients.",
    "items": [
      [
        "Courriels, agendas, commandes et demandes clients",
        "Secrétariat, back-office et assistance écrite aux clients : moins de retards et des échéances mieux suivies. Je gère également les échanges et le suivi des clients potentiels identifiés par le client, selon ses consignes, sans rechercher ni acquérir de nouveaux clients."
      ],
      [
        "Documents et échanges en langues étrangères",
        "Traduction spécialisée IT ↔ EN/FR/ES et localisation : des contenus adaptés aux destinataires."
      ],
      [
        "Textes à rédiger ou à réviser",
        "Rédaction, révision et adaptation : des documents et échanges plus clairs."
      ],
      [
        "Informations à recueillir et comparer",
        "Recherche documentaire pour les missions convenues : sources vérifiées et synthèses exploitables."
      ],
      [
        "Fichiers et données à organiser",
        "Organisation des archives, bases de données et procédures pour retrouver les informations plus facilement."
      ],
      [
        "Contenus web à actualiser",
        "Révision et adaptation des textes de sites et pages de destination, sans développement technique."
      ]
    ]
  },
  "es": {
    "heading": "En qué puedo ayudarte",
    "intro": "Elige el servicio según tus necesidades operativas. Cada encargo se define por escrito.",
    "scope": "Ofrezco secretaría organizativa, back office operativo, comunicaciones, traducción e investigación informativa. No realizo administración empresarial, contabilidad, facturación, prospección o captación de clientes, telemarketing, selección de participantes ni desarrollo de software. Puedo dar seguimiento a contactos indicados por el cliente.",
    "short": "No incluye administración, contabilidad, facturación, fiscalidad ni búsqueda de nuevos clientes.",
    "items": [
      [
        "Correo, agenda, pedidos y solicitudes de clientes",
        "Secretaría, back office y atención escrita a clientes: menos tareas pendientes y mejor seguimiento de plazos. También gestiono comunicaciones y seguimientos con potenciales clientes indicados por el cliente, según sus instrucciones, sin buscar ni captar nuevos clientes."
      ],
      [
        "Documentos y comunicaciones en otros idiomas",
        "Traducción especializada IT ↔ EN/FR/ES y localización: contenidos adaptados a sus destinatarios."
      ],
      [
        "Textos que necesitan redacción o revisión",
        "Redacción, revisión y adaptación: documentos y comunicaciones más claros."
      ],
      [
        "Información que debes recopilar y comparar",
        "Investigación documental para encargos acordados: fuentes verificadas y resúmenes útiles."
      ],
      [
        "Archivos y datos que necesitas organizar",
        "Organización de archivos, bases de datos y procedimientos para localizar la información fácilmente."
      ],
      [
        "Contenidos web que necesitan actualización",
        "Revisión y adaptación de textos de sitios web y páginas de destino, sin desarrollo técnico."
      ]
    ]
  }
};
