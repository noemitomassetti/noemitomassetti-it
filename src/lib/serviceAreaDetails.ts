import type { Language } from "@/lib/i18n/types";

// Order corresponds to PUBLIC_SERVICE_COPY.items.
export const SERVICE_AREA_DETAILS: Record<Language, {title:string;items:string[]}[][]> = {
  "it": [
    [
      {
        "title": "Traduzione e localizzazione",
        "items": [
          "Priorità verso l’italiano da inglese, francese e spagnolo; anche dall’italiano verso queste tre lingue.",
          "Documenti professionali, corrispondenza, brochure, cataloghi, presentazioni, manuali non specialistici, articoli, materiali turistici, culturali e didattici, CV, lettere e comunicati stampa.",
          "Siti, landing page, e-commerce, cataloghi digitali, app, piattaforme, materiali promozionali, newsletter, e-mail, guide e FAQ; adeguamento culturale, valute, date, misure e convenzioni locali."
        ]
      },
      {
        "title": "Revisione e post-editing",
        "items": [
          "Correzione ortografica, grammaticale, sintattica e della punteggiatura; stile, chiarezza, leggibilità, coerenza, terminologia, registro e tono; riformulazione e controllo finale in IT, EN, FR, ES.",
          "Revisione di traduzioni esistenti, confronto con l’originale e post-editing leggero o completo di traduzioni automatiche e AI: errori, omissioni, aggiunte, letteralismi e fedeltà all’originale (IT ↔ EN, FR, ES)."
        ]
      },
      {
        "title": "Servizi linguistici complementari",
        "items": [
          "Trascrizione audio e video, sottotitolazione, traduzione e revisione dei sottotitoli, glossari bilingui e multilingui e banche dati terminologiche."
        ]
      }
    ],
    [
      {
        "title": "Segreteria e documenti",
        "items": [
          "Gestione e smistamento e-mail, corrispondenza multilingue, follow-up, agenda, appuntamenti, riunioni, videoconferenze, prenotazioni, trasferte, scadenze e promemoria; coordinamento con clienti e fornitori.",
          "Redazione e formattazione di documenti, presentazioni, archiviazione digitale, conversione di file, trascrizioni, digitalizzazione, modelli, verbali e riepiloghi."
        ]
      },
      {
        "title": "Back office e organizzazione",
        "items": [
          "Data entry, aggiornamento e verifica dati, pulizia database, fogli di calcolo, CRM, anagrafiche, rubriche, classificazione, raccolta ed elaborazione dati, report, tabelle e aggiornamento di dashboard esistenti.",
          "Ricerche online, verifica e organizzazione delle informazioni, monitoraggio attività e scadenze, strumenti di project management, procedure operative, checklist, flussi di lavoro e coordinamento di collaboratori e fornitori."
        ]
      },
      {
        "title": "Contenuti e strumenti digitali",
        "items": [
          "Caricamento e aggiornamento CMS, articoli, newsletter, contenuti multilingui, materiali informativi, impaginazione, guide, manuali operativi, moduli e questionari.",
          "Configurazione semplice di strumenti organizzativi, supporto operativo agli strumenti digitali e AI, prompt personalizzati e automazioni di attività ripetitive; non sviluppo tecnico."
        ]
      }
    ],
    [
      {
        "title": "Customer care inbound multilingue",
        "items": [
          "Esclusivamente via e-mail e ticket: richieste informative, prodotti e servizi, pre e post-vendita, ordini, spedizioni, reclami, resi e rimborsi secondo le procedure aziendali.",
          "Classificazione e monitoraggio ticket, follow-up, escalation ai reparti competenti, storico interazioni, risposte standard, FAQ, knowledge base, comunicazioni multilingue, report e feedback."
        ]
      },
      {
        "title": "Supporto operativo e-commerce",
        "items": [
          "Schede, immagini e descrizioni prodotto, redazione, traduzione e localizzazione, categorie, attributi, cataloghi digitali, marketplace, contenuti multilingui, controllo dati, prezzi e disponibilità secondo indicazioni.",
          "Monitoraggio e aggiornamento ordini, spedizioni, comunicazioni con corrieri e fornitori, resi, richieste di rimborso secondo procedure, report, richieste clienti, FAQ e informazioni su spedizioni e resi; segnalazione anomalie tecniche."
        ]
      }
    ]
  ],
  "en": [
    [
      {
        "title": "Translation and localisation",
        "items": [
          "Priority: English, French and Spanish into Italian; also Italian into all three languages.",
          "Professional documents, correspondence, brochures, catalogues, presentations, non-specialist manuals, articles, tourism, cultural and educational materials, CVs, letters and press releases.",
          "Websites, landing pages, e-commerce, digital catalogues, apps, platforms, promotional materials, newsletters, email, guides and FAQs; cultural adaptation, currencies, dates, measurements and local conventions."
        ]
      },
      {
        "title": "Editing and post-editing",
        "items": [
          "Spelling, grammar, syntax and punctuation; style, clarity, readability, consistency, terminology, register and tone; rewriting and final checks in IT, EN, FR and ES.",
          "Review of existing translations, source comparison and light or full post-editing of machine and AI translations: errors, omissions, additions, literal phrasing and fidelity (IT ↔ EN, FR, ES)."
        ]
      },
      {
        "title": "Complementary language services",
        "items": [
          "Audio and video transcription, subtitling, subtitle translation and editing, bilingual and multilingual glossaries and terminology databases."
        ]
      }
    ],
    [
      {
        "title": "Secretarial and document support",
        "items": [
          "Email management and sorting, multilingual correspondence, follow-up, calendars, appointments, meetings, video calls, bookings, business travel, deadlines and reminders; coordination with clients and suppliers.",
          "Document drafting and formatting, presentations, digital filing, file conversion, transcription, digitisation, templates, minutes and summaries."
        ]
      },
      {
        "title": "Back office and organisation",
        "items": [
          "Data entry, data updates and checks, database cleaning, spreadsheets, CRM, contact records, classification, data collection and processing, reports, tables and updates to existing dashboards.",
          "Online research, information verification and organisation, task and deadline tracking, project management tools, operating procedures, checklists, workflows and coordination of collaborators and suppliers."
        ]
      },
      {
        "title": "Digital content and tools",
        "items": [
          "CMS uploads and updates, articles, newsletters, multilingual content, informational material, layout, guides, operating manuals, forms and surveys.",
          "Simple configuration of organisational tools, operational support with digital and AI tools, tailored prompts and repetitive task automation; no technical development."
        ]
      }
    ],
    [
      {
        "title": "Multilingual inbound customer care",
        "items": [
          "Email and ticketing only: enquiries, products and services, pre- and after-sales support, orders, shipping, complaints, returns and refunds according to company procedures.",
          "Ticket classification and tracking, follow-up, escalation to relevant teams, interaction history, standard replies, FAQs, knowledge bases, multilingual communications, reports and feedback."
        ]
      },
      {
        "title": "E-commerce operations",
        "items": [
          "Product listings, images and descriptions, writing, translation and localisation, categories, attributes, digital catalogues, marketplaces, multilingual content, data checks, price and availability updates as instructed.",
          "Order tracking and updates, shipments, communication with carriers and suppliers, returns, refund requests according to procedures, reports, customer enquiries, FAQs and shipping and returns information; technical issue reporting."
        ]
      }
    ]
  ],
  "fr": [
    [
      {
        "title": "Traduction et localisation",
        "items": [
          "Priorité : de l’anglais, du français et de l’espagnol vers l’italien ; également de l’italien vers ces trois langues.",
          "Documents professionnels, correspondance, brochures, catalogues, présentations, manuels non spécialisés, articles, supports touristiques, culturels et pédagogiques, CV, lettres et communiqués de presse.",
          "Sites, pages de destination, e-commerce, catalogues numériques, applications, plateformes, supports promotionnels, newsletters, courriels, guides et FAQ ; adaptation culturelle, devises, dates, mesures et usages locaux."
        ]
      },
      {
        "title": "Révision et post-édition",
        "items": [
          "Orthographe, grammaire, syntaxe et ponctuation ; style, clarté, lisibilité, cohérence, terminologie, registre et ton ; reformulation et contrôle final en IT, EN, FR et ES.",
          "Révision de traductions existantes, comparaison avec l’original et post-édition légère ou complète de traductions automatiques et par IA : erreurs, omissions, ajouts, calques et fidélité (IT ↔ EN, FR, ES)."
        ]
      },
      {
        "title": "Services linguistiques complémentaires",
        "items": [
          "Transcription audio et vidéo, sous-titrage, traduction et révision de sous-titres, glossaires bilingues et multilingues et bases terminologiques."
        ]
      }
    ],
    [
      {
        "title": "Secrétariat et gestion documentaire",
        "items": [
          "Gestion et tri des courriels, correspondance multilingue, suivi, agenda, rendez-vous, réunions, visioconférences, réservations, déplacements, échéances et rappels ; coordination avec clients et fournisseurs.",
          "Rédaction et mise en forme de documents, présentations, archivage numérique, conversion de fichiers, transcription, numérisation, modèles, comptes rendus et synthèses."
        ]
      },
      {
        "title": "Back-office et organisation",
        "items": [
          "Saisie, mise à jour et contrôle des données, nettoyage des bases, tableurs, CRM, fiches et répertoires de contacts, classement, collecte et traitement des données, rapports, tableaux et mise à jour de tableaux de bord existants.",
          "Recherche en ligne, vérification et organisation des informations, suivi des tâches et délais, outils de gestion de projet, procédures opérationnelles, listes de contrôle, flux de travail et coordination des collaborateurs et fournisseurs."
        ]
      },
      {
        "title": "Contenus et outils numériques",
        "items": [
          "Publication et mise à jour dans les CMS, articles, newsletters, contenus multilingues, supports informatifs, mise en page, guides, manuels opérationnels, formulaires et questionnaires.",
          "Configuration simple d’outils d’organisation, aide opérationnelle aux outils numériques et d’IA, prompts personnalisés et automatisation de tâches répétitives ; sans développement technique."
        ]
      }
    ],
    [
      {
        "title": "Assistance client entrante multilingue",
        "items": [
          "Exclusivement par courriel et tickets : demandes d’information, produits et services, assistance avant et après-vente, commandes, expéditions, réclamations, retours et remboursements selon les procédures de l’entreprise.",
          "Classement et suivi des tickets, relances, transfert aux équipes compétentes, historique des échanges, réponses types, FAQ, bases de connaissances, communications multilingues, rapports et retours clients."
        ]
      },
      {
        "title": "Soutien opérationnel e-commerce",
        "items": [
          "Fiches, images et descriptions de produits, rédaction, traduction et localisation, catégories, attributs, catalogues numériques, places de marché, contenus multilingues, contrôle des données, prix et disponibilités selon les consignes.",
          "Suivi et mise à jour des commandes, expéditions, échanges avec transporteurs et fournisseurs, retours, demandes de remboursement selon les procédures, rapports, demandes clients, FAQ et informations sur livraison et retours ; signalement des anomalies techniques."
        ]
      }
    ]
  ],
  "es": [
    [
      {
        "title": "Traducción y localización",
        "items": [
          "Prioridad: del inglés, francés y español al italiano; también del italiano a estos tres idiomas.",
          "Documentos profesionales, correspondencia, folletos, catálogos, presentaciones, manuales no especializados, artículos, materiales turísticos, culturales y didácticos, currículos, cartas y comunicados de prensa.",
          "Sitios web, páginas de destino, comercio electrónico, catálogos digitales, aplicaciones, plataformas, materiales promocionales, boletines, correos, guías y preguntas frecuentes; adaptación cultural, monedas, fechas, medidas y convenciones locales."
        ]
      },
      {
        "title": "Revisión y posedición",
        "items": [
          "Ortografía, gramática, sintaxis y puntuación; estilo, claridad, legibilidad, coherencia, terminología, registro y tono; reformulación y control final en IT, EN, FR y ES.",
          "Revisión de traducciones existentes, cotejo con el original y posedición ligera o completa de traducciones automáticas y de IA: errores, omisiones, adiciones, literalismos y fidelidad (IT ↔ EN, FR, ES)."
        ]
      },
      {
        "title": "Servicios lingüísticos complementarios",
        "items": [
          "Transcripción de audio y vídeo, subtitulación, traducción y revisión de subtítulos, glosarios bilingües y multilingües y bases terminológicas."
        ]
      }
    ],
    [
      {
        "title": "Secretaría y documentación",
        "items": [
          "Gestión y clasificación de correos, correspondencia multilingüe, seguimiento, agenda, citas, reuniones, videoconferencias, reservas, viajes de trabajo, plazos y recordatorios; coordinación con clientes y proveedores.",
          "Redacción y formato de documentos, presentaciones, archivo digital, conversión de archivos, transcripción, digitalización, plantillas, actas y resúmenes."
        ]
      },
      {
        "title": "Back office y organización",
        "items": [
          "Introducción, actualización y verificación de datos, limpieza de bases, hojas de cálculo, CRM, fichas y agendas de contactos, clasificación, recopilación y tratamiento de datos, informes, tablas y actualización de paneles existentes.",
          "Investigación en línea, verificación y organización de información, seguimiento de tareas y plazos, herramientas de gestión de proyectos, procedimientos operativos, listas de control, flujos de trabajo y coordinación de colaboradores y proveedores."
        ]
      },
      {
        "title": "Contenidos y herramientas digitales",
        "items": [
          "Carga y actualización en CMS, artículos, boletines, contenidos multilingües, materiales informativos, maquetación, guías, manuales operativos, formularios y cuestionarios.",
          "Configuración sencilla de herramientas organizativas, apoyo operativo con herramientas digitales y de IA, instrucciones personalizadas y automatización de tareas repetitivas; sin desarrollo técnico."
        ]
      }
    ],
    [
      {
        "title": "Atención al cliente entrante multilingüe",
        "items": [
          "Exclusivamente por correo electrónico y tickets: consultas, productos y servicios, preventa y posventa, pedidos, envíos, reclamaciones, devoluciones y reembolsos según los procedimientos de la empresa.",
          "Clasificación y seguimiento de tickets, seguimiento de solicitudes, derivación a los departamentos pertinentes, historial de interacciones, respuestas estándar, preguntas frecuentes, bases de conocimiento, comunicaciones multilingües, informes y opiniones."
        ]
      },
      {
        "title": "Apoyo operativo al comercio electrónico",
        "items": [
          "Fichas, imágenes y descripciones de productos, redacción, traducción y localización, categorías, atributos, catálogos digitales, marketplaces, contenidos multilingües, comprobación de datos, precios y disponibilidad según indicaciones.",
          "Seguimiento y actualización de pedidos, envíos, comunicación con transportistas y proveedores, devoluciones, solicitudes de reembolso según procedimientos, informes, consultas de clientes, preguntas frecuentes e información sobre envíos y devoluciones; notificación de incidencias técnicas."
        ]
      }
    ]
  ]
};
