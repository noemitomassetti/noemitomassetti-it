import type { Language } from "@/lib/i18n/types";

export const PUBLIC_SERVICE_COPY: Record<Language, { heading: string; intro: string; scope: string; short: string; items: [string, string][] }> = {
  "it": {
    "heading": "Servizi professionali",
    "intro": "Ogni incarico viene definito per iscritto.",
    "scope": "Offro servizi linguistici, segreteria da remoto e back office, customer care inbound ed e-commerce. L’assistenza clienti avviene esclusivamente via e-mail e ticket.",
    "short": "Non offro contabilità, fatturazione, fiscalità, acquisizione clienti, SEO o sviluppo tecnico.",
    "items": [
      [
        "Servizi linguistici",
        "Traduzione e localizzazione tra italiano e inglese, francese o spagnolo in entrambe le direzioni; revisione, post-editing, sottotitoli e glossari."
      ],
      [
        "Segreteria da remoto e back office",
        "E-mail, agenda, documenti, archivi, dati, CRM, ricerche, report, contenuti digitali e semplici automazioni operative."
      ],
      [
        "Customer care ed e-commerce",
        "Assistenza multilingue via e-mail e ticket, pre e post-vendita, ordini, spedizioni, resi, cataloghi e marketplace."
      ]
    ]
  },
  "en": {
    "heading": "Professional services",
    "intro": "Every assignment is agreed in writing.",
    "scope": "I provide language services, remote secretarial and back-office support, inbound customer care and e-commerce support. Customer service is exclusively by email and ticketing.",
    "short": "No accounting, invoicing, tax services, lead generation, SEO or technical development.",
    "items": [
      [
        "Language services",
        "Translation and localisation between Italian and English, French or Spanish in both directions; editing, post-editing, subtitles and glossaries."
      ],
      [
        "Remote secretarial and back-office support",
        "Email, calendars, documents, archives, data, CRM, research, reporting, digital content and simple workflow automation."
      ],
      [
        "Customer care and e-commerce",
        "Multilingual email and ticket support, pre- and after-sales enquiries, orders, shipping, returns, catalogues and marketplaces."
      ]
    ]
  },
  "fr": {
    "heading": "Services professionnels",
    "intro": "Chaque mission est définie par écrit.",
    "scope": "Je propose des services linguistiques, du secrétariat à distance et du back-office, ainsi que de l’assistance client entrante et du soutien e-commerce. L’assistance client se fait exclusivement par courriel et tickets.",
    "short": "Pas de comptabilité, facturation, fiscalité, prospection, SEO ni développement technique.",
    "items": [
      [
        "Services linguistiques",
        "Traduction et localisation entre l’italien et l’anglais, le français ou l’espagnol dans les deux sens ; révision, post-édition, sous-titres et glossaires."
      ],
      [
        "Secrétariat à distance et back-office",
        "Courriels, agendas, documents, archives, données, CRM, recherches, rapports, contenus numériques et automatisations simples."
      ],
      [
        "Assistance client et e-commerce",
        "Assistance multilingue par courriel et tickets, avant et après-vente, commandes, expéditions, retours, catalogues et places de marché."
      ]
    ]
  },
  "es": {
    "heading": "Servicios profesionales",
    "intro": "Cada encargo se acuerda por escrito.",
    "scope": "Ofrezco servicios lingüísticos, secretaría a distancia y back office, atención al cliente entrante y apoyo al comercio electrónico. La atención al cliente se presta exclusivamente por correo electrónico y tickets.",
    "short": "No ofrezco contabilidad, facturación, fiscalidad, captación de clientes, SEO ni desarrollo técnico.",
    "items": [
      [
        "Servicios lingüísticos",
        "Traducción y localización entre el italiano y el inglés, francés o español en ambas direcciones; revisión, posedición, subtítulos y glosarios."
      ],
      [
        "Secretaría a distancia y back office",
        "Correo, agenda, documentos, archivos, datos, CRM, investigación, informes, contenidos digitales y automatizaciones sencillas."
      ],
      [
        "Atención al cliente y comercio electrónico",
        "Asistencia multilingüe por correo y tickets, preventa y posventa, pedidos, envíos, devoluciones, catálogos y marketplaces."
      ]
    ]
  }
};
