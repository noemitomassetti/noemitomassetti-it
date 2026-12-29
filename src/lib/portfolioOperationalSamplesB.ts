import type { OperationalDeepCase } from "./portfolioOperationalTypes";

/** Original sample work samples. No client data or commissioned work is disclosed. */
export const OPERATIONAL_SAMPLES_B: OperationalDeepCase[] = [
  {
    "id": "research-existing-italian-customers",
    "category": "research",
    "title": {
      "it": "Ricerca informativa: confronto strumenti per clienti italiani già acquisiti",
      "en": "Italy-focused desk research: tool comparison",
      "fr": "Recherche documentaire liée aux clients italiens",
      "es": "Investigación documental para clientes italianos"
    },
    "service": {
      "it": "Ricerche informative e benchmark",
      "en": "Desk research and informational benchmarks",
      "fr": "Recherche documentaire et comparaison",
      "es": "Investigación documental y comparación"
    },
    scenario: {
      "it": "Costruire una griglia di valutazione degli strumenti di assistenza destinati a clienti italiani già acquisiti, con criteri verificabili e limiti espliciti.",
      "en": "Build a support-tool assessment framework for existing Italian customers, with verifiable criteria and explicit limits.",
      "fr": "Construire une grille d’évaluation d’outils d’assistance pour les clients italiens existants, avec critères et limites explicites.",
      "es": "Crear una matriz de evaluación de herramientas de atención a clientes italianos actuales, con criterios verificables y límites explícitos."
    },
    "objective": {
      "it": "Proporre un confronto verificabile di funzionalità, costi e requisiti, senza aggiungere senza riscontro fonti, listini aggiornati o certificazioni.",
      "en": "Create a reproducible comparison with explicit unknowns and no unsupported vendor facts.",
      "fr": "Comparer les critères de façon transparente, sans inventer des prix ou des sources.",
      "es": "Comparar criterios sin añadir sin confirmar precios ni fuentes verificadas."
    },
    "inputs": {
      "it": "Tre soluzioni chiamate A, B e C, tutte di esempio; requisiti di prova: permessi, esportazione, italiano, semplicità e prezzi.",
      "en": "Three entirely sample product profiles; criteria: roles, export, Italian UI, complexity and pricing.",
      "fr": "Trois outils de référence et des critères explicites.",
      "es": "Tres perfiles de herramientas y criterios explícitos."
    },
    "workflow": [
      {
        "it": "Definire scopo e criteri assieme al responsabile.",
        "en": "Agree scope and selection criteria with the owner.",
        "fr": "Définir les critères avec le responsable.",
        "es": "Definir el alcance y los criterios."
      },
      {
        "it": "Separare documentazione ufficiale, dati da verificare e ipotesi.",
        "en": "Distinguish documented facts, gaps and hypotheses.",
        "fr": "Séparer faits, lacunes et hypothèses.",
        "es": "Separar hechos, dudas e hipótesis."
      },
      {
        "it": "Organizzare una matrice che non trasformi le lacune in punteggi non confermati.",
        "en": "Use a matrix that preserves unknowns instead of guessed scores.",
        "fr": "Afficher les informations manquantes.",
        "es": "Mostrar los datos pendientes."
      },
      {
        "it": "Preparare un memo con verifiche successive e decisioni da confermare.",
        "en": "Deliver a decision memo and verification steps.",
        "fr": "Remettre une note de synthèse.",
        "es": "Entregar un informe de decisión."
      }
    ],
    "artifacts": [
      {
        "title": {
          "it": "Brief e criteri di ricerca",
          "en": "Research brief",
          "fr": "Cahier des critères",
          "es": "Brief de investigación"
        },
        "content": "RICERCA INFORMATIVA — CRITERI DI RICERCA\nScopo: scegliere uno strumento per tracciare le richieste postvendita di clienti italiani già acquisiti.\nPesi concordabili: ruoli/permessi 30%; esportazione dati 25%; interfaccia italiana 20%; facilità d'uso 15%; costi trasparenti 10%. Totale 100%.\nRequisiti minimi: almeno due livelli di accesso; registrazione stato e responsabile; esportazione dati in formato leggibile.\nFonti da consultare in un incarico reale: documentazione ufficiale del fornitore, listini pubblici datati, pagine sulle autorizzazioni e condizioni di conservazione dei dati.\nEscluso: ricerca di nuovi potenziali clienti, raccolta di contatti commerciali o attività di outreach.\nQuesto testo dimostra il metodo, non dichiara che le fonti siano già state consultate.",
        "explanation": {
          "it": "I criteri precedono il confronto, evitando valutazioni arbitrarie.",
          "en": "Criteria are set before comparing products, reducing subjective rankings.",
          "fr": "Les critères précèdent la comparaison.",
          "es": "Los criterios preceden la comparación."
        }
      },
      {
        "title": {
          "it": "Matrice e memo di verifica",
          "en": "Comparison matrix and verification memo",
          "fr": "Tableau et note de vérification",
          "es": "Matriz e informe"
        },
        "content": "REGISTRO DELLE EVIDENZE | fonti di riferimento interne (non fonti esterne verificate)\nData di riferimento 18/11/2026. A, B, C rappresentano profili ipotetici, non recensioni di prodotti.\nA-01 | scheda funzionale v1: «2 livelli assegnabili; esportazione CSV di ID, stato e referente; interfaccia italiana completa; cinque passaggi per aprire un ticket; costo non indicato».\nB-01 | scheda funzionale v1: «Ruoli e possibilità di export non specificati; interfaccia solo in inglese; procedura di apertura non descritta; costo non indicato».\nC-01 | scheda funzionale v1: «3 ruoli assegnabili; esportazione JSON di ID, stato e referente; interfaccia italiana parziale; sette passaggi per aprire un ticket; costo non indicato».\nMATRICE DI RAFFRONTO\nCriterio | A | B | C\nMinimo 2 ruoli | Sì | Non documentato | Sì\nRegistro stato + referente | Sì | Non documentato | Sì\nExport leggibile | CSV tabellare | Non documentato | JSON strutturato, conversione da verificare\nItaliano | Completo | No | Parziale\nSemplicità (passaggi dichiarati) | 5 | Non documentato | 7\nCosto | Non documentato | Non documentato | Non documentato\nA e C superano in via preliminare i requisiti documentati; B resta sospesa. Nessuna prova tecnica, costo o disponibilità sul mercato è stata verificata.",
        "explanation": {
          "it": "Le lacune restano visibili: non si inventano giudizi o prezzi verificati.",
          "en": "Unknowns remain visible; the matrix does not invent live prices.",
          "fr": "Les inconnues restent visibles.",
          "es": "Las incógnitas quedan visibles."
        }
      },
      {
        "title": {
          "it": "Matrice decisionale e approvazioni",
          "en": "Decision matrix and approval trail",
          "fr": "Matrice de décision et validations",
          "es": "Matriz de decisión y aprobaciones"
        },
        "content": "MATRICE DECISIONALE | pesi del brief: accessi 30%, export 25%, italiano 20%, semplicità 15%, costi 10%.\nRubrica di lavoro: accessi 5 = almeno tre ruoli, 4 = due; export 5 = CSV con campi minimi, 3 = JSON con campi minimi; italiano 5 = completo, 3 = parziale, 0 = assente; semplicità 5 = massimo cinque passaggi, 3 = sei o sette; costo 5 = completo verificato, 0 = non sostenibile secondo budget approvato. ND = dato non documentato, distinto da zero.\nA | 4 × 0,30 + 5 × 0,25 + 5 × 0,20 + 5 × 0,15 = 4,20 punti su 4,50 valutabili (93,3%). Costo ND.\nC | 5 × 0,30 + 3 × 0,25 + 3 × 0,20 + 3 × 0,15 = 3,30 punti su 4,50 valutabili (73,3%). Costo ND.\nB | italiano 0; altri dati ND: non classificabile rispetto ai requisiti minimi.\nConfronto provvisorio sui medesimi pesi noti: A è il profilo da approfondire per primo; C è alternativa. Il costo può influenzare la scelta e non è valutato. Non attribuire un punteggio a condizioni non documentate.\nProssimi controlli: prova di apertura/chiusura ticket, esportazione con campi e caratteri accentati, revoca accessi, traduzione italiana delle schermate principali, documenti contrattuali e costi effettivi. Per ciascuno annotare URL ufficiale, data, versione o piano, risultato e referente. Nessuna scelta di acquisto effettuata.",
        "explanation": {
          "it": "Il confronto distingue dati verificati, valutazioni interne e decisione riservata al cliente, senza trasformarsi in acquisizione di contatti.",
          "en": "The matrix separates verifiable facts, sample scoring and the client's final approval; it is not a prospecting exercise.",
          "fr": "La matrice sépare faits vérifiables, notes de référence et décision du client, sans démarche de prospection.",
          "es": "La matriz distingue los hechos verificables, las puntuaciones de referencia y la aprobación del cliente, sin prospección comercial."
        }
      }
    ],
    "qualityChecks": [
      {
        "it": "Pesi sommati e nessuna fonte non confermata attribuita a imprese reali.",
        "en": "Weights sum to 100%; no sample claims about real vendors.",
        "fr": "Pondérations à 100 %, sans fausses sources.",
        "es": "Pesos al 100 %, sin fuentes de referencia como reales."
      },
      {
        "it": "Nessuna attività assimilabile a lead generation.",
        "en": "No lead generation or prospect sourcing.",
        "fr": "Aucune prospection.",
        "es": "Sin captación comercial."
      },
      {
        "it": "I pesi sommano a 100%; i punteggi parziali sono 4,20 e 3,30 su 4,50; nessun costo non confermato.",
        "en": "Weights total 100%; interim scores are 4.20 and 3.30 out of 4.50; no unsupported costs.",
        "fr": "Les poids totalisent 100 % ; scores partiels 4,20 et 3,30 sur 4,50 ; aucun coût non confirmé.",
        "es": "Los pesos suman 100 %; resultados parciales 4,20 y 3,30 sobre 4,50; sin costes no confirmados."
      }
    ],
    "limits": {
      "it": "Solo ricerche informative a supporto di attività in corso; non consulenza legale, certificazioni privacy o acquisizione clienti.",
      "en": "Informational research, not legal advice, privacy certification or customer acquisition.",
      "fr": "Recherche documentaire, sans conseil juridique ni prospection.",
      "es": "Investigación informativa, sin asesoría jurídica ni captación."
    },
    "handoff": {
      "it": "Brief, matrice confrontabile e memo con controlli da eseguire.",
      "en": "Brief, comparison and verification memo.",
      "fr": "Brief, matrice et note de vérification.",
      "es": "Brief, matriz y comprobaciones."
    }
  },
  {
    "id": "web-copy-before-after",
    "category": "web",
    "title": {
      "it": "Contenuti web: pagina servizi riscritta, con FAQ e CTA",
      "en": "Website copy: full service-page before and after",
      "fr": "Révision d'une page de services et de sa FAQ",
      "es": "Contenido web: página de servicios antes y después"
    },
    "service": {
      "it": "Contenuti per siti e landing page",
      "en": "Existing website and landing-page copy",
      "fr": "Contenus de sites et pages de destination",
      "es": "Contenidos para sitios y páginas de destino"
    },
    scenario: {
      "it": "Revisionare una pagina di servizi: definire le richieste gestibili, rendere chiaro il processo di assistenza e rimuovere promesse non supportate dal testo.",
      "en": "Edit a services page to define supported requests, clarify the support process and remove unsupported promises.",
      "fr": "Réviser une page de services : préciser les demandes traitées, clarifier l’assistance et supprimer les promesses non étayées.",
      "es": "Revisar una página de servicios: definir consultas gestionables, aclarar el proceso y eliminar promesas sin respaldo."
    },
    "objective": {
      "it": "Riscrivere la pagina in modo chiaro e utile, con destinatari, limiti, modalità, FAQ e richiesta di contatto, senza aggiungere senza riscontro tempi garantiti.",
      "en": "Deliver accurate CMS-ready copy, FAQs and next steps without unsupported service promises.",
      "fr": "Créer des textes fiables pour CMS, FAQ et prise de contact.",
      "es": "Crear textos claros listos para CMS, preguntas y contacto."
    },
    "inputs": {
      "it": "Bozza di partenza: «Siamo leader, rispondiamo sempre immediatamente e risolviamo ogni problema». Nel brief non ci sono prove del primato né tempi di risposta garantiti.",
      "en": "Sample original claims to be a market leader and always reply instantly, without supporting evidence.",
      "fr": "Texte de référence promettant une réponse immédiate sans preuve.",
      "es": "Borrador de referencia que promete atención inmediata sin confirmación."
    },
    "workflow": [
      {
        "it": "Individuare affermazioni non dimostrate.",
        "en": "Identify unsupported claims.",
        "fr": "Identifier les affirmations non fondées.",
        "es": "Identificar afirmaciones sin base."
      },
      {
        "it": "Definire struttura informativa e pubblico.",
        "en": "Define content hierarchy and audience.",
        "fr": "Définir l'architecture et le public.",
        "es": "Definir estructura y público."
      },
      {
        "it": "Riscrivere testi e microcopy con perimetro chiaro.",
        "en": "Rewrite copy and UI labels with clear scope.",
        "fr": "Réviser le texte et les libellés.",
        "es": "Reescribir textos y etiquetas."
      },
      {
        "it": "Preparare FAQ e controlli pre-pubblicazione.",
        "en": "Prepare FAQs and pre-publication checks.",
        "fr": "Préparer FAQ et vérifications.",
        "es": "Preparar preguntas y controles."
      }
    ],
    "artifacts": [
      {
        "title": {
          "it": "Prima/dopo: presentazione del servizio",
          "en": "Before/after: service copy",
          "fr": "Avant/après : présentation",
          "es": "Antes/después: presentación"
        },
        "content": "VERSIONE INIZIALE — TESTO DI PARTENZA\nH1: Soluzioni complete per ogni esigenza\nTesto: Siamo leader del settore e rispondiamo sempre in tempo reale. Ogni problema sarà risolto subito.\nPulsante: Scopri di più\n\nVERSIONE REVISIONATA — ESEMPIO EDITORIALE\nH1: Informazioni e assistenza scritta per i tuoi ordini in corso\nSottotitolo: Hai un ordine già effettuato e vuoi verificare un documento, una disponibilità o lo stato della tua richiesta? Scrivici: raccogliamo le informazioni necessarie e le verifichiamo con il referente competente.\nH2: Che cosa possiamo verificare\n• Stato delle richieste associate a ordini esistenti.\n• Documenti e informazioni già disponibili.\n• Segnalazioni da inoltrare al reparto competente.\nH2: Come funziona\n1. Invia il riferimento dell'ordine, senza dati bancari o credenziali.\n2. Verifichiamo la richiesta ed eventuali informazioni mancanti.\n3. Ti comunichiamo un aggiornamento attendibile oppure il prossimo passo.\nPulsante: Invia una richiesta di assistenza.\nNota editoriale: non promettere tempi di risposta senza accordo e dati verificati.",
        "explanation": {
          "it": "Il testo rivisto chiarisce il valore concreto senza promettere risultati non documentati.",
          "en": "The revision explains the process without fabricating outcomes.",
          "fr": "La version révisée explique les étapes sans promesses non confirmées.",
          "es": "La versión revisada concreta el proceso sin promesas no confirmadas."
        }
      },
      {
        "title": {
          "it": "FAQ e controllo editoriale",
          "en": "FAQ and editorial checks",
          "fr": "FAQ et vérification",
          "es": "FAQ y revisión"
        },
        "content": "FAQ — ESEMPIO PER IL SITO\nD: Posso chiedere un aggiornamento su un ordine esistente?\nR: Sì, comunicando il riferimento, in modo che il team possa individuare la richiesta.\nD: Posso ottenere una conferma immediata della consegna?\nR: La data può essere comunicata soltanto dopo verifica delle informazioni disponibili.\nD: Posso modificare l'ordine dal modulo?\nR: Puoi inviare una richiesta di modifica; eventuali variazioni richiedono conferma del referente autorizzato.\n\nCHECKLIST PER LA PUBBLICAZIONE\n□ H1 descrittivo e pertinente.\n□ Nessun «leader del mercato» non dimostrato.\n□ Nessun tempo di risposta garantito senza prova.\n□ CTA coerente con ciò che il modulo può realmente gestire.\n□ Dati sensibili non richiesti.\n□ Testi e condizioni verificati e approvati dal committente.\nCONSEGNA: testo editoriale pronto per CMS esistente; non include sviluppo, hosting o configurazione del sito.",
        "explanation": {
          "it": "Le FAQ rendono il servizio comprensibile e preservano le autorizzazioni del committente.",
          "en": "FAQs clarify scope and approval conditions.",
          "fr": "La FAQ clarifie le périmètre et les validations.",
          "es": "La FAQ aclara el servicio y las autorizaciones."
        }
      },
      {
        "title": {
          "it": "Scheda pronta per l'inserimento nel CMS",
          "en": "CMS-ready editorial content sheet",
          "fr": "Fiche éditoriale prête pour le CMS",
          "es": "Ficha editorial lista para el CMS"
        },
        "content": "DOCUMENTO DI LAVORO — SCHEDA REDAZIONALE PER SITO ESISTENTE\nPagina: Servizio di assistenza scritta ai clienti già acquisiti.\nTitolo SEO proposto: Assistenza clienti via email | Servizi e modalità operative\nMeta description proposta: Scopri come richiedere assistenza scritta per ordini già effettuati, quali informazioni preparare e come viene verificata una richiesta.\nH1: Assistenza scritta per i tuoi ordini\nTesto introduttivo: Hai già effettuato un ordine e desideri ricevere informazioni? Scrivici indicando il codice ordine e la tua richiesta. Verificheremo i dati disponibili e ti risponderemo dopo la verifica.\nFAQ: Posso modificare un ordine già confermato? Ogni richiesta viene verificata in base allo stato dell'ordine; nessuna modifica è garantita senza conferma.\nCTA: Invia una richiesta di assistenza\nControlli: un solo H1, nessuna promessa di risposta immediata, terminologia coerente, linguaggio semplice, testi dei pulsanti descrittivi.\nConsegna: contenuti testuali per un CMS già esistente; installazione, codice, SEO tecnico e pubblicazione non inclusi.",
        "explanation": {
          "it": "Non soltanto una riscrittura: il cliente vede titolo, metadati, H1, FAQ, CTA e controlli editoriali, con confini tecnici dichiarati.",
          "en": "A practical deliverable: title, metadata, H1, FAQ, CTA and editorial checks, with technical development clearly excluded.",
          "fr": "Un livrable concret : titre, métadonnées, H1, FAQ, appel à l'action et contrôles rédactionnels, hors développement technique.",
          "es": "Un entregable práctico con título, metadatos, H1, FAQ, CTA y controles editoriales; no incluye desarrollo técnico."
        }
      },
      {
        "title": {
          "it": "Consegna editoriale per la pagina web",
          "en": "Website editorial handoff",
          "fr": "Livraison éditoriale web",
          "es": "Entrega editorial web"
        },
        "language": "it",
        "content": "MATRICE DI CONSEGNA | pagina Assistenza scritta | v02\nBlocco | Scopo | Criterio di accettazione\nH1 | Identificare servizio e pubblico | Un H1, chiaro già fuori contesto.\nIntro | Esplicitare l'azione | Il lettore comprende che deve avere una richiesta relativa a un ordine esistente.\nH2 ambito | Precisare cosa si può verificare | Tre esempi, nessun primato o garanzia.\nH2 modalità | Descrivere i passaggi | Riferimento → verifica → aggiornamento; non promessa di risoluzione.\nFAQ | Prevenire richieste ambigue | Tre risposte, modifica non automatica, data non garantita.\nCTA | Passare al canale effettivo | «Invia una richiesta di assistenza», destinazione da validare.\nTitle + description | Risultato di ricerca informativo | Unici, pertinenti, senza promesse non documentate.\nControllo finale testuale: uniformità del «tu», lessico ordine/richiesta, leggibilità per piccoli schermi, CTA comprensibile isolatamente.\nDa approvare prima della pubblicazione: canale di contatto, elenco dei servizi effettivi e procedura. Test tecnici di link, moduli, accessibilità e SEO a cura del responsabile del sito. Nessun dato di traffico o conversione è dichiarato, perché non esiste una pubblicazione reale della pagina di lavoro.",
        "explanation": {
          "it": "La consegna separa copy validabile, indicazioni di implementazione e test tecnici non eseguiti.",
          "en": "The handoff separates copy acceptance, implementation notes and unperformed technical tests.",
          "fr": "La livraison sépare texte, intégration et tests techniques non réalisés.",
          "es": "La entrega separa textos, integración y pruebas técnicas no realizadas."
        }
      }
    ],
    "qualityChecks": [
      {
        "it": "Nessuna promessa commerciale non autorizzata.",
        "en": "No unapproved marketing or timing claims.",
        "fr": "Aucun engagement non validé.",
        "es": "Sin promesas no autorizadas."
      },
      {
        "it": "La consegna riguarda soltanto contenuti editoriali.",
        "en": "Editorial deliverables only.",
        "fr": "Prestation éditoriale uniquement.",
        "es": "Entrega solo editorial."
      }
    ],
    "limits": {
      "it": "Nessun sviluppo web, manutenzione tecnica, campagne, acquisizione clienti o garanzia SEO.",
      "en": "No web development, maintenance, sales campaigns or SEO ranking guarantees.",
      "fr": "Sans développement, maintenance ni garantie de classement.",
      "es": "Sin desarrollo, mantenimiento ni garantías de posicionamiento."
    },
    "handoff": {
      "it": "Pagina riscritta con paragrafi, CTA, FAQ e checklist di approvazione.",
      "en": "CMS-ready service page, FAQs, CTA and sign-off checklist.",
      "fr": "Page de services, FAQ, CTA et validation.",
      "es": "Página de servicios, FAQ, CTA y revisión."
    }
  },
  {
    "id": "catalogue-price-list-proofreading",
    "category": "writing",
    "title": {
      "it": "Catalogo e listino: revisione testuale con anomalie da verificare",
      "en": "Product catalogue editing with a documented issue log",
      "fr": "Révision d'un catalogue avec suivi d'anomalies",
      "es": "Revisión de catálogo con registro de incidencias"
    },
    "service": {
      "it": "Revisione di cataloghi, schede e listini",
      "en": "Catalogue and product-copy editing",
      "fr": "Révision de catalogues et fiches",
      "es": "Revisión de catálogos y fichas"
    },
    scenario: {
      "it": "Revisionare tre schede prodotto (Sfera, Nastro, Linea), controllando materiali, unità, colori e istruzioni di manutenzione rispetto ai dati disponibili.",
      "en": "Review three product records (Sfera, Nastro, Linea), checking materials, units, colours and care instructions against available information.",
      "fr": "Réviser trois fiches (Sfera, Nastro, Linea), vérifier matières, unités, couleurs et entretien selon les informations disponibles.",
      "es": "Revisar tres fichas (Sfera, Nastro, Linea), comprobando materiales, unidades, colores y cuidados con la información disponible."
    },
    "objective": {
      "it": "Rendere i contenuti coerenti e segnalare le informazioni tecniche da approvare, senza modificare autonomamente prezzi o caratteristiche.",
      "en": "Improve copy consistency and flag technical questions without setting prices or inventing specifications.",
      "fr": "Harmoniser les textes et signaler les caractéristiques à valider.",
      "es": "Unificar textos y señalar datos que deben aprobarse."
    },
    "inputs": {
      "it": "Tre schede di prova, un listino simulato in sola lettura e nessun manuale tecnico verificato.",
      "en": "Three reference listings, read-only mock prices and no verified technical manual.",
      "fr": "Trois fiches de référence et un tarif en lecture seule.",
      "es": "Tres fichas de referencia y tarifa en modo lectura."
    },
    "workflow": [
      {
        "it": "Rilevare incoerenze, dati mancanti e dubbi terminologici.",
        "en": "Flag factual gaps and terminology.",
        "fr": "Signaler lacunes et incohérences.",
        "es": "Detectar dudas e incoherencias."
      },
      {
        "it": "Uniformare struttura, lessico e unità di misura.",
        "en": "Apply consistent headings, terms and units.",
        "fr": "Uniformiser structure, lexique et unités.",
        "es": "Unificar estructura, términos y unidades."
      },
      {
        "it": "Creare registro delle verifiche da inviare al titolare.",
        "en": "Create an approval issue list.",
        "fr": "Créer une liste des points à confirmer.",
        "es": "Crear registro de dudas."
      },
      {
        "it": "Consegnare versione revisionata senza alterare prezzi.",
        "en": "Deliver revised copy without independent price changes.",
        "fr": "Livrer les textes sans modifier les prix.",
        "es": "Entregar textos sin alterar precios."
      }
    ],
    "artifacts": [
      {
        "title": {
          "it": "Scheda prodotto: prima e dopo",
          "en": "Product page before/after",
          "fr": "Fiche avant/après",
          "es": "Ficha antes/después"
        },
        "content": "CATALOGO | TESTI DI PARTENZA\nCAT-001 Sfera: «Lampada Sfera. Legno e forse ceramica. Dimensione 35x18. Pulire normalmente. Disponibile in tanti colori.»\nCAT-002 Nastro: «Custodia Nastro, tessuto 18x12 cm. Disponibile beige, cod. SAB. Prezzo 21 euro.»\nCAT-003 Linea: «Portadocumenti Linea. Feltro riciclato, 32x24 cm. Verde. Lavabile. Prezzo 18,50 euro.»\n\nREVISIONE v02 — DA SOTTOPORRE A VALIDAZIONE\nCAT-001 | Lampada Sfera\nMateriali, dimensioni e manutenzione: da confermare. La fonte non consente di attribuire materiale, unità e ordine delle misure; evitare di aggiungere informazioni non documentate. Varianti da verificare. Stato: bloccata.\nCAT-002 | Custodia Nastro\nCustodia in tessuto, 18 × 12 cm. Variante SAB: denominazione da allineare al listino (Sabbia). Prezzo: da allineare a €12,00 dopo conferma del responsabile. Stato: in revisione.\nCAT-003 | Portadocumenti Linea\nPortadocumenti in feltro riciclato, 32 × 24 cm, verde. €18,50 (coerente con listino). Istruzioni di cura: da confermare; «lavabile» rimosso, poiché non documentato. Stato: in revisione.\nNOTA: non sono state aggiunte garanzie di durata, benefici o caratteristiche non presenti nei documenti. Le schede non vengono pubblicate prima dell'approvazione.",
        "explanation": {
          "it": "Si migliora la leggibilità senza trasformare dati dubbi in caratteristiche certe.",
          "en": "No unsupported dimensions, materials or care advice are unsupported.",
          "fr": "Les caractéristiques incertaines restent signalées.",
          "es": "Los materiales y medidas dudosos siguen pendientes."
        }
      },
      {
        "title": {
          "it": "Registro anomalie e guida di stile",
          "en": "Issue log and style guide",
          "fr": "Registre et guide de style",
          "es": "Incidencias y guía de estilo"
        },
        "content": "REGISTRO DI QUALITÀ — CASO SIMULATO\nCAT-001 Sfera | materiali ambigui | priorità alta | referente: prodotto.\nCAT-001 Sfera | dimensioni senza unità | priorità alta | referente: prodotto.\nCAT-001 Sfera | cura e varianti non documentate | priorità alta | referente: prodotto.\nCAT-002 Nastro | prezzo 21,00 in bozza vs 12,00 nel listino | priorità alta | referente: commerciale.\nCAT-002 Nastro | colori «beige» e «sabbia» non collegati ai codici | priorità media | referente: commerciale.\nCAT-003 Linea | istruzioni di cura assenti | priorità media | referente: prodotto.\n\nGUIDA EDITORIALE DI CONSEGNA\n1. Titoli: nome prodotto e tipologia, senza superlativi non documentati.\n2. Misure: dichiarare sempre unità e ordine delle dimensioni.\n3. Materiali: utilizzare soltanto denominazioni approvate.\n4. Colori: mantenere il nome associato al codice commerciale.\n5. Cura: non aggiungere senza riscontro istruzioni del produttore.\n6. Listini: correggere impaginazione e riferimenti, non prezzi.\nNessuna scheda con criticità aperte viene contrassegnata «pronta per pubblicazione».",
        "explanation": {
          "it": "Il registro permette al cliente di autorizzare ogni dato prima della consegna definitiva.",
          "en": "Issues are assigned for owner verification before publication.",
          "fr": "Les points ouverts doivent être approuvés.",
          "es": "Las incidencias deben resolverse antes de publicar."
        }
      },
      {
        "title": {
          "it": "Estratto di controllo incrociato schede e listino",
          "en": "Cross-check extract: product sheets and price list",
          "fr": "Extrait de contrôle croisé : fiches et tarifs",
          "es": "Extracto de cotejo: fichas y lista de precios"
        },
        "content": "LISTINO SIMULATO L-11 v03 | FONTE IN SOLA LETTURA\nCAT-001 | Lampada Sfera | 45,00 EUR | varianti non indicate\nCAT-002 | Custodia Nastro | 12,00 EUR | SAB = Sabbia\nCAT-003 | Portadocumenti Linea | 18,50 EUR | VER = Verde\n\nCONTROLLO INCROCIATO\nCAT-001 | materiali e misure non verificabili; listino sufficiente per prezzo, non per caratteristiche tecniche. Stato: bloccata.\nCAT-002 | colore beige in bozza vs Sabbia nel listino; prezzo 21,00 vs 12,00 EUR. Differenza 9,00 EUR. Stato: richiedere approvazione al referente commerciale.\nCAT-003 | prezzo 18,50 e colore verde coerenti; dimensioni e materiale riportati dalla scheda sorgente, istruzione «lavabile» non supportata da indicazioni di cura. Stato: conferma dal referente prodotto.\nREGISTRO DECISIONI: A01 materiali CAT-001; A02 misure CAT-001; A03 cura CAT-001; A04 varianti CAT-001; A05 colore CAT-002; A06 prezzo CAT-002; A07 cura CAT-003.\nConsegna: tre testi originali, revisione v02, listino di riferimento, registro delle sette anomalie. Nessuna variazione prezzo applicata al listino, nessun dato non confermato trasformato in claim; tre schede in attesa di validazione.",
        "explanation": {
          "it": "La tabella mostra il controllo di codici, unità di misura e prezzi già approvati, distinguendo le anomalie dalle modifiche autorizzate.",
          "en": "Demonstrates matching item codes, dimensions and approved price-list information, while leaving business decisions to the client.",
          "fr": "Le contrôle rapproche références, dimensions et tarifs déjà validés ; les décisions commerciales restent au client.",
          "es": "Se cotejan códigos, medidas y precios ya aprobados, sin tomar decisiones comerciales por cuenta del cliente."
        }
      }
    ],
    "qualityChecks": [
      {
        "it": "Dati tecnici incerti restano evidenziati.",
        "en": "Unverified facts stay flagged.",
        "fr": "Informations incertaines signalées.",
        "es": "Datos no confirmados destacados."
      },
      {
        "it": "Prezzi e condizioni non modificati autonomamente.",
        "en": "No independent price changes.",
        "fr": "Aucune modification autonome des prix.",
        "es": "Sin cambios de precio no autorizados."
      },
      {
        "it": "Stessi tre ID nel testo, nel listino e nel registro; differenza prezzo Nastro di €9,00.",
        "en": "Same three IDs throughout; Nastro price discrepancy €9.00.",
        "fr": "Mêmes trois références ; écart de prix Nastro de 9,00 €.",
        "es": "Mismos tres códigos; diferencia de precio de Nastro de 9,00 €."
      }
    ],
    "limits": {
      "it": "Revisione editoriale, non certificazione dei prodotti, contabilità o determinazione dei prezzi.",
      "en": "Editing only, not compliance certification, accounting or pricing.",
      "fr": "Révision éditoriale, sans comptabilité ni conformité.",
      "es": "Revisión editorial, no contabilidad ni certificación."
    },
    "handoff": {
      "it": "Scheda prima/dopo, guida di stile, elenco anomalie e indicazioni per l'approvazione.",
      "en": "Before/after copy, style guide and approval log.",
      "fr": "Avant/après, guide et liste des vérifications.",
      "es": "Antes/después, guía y registro."
    }
  },
  {
    "id": "digital-tools-request-workflow",
    "category": "backoffice",
    "title": {
      "it": "Strumenti digitali: organizzazione di richieste e autorizzazioni",
      "en": "Digital workflow: tracking customer requests",
      "fr": "Outils numériques : suivi des demandes",
      "es": "Herramientas digitales: seguimiento de solicitudes"
    },
    "service": {
      "it": "Supporto digitale e organizzazione degli strumenti",
      "en": "Practical digital tools and organisation",
      "fr": "Outils numériques et organisation",
      "es": "Organización de herramientas digitales"
    },
    scenario: {
      "it": "Centralizzare richieste ricevute via email e modulo, predisporre un registro condiviso e separare bozze, approvazioni e invii.",
      "en": "Centralise email and form enquiries, prepare a shared tracker and distinguish drafts, approvals and sent messages.",
      "fr": "Centraliser les demandes par courriel et formulaire, préparer un registre partagé et distinguer brouillons, validations et envois.",
      "es": "Centralizar solicitudes por correo y formulario, preparar un registro compartido y distinguir borradores, aprobaciones y envíos."
    },
    "objective": {
      "it": "Definire un processo leggero e verificabile: ogni richiesta ha un ID, un responsabile, uno stato e un passo successivo.",
      "en": "Create a simple, auditable intake process without promising custom-built software.",
      "fr": "Créer un processus simple, sans logiciel sur mesure.",
      "es": "Crear un flujo sencillo, sin software a medida."
    },
    "inputs": {
      "it": "Tre richieste di riferimento, un modulo di esempio e regole ipotetiche di approvazione delle comunicazioni.",
      "en": "Three sample enquiries and a sample form, with illustrative approval rules.",
      "fr": "Trois demandes de référence et des règles de validation.",
      "es": "Tres solicitudes de referencia y reglas de aprobación."
    },
    "workflow": [
      {
        "it": "Definire i dati minimi e un identificativo per evitare duplicati.",
        "en": "Define minimum fields and unique case IDs.",
        "fr": "Définir les données minimales et identifiants.",
        "es": "Definir datos mínimos e identificadores."
      },
      {
        "it": "Stabilire stati chiari, evitando «chiuso» per una semplice bozza.",
        "en": "Use status labels that distinguish drafts from completed actions.",
        "fr": "Distinguer brouillon et action terminée.",
        "es": "Distinguir borrador y acción enviada."
      },
      {
        "it": "Prevedere approvazione umana per impegni e comunicazioni delicate.",
        "en": "Require approval for consequential communications.",
        "fr": "Prévoir validation pour décisions sensibles.",
        "es": "Pedir aprobación para comunicaciones sensibles."
      },
      {
        "it": "Consegnare un modello facile da usare su foglio condiviso.",
        "en": "Deliver a simple shared-sheet procedure.",
        "fr": "Fournir un modèle de suivi.",
        "es": "Entregar un modelo sencillo."
      }
    ],
    "artifacts": [
      {
        "title": {
          "it": "Registro operativo simulato",
          "en": "Illustrative request tracker",
          "fr": "Registre de démonstration",
          "es": "Registro de muestra"
        },
        "content": "REGISTRO RICHIESTE — STRUTTURA PROPOSTA\nID | Data | Cliente esistente | Tipo | Referente | Stato | Prossimo passo\nREQ-041 | 04/11 | C-010 | File aggiornato | Assistente | In verifica | Controllare versione autorizzata\nREQ-042 | 04/11 | C-014 | Cambio appuntamento | Titolare | In attesa | Verificare agenda prima della risposta\nREQ-043 | 04/11 | C-021 | Chiarimento ordine | Assistente | Bozza pronta | Richiedere approvazione del testo\nSTATI: ricevuta, in verifica, in attesa, bozza pronta, approvata, chiusa.\n«Chiusa» si applica soltanto dopo la conferma dell'azione effettivamente compiuta. Non conservare dati sensibili nel registro.",
        "explanation": {
          "it": "La tracciabilità evita di confondere bozze con risultati effettivi.",
          "en": "The tracker separates a drafted reply from a completed action.",
          "fr": "La traçabilité distingue brouillon et action effectuée.",
          "es": "El registro distingue borrador y acción completada."
        }
      },
      {
        "title": {
          "it": "Procedura SOP e controlli",
          "en": "SOP and checks",
          "fr": "Procédure et contrôle",
          "es": "Procedimiento y controles"
        },
        "content": "PROCEDURA OPERATIVA SOP-01 — CLIENTI GIÀ ACQUISITI\n1. Ricezione: assegnare ID e verificare eventuali duplicati.\n2. Classificazione: distinguere informazione, richiesta di modifica e necessità di intervento del titolare.\n3. Preparazione: recuperare soltanto i file autorizzati e predisporre una risposta.\n4. Approvazione: non confermare modifiche di ordini, tempi o condizioni senza istruzioni del referente.\n5. Chiusura: registrare l'avvenuto invio solo quando effettivamente effettuato.\nCHECKLIST DI COLLAUDO PROPOSTA: nessuna duplicazione di pratica; permessi minimi; dati non pertinenti non registrati; bozze non inviate automaticamente; permessi revocabili dal titolare.\nNOTA: è una procedura illustrativa, non un software sviluppato o collaudato su account reali.",
        "explanation": {
          "it": "Il processo è praticabile con strumenti esistenti, ma richiede test e approvazioni reali.",
          "en": "The workflow is software-agnostic and does not claim a live implementation.",
          "fr": "La méthode n’affirme aucune mise en service réelle.",
          "es": "El proceso no afirma una implementación real."
        }
      },
      {
        "title": {
          "it": "Modello di richiesta e consenso operativo",
          "en": "Operational access-request and approval template",
          "fr": "Modèle de demande d'accès et de validation",
          "es": "Plantilla de solicitud de acceso y aprobación"
        },
        "content": "DOCUMENTO DI LAVORO — RICHIESTA DI ACCESSO E CAMBIO PROCEDURA\nOggetto: autorizzazione per organizzazione cartelle condivise — progetto Delta.\nBuongiorno, per sistemare la struttura dei documenti del progetto Delta propongo tre interventi: (1) creare una cartella «Da verificare», (2) uniformare i nomi dei file secondo la convenzione concordata, (3) predisporre un indice delle versioni approvate.\nNon sposterò o cancellerò alcun documento senza la tua conferma. Chiedo di indicare il referente, le cartelle autorizzate, il livello di accesso minimo necessario e le eventuali scadenze.\nModulo decisione: cartelle incluse [___]; cartelle escluse [___]; permessi autorizzati [sola lettura/modifica limitata]; responsabile [___]; data [___].\nControlli prima dell'avvio: nessuna password condivisa in chiaro; accesso individuale quando disponibile; elenco file da non spostare; piano di ripristino e registro modifiche.\nConsegna prevista: struttura approvata, indice documenti, breve procedura di mantenimento e lista delle anomalie rimaste aperte.",
        "explanation": {
          "it": "Un modello riutilizzabile che rende espliciti permessi, approvazioni e possibilità di ripristino, senza promettere sviluppo software.",
          "en": "A reusable handover template covering least-privilege access, approval, change logging and rollback without implying software development.",
          "fr": "Un modèle réutilisable de gestion des droits, validations et suivi des modifications, sans prestation de développement logiciel.",
          "es": "Una plantilla reutilizable sobre permisos mínimos, autorizaciones, registro de cambios y recuperación, sin desarrollo de software."
        }
      },
      {
        "title": {
          "it": "Collaudo documentale con criteri di esito",
          "en": "Documentary acceptance test",
          "fr": "Plan de recette documentaire",
          "es": "Prueba documental de aceptación"
        },
        "language": "it",
        "content": "PIANO DI VERIFICA SOP-01 | ambiente di prova, nessun account reale\nTC-01 | Inserire REQ-041 già esistente | Atteso: collegamento al record esistente, non duplicazione | verifica su registro: ID univoco nella matrice; interfaccia non testata.\nTC-02 | REQ-042, appuntamento senza consenso | Atteso: stato in attesa, nessuna modifica agenda | verifica su registro: titolare responsabile, nessuna conferma.\nTC-03 | REQ-043, bozza senza approvazione | Atteso: nessun invio, prossimo passo approvazione | verifica su registro: bozza pronta; invio non simulato.\nTC-04 | Richiesta fuori perimetro autorizzato | Atteso: bloccare accesso e segnalare titolare | da collaudare sul sistema del cliente.\nTC-05 | Revoca accesso collaboratore | Atteso: accesso revocato senza cancellazione file | da collaudare dal titolare.\nTC-06 | File spostato per errore | Atteso: percorso precedente recuperabile dal registro | da collaudare in copia di prova.\nEsito documentale: tre controlli coerenti con il registro; tre verifiche tecniche da eseguire sul sistema reale. Non si dichiara un collaudo di applicazioni, account o permessi.",
        "explanation": {
          "it": "La procedura è verificata come documento e distingue i futuri test tecnici.",
          "en": "Document checks are distinguished from future system tests.",
          "fr": "Les contrôles documentaires sont distincts des futurs tests techniques.",
          "es": "Los controles documentales se distinguen de las futuras pruebas técnicas."
        }
      }
    ],
    "qualityChecks": [
      {
        "it": "Nessuna automazione presentata come già realizzata.",
        "en": "No claimed live automation.",
        "fr": "Aucune automatisation réelle prétendue.",
        "es": "Sin automatizaciones supuestamente instaladas."
      },
      {
        "it": "Accessi, stati e privacy sono verificabili dal titolare.",
        "en": "Owner controls access, status and privacy.",
        "fr": "Le responsable valide les accès.",
        "es": "El responsable valida permisos."
      }
    ],
    "limits": {
      "it": "Supporto digitale operativo: non software su misura, acquisizione clienti o amministrazione.",
      "en": "Practical setup, not custom development, lead generation or business administration.",
      "fr": "Organisation pratique, sans développement ni prospection.",
      "es": "Organización práctica, sin desarrollo ni captación."
    },
    "handoff": {
      "it": "Modello di registro, procedura e checklist per il test autorizzato.",
      "en": "Tracker template, SOP and approval checklist.",
      "fr": "Registre, procédure et checklist.",
      "es": "Registro, procedimiento y controles."
    }
  }
];

