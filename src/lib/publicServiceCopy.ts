import type { Language } from "@/lib/i18n/types";

export const PUBLIC_SERVICE_COPY: Record<Language, { heading: string; intro: string; scope: string; short: string; items: [string, string][] }> = {
  "it": {
    "heading": "Attività da delegare e risultati concreti",
    "intro": "Seleziona il servizio in base alle tue esigenze operative. Ogni incarico viene definito per iscritto.",
    "scope": "Non offro amministrazione aziendale, supporto amministrativo, contabilità, fatturazione, attività fiscali, acquisizione clienti, lead generation, prospecting, telemarketing, appuntamenti commerciali o reclutamento di intervistati. Non svolgo sviluppo software né incarichi con compensi a risultato. La ricerca è informativa e a supporto di incarichi concordati; il customer care riguarda la clientela già acquisita.",
    "short": "Esclusi amministrazione, contabilità, fatturazione, fiscalità e acquisizione clienti.",
    "items": [
      [
        "Email, agenda, ordini e richieste dei clienti",
        "Segreteria, back office e assistenza scritta ai clienti già acquisiti: meno arretrati e scadenze sotto controllo."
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
        "File e dati disorganizzati",
        "Organizzazione di archivi, database e procedure: informazioni più facili da reperire."
      ],
      [
        "Contenuti web da aggiornare",
        "Revisione e adattamento dei testi di siti e landing page, senza sviluppo tecnico."
      ]
    ]
  },
  "en": {
    "heading": "Tasks you can delegate and practical outcomes",
    "intro": "Choose the service that fits your operational needs. Every assignment is agreed in writing.",
    "scope": "I do not offer business administration, administrative support, accounting, bookkeeping, invoicing, tax services, customer acquisition, lead generation, prospecting, telemarketing, sales appointment setting or interview recruitment. I do not provide software development or accept performance-based assignments. Research is informational and supports agreed assignments; customer care is for existing customers.",
    "short": "No business administration, accounting, invoicing, tax services or customer acquisition.",
    "items": [
      [
        "Email, calendars, orders and customer requests",
        "Secretarial and back-office support and written care for existing customers: fewer backlogs and clearer deadlines."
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
        "Documentary research for agreed assignments: checked sources and usable summaries."
      ],
      [
        "Disorganised files and data",
        "Organise files, databases and procedures to make information easier to retrieve."
      ],
      [
        "Website content to update",
        "Edit and adapt website and landing-page copy, without technical development."
      ]
    ]
  },
  "fr": {
    "heading": "Tâches à déléguer et résultats concrets",
    "intro": "Choisissez la prestation adaptée à vos besoins opérationnels. Chaque mission est définie par écrit.",
    "scope": "Je ne propose ni gestion administrative d’entreprise, ni assistance administrative, ni comptabilité, ni facturation, ni prestations fiscales, ni acquisition de clients, ni génération de leads, ni prospection, ni télémarketing, ni prise de rendez-vous commerciaux, ni recrutement de participants à des entretiens. Je ne réalise pas de développement logiciel et n’accepte pas de missions rémunérées au résultat. Les recherches documentaires soutiennent uniquement les missions convenues ; la relation client concerne les clients existants.",
    "short": "Hors gestion administrative, comptabilité, facturation, fiscalité et acquisition de clients.",
    "items": [
      [
        "Courriels, agendas, commandes et demandes clients",
        "Secrétariat, back-office et assistance écrite aux clients existants : moins de retards et des échéances mieux suivies."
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
        "Fichiers et données mal organisés",
        "Organisation des archives, bases de données et procédures pour retrouver les informations plus facilement."
      ],
      [
        "Contenus web à actualiser",
        "Révision et adaptation des textes de sites et pages de destination, sans développement technique."
      ]
    ]
  },
  "es": {
    "heading": "Tareas que puedes delegar y resultados concretos",
    "intro": "Elige el servicio según tus necesidades operativas. Cada encargo se define por escrito.",
    "scope": "No ofrezco administración empresarial, apoyo administrativo, contabilidad, facturación, servicios fiscales, captación de clientes, generación de leads, prospección, telemarketing, concertación de citas comerciales ni reclutamiento de participantes en entrevistas. No realizo desarrollo de software ni acepto encargos remunerados por resultados. La investigación informativa apoya únicamente los encargos acordados; la atención al cliente se limita a clientes existentes.",
    "short": "No incluye administración, contabilidad, facturación, fiscalidad ni captación de clientes.",
    "items": [
      [
        "Correo, agenda, pedidos y solicitudes de clientes",
        "Secretaría, back office y atención escrita a clientes existentes: menos tareas pendientes y mejor seguimiento de plazos."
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
        "Archivos y datos desorganizados",
        "Organización de archivos, bases de datos y procedimientos para localizar la información fácilmente."
      ],
      [
        "Contenidos web que necesitan actualización",
        "Revisión y adaptación de textos de sitios web y páginas de destino, sin desarrollo técnico."
      ]
    ]
  }
};
