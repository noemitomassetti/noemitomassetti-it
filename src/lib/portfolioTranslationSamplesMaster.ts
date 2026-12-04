import type { TranslationDeepCase } from "./portfolioDeepTypes";

/** Original full-document demonstrations of five academic Master's translation domains.
 * Legal language is described as coursework, not as professional legal accreditation.
 * No document represents a client commission or a real research/financial result.
 */
export const TRANSLATION_SAMPLES_MASTER: TranslationDeepCase[] = [
  {
    "id": "master-literary-en-it-station-story",
    "direction": "EN-IT",
    "domain": {
      "it": "Traduzione letteraria – narrativa breve",
      "en": "Literary translation – short fiction",
      "fr": "Traduction littéraire – nouvelle",
      "es": "Traducción literaria – relato breve"
    },
    "title": {
      "it": "Racconto completo «Il treno delle sei» – EN → IT",
      "en": "Complete short story “The Six O’Clock Train” – EN → IT",
      "fr": "Nouvelle complète « Le train de six heures » – EN → IT",
      "es": "Relato completo « El tren de las seis » – EN → IT"
    },
    "context": {
      "it": "Traduzione integrale di un racconto breve originale, dall'inglese all'italiano, con continuità del punto di vista, registro narrativo e dialoghi. Testo preparato esclusivamente come dimostrazione.",
      "en": "Complete English-to-Italian translation of an original short story, with attention to narrative voice, pacing and dialogue; this is a demonstration, not a published client commission.",
      "fr": "Traduction intégrale d'une nouvelle originale de l'anglais vers l'italien, avec travail sur le rythme, les dialogues et la voix narrative ; il s'agit d'une démonstration.",
      "es": "Traducción íntegra de un relato original del inglés al italiano, con atención a la voz narrativa y a los diálogos; es una muestra, no un encargo real."
    },
    "source": [
      "The station clock had stopped at five minutes to six, although the town continued to insist that everything was running on time. Nora arrived with a paper bag, a folded letter and the uncomfortable certainty that she was about to leave something important behind. The platform was empty except for a porter sweeping yesterday's tickets towards the edge.",
      "She had promised her grandmother that she would take the morning train and visit the house by the sea. The letter in her pocket held only one sentence: You do not have to come back, but you should see the place once while it is still yours to remember. Nora had read it so often that the paper had softened at the folds. She feared the journey less than the silence waiting at its end.",
      "When the train arrived, the doors opened with a tired sigh. Nora offered the porter the paper bag because she could not carry both it and her suitcase up the narrow steps. He looked inside and found three oranges, a loaf of bread and a small jar of jam. 'You might need those,' he said, handing it back. 'People always think they can buy their courage when they arrive.'",
      "Nora laughed, surprised to hear the sound. She climbed aboard, put the bag beside her and took the letter out one final time. As the train began to move, she understood that the journey was not a promise to stay. It was simply a decision to look through a door she had kept closed for years. Beyond the window, the first light found the roofs of the town."
    ],
    "target": [
      "L'orologio della stazione si era fermato alle sei meno cinque, anche se in paese continuavano tutti a sostenere che ogni cosa fosse puntuale. Nora arrivò con un sacchetto di carta, una lettera ripiegata e la scomoda certezza di stare per lasciarsi alle spalle qualcosa d'importante. Sul binario non c'era nessuno, a parte un ferroviere che spazzava verso il bordo i biglietti del giorno prima.",
      "Aveva promesso alla nonna che avrebbe preso il treno del mattino per raggiungere la casa sul mare. La lettera che teneva in tasca conteneva una sola frase: Non devi tornare, ma dovresti vedere quel posto almeno una volta, finché è ancora tuo nei ricordi. Nora l'aveva letta talmente tante volte che la carta si era ammorbidita lungo le pieghe. Temeva meno il viaggio del silenzio che l'avrebbe aspettata all'arrivo.",
      "Quando il treno entrò in stazione, le porte si aprirono con un sospiro stanco. Nora porse il sacchetto al ferroviere: non riusciva a portare anche quello insieme alla valigia, su per i gradini stretti. Lui ci guardò dentro e vide tre arance, una pagnotta e un vasetto di marmellata. «Potrebbero servirle», disse restituendoglielo. «La gente pensa sempre di poter comprare il coraggio una volta arrivata.»",
      "Nora rise, sorpresa dal suono della propria risata. Salì, posò il sacchetto accanto a sé e tirò fuori la lettera un'ultima volta. Quando il treno si mise in moto, capì che partire non significava promettere di restare. Era soltanto scegliere di aprire una porta che aveva tenuto chiusa per anni. Oltre il finestrino, la prima luce raggiunse i tetti del paese."
    ],
    "terminology": [
      {
        "source": "platform",
        "target": "binario",
        "explanation": {
          "it": "Il termine indica qui il luogo ferroviario concreto, non una piattaforma digitale.",
          "en": "In a railway setting, platform refers to the trackside boarding area.",
          "fr": "Dans ce contexte ferroviaire, le mot désigne le quai et non une plateforme numérique.",
          "es": "En el contexto ferroviario, designa el andén, no una plataforma digital."
        }
      },
      {
        "source": "a tired sigh",
        "target": "un sospiro stanco",
        "explanation": {
          "it": "L'immagine sonora mantiene la personificazione senza appesantire la frase.",
          "en": "The personification is preserved without turning it into an explanation.",
          "fr": "La personnification est conservée sans alourdir la phrase.",
          "es": "Se mantiene la personificación sin añadir explicaciones."
        }
      },
      {
        "source": "a decision to look through a door",
        "target": "scegliere di aprire una porta",
        "explanation": {
          "it": "Una lieve trasposizione conserva la metafora del cambiamento con naturalezza italiana.",
          "en": "A small transposition preserves the turning-point metaphor in natural Italian.",
          "fr": "Une transposition légère préserve l'image du changement.",
          "es": "Una transposición ligera preserva la imagen del cambio."
        }
      }
    ],
    "method": {
      "it": "Traduzione narrativa per unità di senso, mantenendo tempi verbali, ritmo delle frasi e coerenza del punto di vista di Nora.",
      "en": "Narrative translation by units of meaning, preserving tense, sentence rhythm and Nora's point of view.",
      "fr": "Traduction littéraire par unités de sens, dans le respect des temps verbaux, du rythme et du point de vue.",
      "es": "Traducción literaria por unidades de sentido, respetando tiempos verbales, ritmo y punto de vista."
    },
    "review": {
      "it": "Rilettura parallela delle quattro sequenze per verificare immagini, dialoghi, impliciti, coerenza onomastica e scorrevolezza.",
      "en": "Parallel review of four complete sequences for imagery, dialogue, implied meaning, proper names and readability.",
      "fr": "Relecture parallèle des quatre séquences pour vérifier les images, les dialogues et la fluidité.",
      "es": "Revisión paralela de las cuatro secuencias para comprobar imágenes, diálogos y fluidez."
    },
    "output": {
      "it": "Racconto autonomo completo: testo originale inglese e versione italiana integrale.",
      "en": "Complete standalone story: original English text and full Italian translation.",
      "fr": "Nouvelle autonome complète : original anglais et traduction intégrale en italien.",
      "es": "Relato autónomo completo: original en inglés y traducción íntegra al italiano."
    }
  },
  {
    "id": "master-legal-it-en-confidentiality-note",
    "direction": "IT-EN",
    "domain": {
      "it": "Traduzione giuridica – ambito di studio del Master",
      "en": "Legal translation – academic Master coursework",
      "fr": "Traduction juridique – domaine étudié en master",
      "es": "Traducción jurídica – ámbito cursado en el máster"
    },
    "title": {
      "it": "Accordo informativo di riservatezza – IT → EN",
      "en": "Demonstrative confidentiality agreement – IT → EN",
      "fr": "Accord de confidentialité de démonstration – IT → EN",
      "es": "Acuerdo de confidencialidad demostrativo – IT → EN"
    },
    "context": {
      "it": "Traduzione didattica integrale di un accordo originale per lo scambio di documenti progettuali. Il settore giuridico è stato affrontato nel Master: l'esempio non costituisce consulenza legale, traduzione asseverata o attestazione di competenza professionale giuridica.",
      "en": "Complete educational translation of an original document-sharing agreement. Legal language was studied during the Master's programme; the sample is not legal advice, sworn translation or a claim of legal accreditation.",
      "fr": "Traduction pédagogique d'un accord original relatif à des documents de projet. Le domaine juridique a été étudié pendant le master : aucun conseil juridique ni traduction assermentée n'est proposé.",
      "es": "Traducción didáctica de un acuerdo original para intercambiar documentos de proyecto. El ámbito jurídico se estudió durante el máster; no constituye asesoramiento legal ni traducción jurada."
    },
    "source": [
      "ACCORDO DI RISERVATEZZA – ESEMPIO DIDATTICO. Le parti intendono scambiarsi alcuni materiali preliminari relativi a un progetto editoriale. Il presente testo, redatto a esclusivo scopo dimostrativo, descrive le condizioni proposte per la consultazione dei materiali e non produce effetti giuridici nei confronti di soggetti reali.",
      "OGGETTO E DEFINIZIONI. Per Informazioni Riservate si intendono i documenti, le bozze, i dati tecnici e le comunicazioni che una parte identifica espressamente come riservati al momento della consegna. Non rientrano nella definizione le informazioni già pubbliche senza violazione di obblighi, quelle legittimamente possedute prima della comunicazione e quelle ottenute da terzi senza vincoli di riservatezza.",
      "USO E TUTELA. La parte ricevente utilizza le Informazioni Riservate soltanto per valutare l'eventuale collaborazione descritta dalle parti. Può comunicarle esclusivamente alle persone coinvolte nella valutazione che abbiano una concreta necessità di conoscerle e siano soggette a obblighi di riservatezza adeguati. Non è autorizzata a pubblicarle, riprodurle per finalità estranee o trasmetterle ad altri destinatari senza previo consenso scritto.",
      "RESTITUZIONE E CHIUSURA. Su richiesta scritta della parte divulgante, la parte ricevente restituisce o elimina le copie accessibili dei materiali, fatte salve le conservazioni obbligatorie previste dalla legge applicabile. Le parti concordano separatamente durata, legge applicabile, modalità di sottoscrizione ed eventuali disposizioni ulteriori, prima di utilizzare un accordo effettivo. Il presente documento è un modello linguistico e deve essere verificato da un professionista legale prima di qualunque uso operativo."
    ],
    "target": [
      "CONFIDENTIALITY AGREEMENT — EDUCATIONAL SAMPLE. The parties intend to exchange preliminary materials concerning an editorial project. This text has been prepared solely for demonstration purposes. It sets out proposed conditions for reviewing the materials and creates no legal obligations for any real person or organisation.",
      "PURPOSE AND DEFINITIONS. Confidential Information means documents, drafts, technical data and communications expressly identified as confidential by the disclosing party when provided. The term excludes information that is already publicly available without breach of an obligation, information lawfully held by the receiving party before disclosure, and information obtained from a third party without a duty of confidentiality.",
      "USE AND PROTECTION. The receiving party may use Confidential Information only to assess the potential collaboration described by the parties. Disclosure is limited to people involved in that assessment who have a genuine need to know and are subject to appropriate confidentiality obligations. The receiving party may not publish the information, reproduce it for unrelated purposes or share it with other recipients without prior written consent.",
      "RETURN AND COMPLETION. Upon the disclosing party's written request, the receiving party must return or delete accessible copies of the materials, subject to any mandatory retention requirements under applicable law. Before entering into an actual agreement, the parties must separately settle its duration, governing law, execution method and any additional provisions. This document is a language sample and must be reviewed by a qualified legal professional before any operational use."
    ],
    "terminology": [
      {
        "source": "Informazioni Riservate",
        "target": "Confidential Information",
        "explanation": {
          "it": "La denominazione definita è mantenuta con maiuscole coerenti in tutto l'accordo.",
          "en": "The defined term is capitalised consistently across the agreement.",
          "fr": "Le terme défini est reproduit de manière cohérente dans tout l'accord.",
          "es": "El término definido mantiene la misma capitalización en todo el acuerdo."
        }
      },
      {
        "source": "previo consenso scritto",
        "target": "prior written consent",
        "explanation": {
          "it": "Prior written consent distingue l'autorizzazione preventiva da un semplice avviso.",
          "en": "Prior written consent denotes authorisation before disclosure, not mere notification.",
          "fr": "Cette formulation précise que l'autorisation doit précéder la communication.",
          "es": "La expresión exige consentimiento anterior a la comunicación."
        }
      },
      {
        "source": "legge applicabile",
        "target": "governing law",
        "explanation": {
          "it": "Governing law è preferibile a applicable law nella clausola che designa il diritto regolatore.",
          "en": "Governing law is idiomatic in a clause designating the agreement's legal framework.",
          "fr": "Governing law convient pour désigner le droit régissant un accord.",
          "es": "Governing law es habitual para designar el derecho que rige un acuerdo."
        }
      }
    ],
    "method": {
      "it": "Analisi dei termini definiti, uniformazione della struttura delle clausole e rispetto delle cautele proprie di un testo destinato a revisione legale.",
      "en": "Defined-term analysis, consistent clause structure and careful drafting of a text intended for legal review.",
      "fr": "Analyse des termes définis, cohérence des clauses et précautions adaptées à une révision juridique.",
      "es": "Análisis de términos definidos, coherencia de las cláusulas y cautelas para revisión jurídica."
    },
    "review": {
      "it": "Controllo bilingue di esclusioni, negazioni, obblighi, limiti e sequenza delle condizioni senza aggiungere effetti giuridici non presenti.",
      "en": "Bilingual verification of exclusions, negatives, duties, boundaries and clause order without inventing legal effects.",
      "fr": "Vérification bilingue des exclusions, obligations, limites et ordre des clauses.",
      "es": "Revisión bilingüe de exclusiones, obligaciones, límites y secuencia de las cláusulas."
    },
    "output": {
      "it": "Accordo dimostrativo completo con quattro clausole, testo italiano e traduzione inglese; non certificato né utilizzabile come consulenza.",
      "en": "Complete four-clause demonstration agreement in Italian and English; not certified or legal advice.",
      "fr": "Accord de démonstration complet en italien et en anglais, sans valeur de conseil juridique.",
      "es": "Acuerdo de demostración completo en italiano e inglés, sin valor de asesoramiento jurídico."
    }
  },
  {
    "id": "master-economic-en-it-operations-brief",
    "direction": "EN-IT",
    "domain": {
      "it": "Traduzione economico-commerciale",
      "en": "Economic and commercial translation",
      "fr": "Traduction économique et commerciale",
      "es": "Traducción económica y comercial"
    },
    "title": {
      "it": "Relazione economica operativa completa – EN → IT",
      "en": "Complete operating performance briefing – EN → IT",
      "fr": "Note économique opérationnelle complète – EN → IT",
      "es": "Informe económico operativo completo – EN → IT"
    },
    "context": {
      "it": "Traduzione integrale di una breve relazione gestionale originale con indicatori esemplificativi, scostamenti e azioni operative. I dati sono creati per questa dimostrazione, non appartengono ad alcuna azienda.",
      "en": "Complete English-to-Italian rendering of an original operational performance briefing with illustrative indicators and action points. All figures are illustrative and do not describe an actual organisation.",
      "fr": "Traduction intégrale d'une note économique de gestion avec indicateurs et actions. Tous les chiffres sont des exemples et ne représentent aucune entreprise réelle.",
      "es": "Traducción completa de un informe económico operativo con indicadores y acciones. Todas las cifras son ejemplos y no corresponden a empresas reales."
    },
    "source": [
      "OPERATING PERFORMANCE BRIEF — ILLUSTRATIVE DATA. This note summarises the order-processing activity of an illustrative small wholesaler over a review period. It was prepared as a complete translation sample rather than a statement of actual financial performance. The focus is on operational accuracy: which figures have been confirmed, what changed and which follow-up actions require approval.",
      "ORDERS AND SERVICE LEVEL. The demonstration register records 120 incoming orders, of which 96 were processed within the agreed window. A further 18 required clarification of product codes, while 6 remained open because the supplier had not confirmed availability. The figures describe work status, not recognised revenue. No order is counted as fulfilled until dispatch confirmation is recorded in the approved system.",
      "COST AND VARIANCE OBSERVATIONS. Illustrative handling costs rose mainly because several requests arrived without complete delivery details. The operations team proposes a standard pre-check of item code, recipient address and requested delivery window. This may reduce rework, but the note does not claim that a measurable saving has already been achieved. Any price adjustment or commercial commitment requires separate authorisation.",
      "DECISIONS AND NEXT REVIEW. The owner should first validate the list of outstanding orders and identify the person responsible for supplier follow-up. The team will then prepare written updates for existing customers, making clear which dates are confirmed and which remain estimates. At the next review, the same definitions will be applied to compare processed, pending and cancelled orders. This draft is for internal discussion only; it must not be used as an audited statement."
    ],
    "target": [
      "RELAZIONE SULL'ANDAMENTO OPERATIVO — DATI ESEMPLIFICATIVI. La presente nota riepiloga l'attività di gestione degli ordini di un piccolo grossista immaginario durante il periodo esaminato. È stata predisposta come esempio integrale di traduzione, non come rendiconto di risultati economici reali. L'attenzione è rivolta all'accuratezza operativa: dati confermati, variazioni rilevate e attività successive che richiedono approvazione.",
      "ORDINI E LIVELLO DI SERVIZIO. Il registro dimostrativo riporta 120 ordini ricevuti, di cui 96 gestiti entro il termine concordato. Altri 18 hanno richiesto chiarimenti sui codici prodotto, mentre 6 risultano ancora aperti perché il fornitore non ha confermato la disponibilità. I numeri descrivono lo stato delle lavorazioni, non ricavi contabilizzati. Un ordine non viene considerato evaso finché la conferma di spedizione non è registrata nel sistema approvato.",
      "COSTI E OSSERVAZIONI SUGLI SCOSTAMENTI. Nell'esempio, i costi di gestione sono aumentati soprattutto perché diverse richieste non contenevano tutti i dati di consegna. Il team operativo propone un controllo preliminare standard di codice articolo, indirizzo del destinatario e finestra di consegna richiesta. Ciò potrebbe ridurre le rilavorazioni, ma la nota non sostiene che sia già stato conseguito un risparmio misurabile. Qualsiasi variazione di prezzo o impegno commerciale richiede un'autorizzazione separata.",
      "DECISIONI E PROSSIMA VERIFICA. Il responsabile dovrà innanzitutto convalidare l'elenco degli ordini in sospeso e individuare chi seguirà il confronto con il fornitore. Il team predisporrà quindi aggiornamenti scritti per i clienti già acquisiti, distinguendo le date confermate da quelle stimate. Nella verifica successiva saranno applicate le stesse definizioni per confrontare ordini gestiti, in attesa e annullati. Questa bozza è destinata soltanto alla discussione interna e non costituisce un rendiconto sottoposto a revisione."
    ],
    "terminology": [
      {
        "source": "recognised revenue",
        "target": "ricavi contabilizzati",
        "explanation": {
          "it": "La distinzione tra stato degli ordini e rilevazione dei ricavi è mantenuta senza deduzioni contabili.",
          "en": "The translation keeps order workflow separate from accounting recognition.",
          "fr": "La distinction entre suivi des commandes et comptabilisation du chiffre d'affaires est conservée.",
          "es": "Se distingue el estado de pedidos del reconocimiento contable de ingresos."
        }
      },
      {
        "source": "rework",
        "target": "rilavorazioni",
        "explanation": {
          "it": "Rilavorazioni indica il lavoro da ripetere per dati incompleti e non una lavorazione industriale.",
          "en": "Rework refers here to repeated administrative processing caused by incomplete data.",
          "fr": "Le terme désigne ici des tâches répétées à cause de données incomplètes.",
          "es": "Se refiere a repetir tareas administrativas por datos incompletos."
        }
      },
      {
        "source": "outstanding orders",
        "target": "ordini in sospeso",
        "explanation": {
          "it": "La resa chiarisce la posizione operativa senza confonderla con ordini scaduti o insoluti.",
          "en": "Outstanding orders means pending orders, not overdue debts.",
          "fr": "La traduction décrit les commandes en attente, sans les confondre avec des impayés.",
          "es": "La traducción indica pedidos pendientes, no facturas impagadas."
        }
      }
    ],
    "method": {
      "it": "Allineamento delle categorie operative e conservazione dei numeri, evitando di trasformare una nota gestionale in valutazione contabile.",
      "en": "Category and numerical consistency, with no reinterpretation of operational data as accounting conclusions.",
      "fr": "Harmonisation des catégories et vérification des chiffres, sans conclusions comptables ajoutées.",
      "es": "Coherencia de categorías y cifras, sin introducir conclusiones contables."
    },
    "review": {
      "it": "Riconciliazione di ordini ricevuti, gestiti e in sospeso; revisione di termini economici, condizioni e natura dimostrativa dei dati.",
      "en": "Cross-check of received, processed and pending orders, financial terminology and the explicitly illustrative nature of data.",
      "fr": "Rapprochement des commandes et vérification des termes économiques et des chiffres présentés à titre d’exemple.",
      "es": "Conciliación de pedidos y revisión de términos económicos y cifras presentadas como ejemplo."
    },
    "output": {
      "it": "Relazione economico-operativa autonoma completa, in testo originale inglese e traduzione italiana integrale.",
      "en": "Complete standalone operating brief with English original and full Italian translation.",
      "fr": "Note opérationnelle complète avec original anglais et traduction italienne intégrale.",
      "es": "Informe operativo completo con original inglés y traducción italiana íntegra."
    }
  },
  {
    "id": "master-technical-it-en-client-portal-guide",
    "direction": "IT-EN",
    "domain": {
      "it": "Traduzione tecnologica e manualistica software",
      "en": "Technical translation and software documentation",
      "fr": "Traduction technique et documentation logicielle",
      "es": "Traducción técnica y documentación de software"
    },
    "title": {
      "it": "Guida completa al portale clienti – IT → EN",
      "en": "Complete customer portal guide – IT → EN",
      "fr": "Guide complet du portail client – IT → EN",
      "es": "Guía completa del portal de clientes – IT → EN"
    },
    "context": {
      "it": "Traduzione integrale di una guida originale per un portale web dimostrativo, dalla prima attivazione alla gestione degli errori. Nessun sistema commerciale reale viene descritto.",
      "en": "Complete Italian-to-English translation of an original guide for a demonstration client portal, covering activation, access and troubleshooting without describing a real product.",
      "fr": "Traduction intégrale d'un guide de portail client conçu pour cet exemple, de l'activation à la résolution de problèmes ; aucun produit réel n'est décrit.",
      "es": "Traducción completa de una guía para un portal de demostración, desde la activación hasta la resolución de problemas, sin describir productos reales."
    },
    "source": [
      "GUIDA AL PRIMO ACCESSO — PORTALE CLIENTI DIMOSTRATIVO. Questa procedura descrive come attivare un account, consultare i documenti condivisi e chiedere assistenza. Il servizio indicato è un esempio creato per il portfolio. Prima di iniziare, verificare di disporre dell'indirizzo email comunicato al referente e di un collegamento personale di attivazione ancora valido.",
      "ATTIVAZIONE DELL'ACCOUNT. Aprire il collegamento ricevuto tramite email e controllare che il nome dell'organizzazione sia corretto. Creare una password personale seguendo le regole mostrate sullo schermo. Se viene richiesto un codice di verifica, inserirlo soltanto nell'interfaccia ufficiale. Al termine, il portale mostra una conferma: finché non compare questo messaggio, non considerare completata l'attivazione.",
      "DOCUMENTI E PERMESSI. Dalla sezione Documenti è possibile visualizzare i file condivisi con il proprio profilo. La presenza di un file non autorizza a modificarlo o inoltrarlo a soggetti esterni. Per richiedere una nuova autorizzazione, utilizzare il comando Chiedi accesso e indicare il nome del documento. Le modifiche ai permessi vengono applicate esclusivamente dopo la conferma del referente autorizzato.",
      "PROBLEMI FREQUENTI E SUPPORTO. Se il collegamento è scaduto, richiederne uno nuovo attraverso il recapito indicato nell'invito; evitare di inoltrare il vecchio collegamento ad altre persone. Se la pagina non si carica, controllare la connessione e riprovare con un browser aggiornato. In caso di difficoltà persistenti, contattare l'assistenza indicando l'errore visualizzato e l'ora approssimativa. Non inviare password, codici di verifica o dati di pagamento."
    ],
    "target": [
      "FIRST-TIME ACCESS GUIDE — DEMONSTRATION CUSTOMER PORTAL. This procedure explains how to activate an account, view shared documents and request assistance. The service described here is a demonstration scenario created for the portfolio. Before starting, make sure you have access to the email address provided to your contact person and a valid personal activation link.",
      "ACCOUNT ACTIVATION. Open the link in your invitation email and check that the organisation's name is correct. Create a personal password using the rules displayed on screen. If a verification code is required, enter it only in the official interface. When the process is complete, the portal displays a confirmation message. Do not treat activation as complete until that message appears.",
      "DOCUMENTS AND PERMISSIONS. The Documents section lets you view files shared with your profile. Being able to see a file does not authorise you to modify it or forward it to anyone outside the organisation. To request additional permissions, select Request access and specify the document's name. Permission changes take effect only after confirmation by the authorised contact person.",
      "COMMON ISSUES AND SUPPORT. If your activation link has expired, request a new one through the contact details provided in the invitation. Do not forward the old link to anyone else. If the page does not load, check your connection and try an up-to-date browser. If the problem persists, contact support and include the displayed error and approximate time. Never send passwords, verification codes or payment information."
    ],
    "terminology": [
      {
        "source": "primo accesso",
        "target": "first-time access",
        "explanation": {
          "it": "La resa descrive l'utilizzo iniziale senza evocare una sessione già autenticata.",
          "en": "First-time access refers to initial onboarding rather than an existing logged-in session.",
          "fr": "La formulation distingue l'activation initiale d'une session déjà ouverte.",
          "es": "La expresión distingue la activación inicial de una sesión iniciada."
        }
      },
      {
        "source": "Chiedi accesso",
        "target": "Request access",
        "explanation": {
          "it": "La stringa del comando è resa in inglese in modo diretto e coerente nell'intero documento.",
          "en": "The UI command is translated as a concise imperative-style label.",
          "fr": "La commande est rendue avec un libellé d'interface concis et cohérent.",
          "es": "La etiqueta de interfaz se traduce con una fórmula breve y coherente."
        }
      },
      {
        "source": "referente autorizzato",
        "target": "authorised contact person",
        "explanation": {
          "it": "La soluzione indica chiaramente chi può convalidare i permessi, senza promettere approvazioni automatiche.",
          "en": "It clarifies responsibility for approvals without implying automatic permission grants.",
          "fr": "Le terme identifie la personne responsable de l'approbation.",
          "es": "Identifica a la persona responsable de aprobar permisos."
        }
      }
    ],
    "method": {
      "it": "Traduzione orientata all'utente, terminologia coerente con interfacce web e sequenza di azioni verificabile.",
      "en": "User-oriented translation with consistent interface terminology and an actionable sequence.",
      "fr": "Traduction orientée utilisateur, terminologie d'interface cohérente et parcours clair.",
      "es": "Traducción orientada al usuario, terminología uniforme y secuencia de acciones clara."
    },
    "review": {
      "it": "Controllo di imperativi, etichette dei pulsanti, condizioni di errore, protezione delle credenziali e corrispondenza delle quattro sezioni.",
      "en": "Review of imperatives, button labels, error conditions, credential safety and four-section source-target alignment.",
      "fr": "Vérification des commandes, des messages d'erreur, des accès et de l'alignement des quatre sections.",
      "es": "Verificación de comandos, errores, seguridad de acceso y correspondencia de las cuatro secciones."
    },
    "output": {
      "it": "Manuale breve completo per account dimostrativo, con quattro sezioni e traduzione inglese integrale.",
      "en": "Complete four-section demonstration account guide with full English translation.",
      "fr": "Guide démonstratif complet en quatre sections et traduction anglaise intégrale.",
      "es": "Guía demostrativa completa de cuatro secciones con traducción íntegra al inglés."
    }
  },
  {
    "id": "master-scientific-en-it-water-observation",
    "direction": "EN-IT",
    "domain": {
      "it": "Traduzione scientifica – relazione ambientale",
      "en": "Scientific translation – environmental report",
      "fr": "Traduction scientifique – rapport environnemental",
      "es": "Traducción científica – informe ambiental"
    },
    "title": {
      "it": "Relazione scientifica ambientale completa – EN → IT",
      "en": "Complete environmental observation report – EN → IT",
      "fr": "Rapport d'observation environnementale complet – EN → IT",
      "es": "Informe completo de observación ambiental – EN → IT"
    },
    "context": {
      "it": "Traduzione integrale di una relazione scientifica breve, costruita con dati ipotetici chiaramente dichiarati per mostrare terminologia, metodo, risultati e limiti. Non è un protocollo validato né ricerca realmente svolta.",
      "en": "Full English-to-Italian translation of a model environmental report with explicitly hypothetical data, methods, results and limitations. No experiment was actually conducted.",
      "fr": "Traduction intégrale d'un rapport environnemental pédagogique avec données hypothétiques, méthode, résultats et limites ; aucune étude réelle n'a été effectuée.",
      "es": "Traducción completa de un informe ambiental didáctico con datos hipotéticos, método, resultados y límites; no se ha realizado ningún estudio real."
    },
    "source": [
      "TITLE AND PURPOSE. Illustrative observations of water temperature in an urban stream. This report is an original educational sample created to demonstrate scientific translation. All observations and measurements below are hypothetical. The objective is to show how a short scientific note distinguishes an observation method from its findings and avoids drawing conclusions that the data cannot support.",
      "METHOD. A hypothetical observer selected 3 accessible sampling locations along the same stream and scheduled measurements at the same time of day. At each location, 4 readings would be taken with a calibrated digital thermometer after the sensor had stabilised. The observer would record the date, recent rainfall, shading and any visible disturbance. These conditions matter because they can affect comparisons between sampling points.",
      "ILLUSTRATIVE RESULTS. The example dataset contains 12 readings. Average temperatures for the 3 locations are reported as 17.2 °C, 18.1 °C and 17.8 °C. These values were created solely for this translation exercise and are not measurements of any actual stream. A higher illustrative value at one point cannot, by itself, establish pollution, a persistent trend or a causal connection with nearby urban activity.",
      "LIMITATIONS AND CONCLUSION. A single time window does not describe seasonal variation, and limited observations cannot establish long-term ecological conditions. Repeated sampling, documented instrument checks and independent evaluation would be needed before any environmental interpretation. The note therefore reports only what the hypothetical table contains. Its scientific value here lies in transparent wording, consistent measurement units and a clear separation between results and interpretation."
    ],
    "target": [
      "TITOLO E OBIETTIVO. Osservazioni illustrative sulla temperatura dell'acqua in un corso d'acqua urbano. Questa relazione è un esempio didattico originale, creato per mostrare le scelte di traduzione scientifica. Tutte le osservazioni e misurazioni riportate sono ipotetiche. L'obiettivo è illustrare come una breve nota scientifica distingua il metodo osservativo dai risultati senza trarre conclusioni che i dati non possono sostenere.",
      "METODO. Un osservatore ipotetico individua 3 punti di campionamento accessibili lungo lo stesso corso d'acqua e programma le misurazioni alla medesima ora del giorno. In ciascun punto si effettuerebbero 4 letture con un termometro digitale calibrato, dopo la stabilizzazione del sensore. L'osservatore registrerebbe data, precipitazioni recenti, ombreggiamento ed eventuali disturbi visibili. Tali condizioni sono rilevanti perché possono influenzare il confronto tra i punti.",
      "RISULTATI ILLUSTRATIVI. Il set di dati di esempio comprende 12 letture. Le temperature medie dei 3 punti sono riportate come 17,2 °C, 18,1 °C e 17,8 °C. I valori sono riportati esclusivamente a scopo didattico e non corrispondono a misurazioni effettuate su un corso d'acqua reale. Un valore esemplificativo più elevato in un punto non è sufficiente, da solo, a dimostrare inquinamento, una tendenza persistente o un nesso causale con l'attività urbana circostante.",
      "LIMITI E CONCLUSIONE. Un'unica finestra temporale non descrive la variabilità stagionale e un numero limitato di osservazioni non consente di stabilire condizioni ecologiche di lungo periodo. Prima di qualsiasi interpretazione ambientale sarebbero necessari campionamenti ripetuti, controlli documentati degli strumenti e una valutazione indipendente. La nota si limita quindi a riportare quanto contiene la tabella ipotetica. Il suo valore scientifico, in questa sede, risiede nella trasparenza del linguaggio, nella coerenza delle unità di misura e nella distinzione tra risultati e interpretazione."
    ],
    "terminology": [
      {
        "source": "sampling locations",
        "target": "punti di campionamento",
        "explanation": {
          "it": "Punti di campionamento indica siti di rilevazione, non campioni fisici conservati.",
          "en": "Sampling locations are measurement sites, not stored sample containers.",
          "fr": "L'expression désigne les lieux de prélèvement, pas les échantillons conservés.",
          "es": "Indica puntos de muestreo, no recipientes de muestras."
        }
      },
      {
        "source": "after the sensor had stabilised",
        "target": "dopo la stabilizzazione del sensore",
        "explanation": {
          "it": "La resa mantiene la condizione metodologica senza introdurre tempi non specificati.",
          "en": "The procedural condition is preserved without adding a waiting period absent from the source.",
          "fr": "La condition de stabilité est conservée sans ajouter de délai arbitraire.",
          "es": "Se conserva la condición de estabilidad sin introducir plazos que el original no indica."
        }
      },
      {
        "source": "causal connection",
        "target": "nesso causale",
        "explanation": {
          "it": "La formulazione distingue correttamente una correlazione osservata da una causa dimostrata.",
          "en": "The text avoids treating an apparent difference as proof of causation.",
          "fr": "La formulation évite de confondre association et causalité démontrée.",
          "es": "La formulación evita confundir asociación con causalidad demostrada."
        }
      }
    ],
    "method": {
      "it": "Traduzione tecnico-scientifica con allineamento di metodo, risultati, unità di misura e formulazioni di incertezza.",
      "en": "Scientific translation keeping method, findings, measurement units and uncertainty language aligned.",
      "fr": "Traduction scientifique respectant méthodes, résultats, unités et niveaux d'incertitude.",
      "es": "Traducción científica que mantiene métodos, resultados, unidades y grados de incertidumbre."
    },
    "review": {
      "it": "Verifica numerica bilingue, distinzione tra dati ipotetici e reali, controllo di terminologia ambientale e limiti inferenziali.",
      "en": "Bilingual numerical check, explicit hypothetical-data labelling, environmental terms and limits on inference.",
      "fr": "Contrôle bilingue des chiffres, des données hypothétiques, de la terminologie et des limites d'interprétation.",
      "es": "Revisión bilingüe de cifras, datos hipotéticos, terminología y límites de inferencia."
    },
    "output": {
      "it": "Relazione didattica autonoma completa con originale inglese e traduzione italiana; nessun risultato di ricerca reale.",
      "en": "Complete educational report with English original and Italian translation, without claims of real research.",
      "fr": "Rapport pédagogique complet en anglais et italien, sans affirmation de recherche réelle.",
      "es": "Informe didáctico completo en inglés e italiano, sin afirmaciones de investigación real."
    }
  }
,
  {
  "id": "master-medical-en-it-medication-reconciliation-protocol",
  "direction": "EN-IT",
  "domain": {
    "it": "Traduzione medico-scientifica – procedura informativa",
    "en": "Medical and scientific translation – information protocol",
    "fr": "Traduction médico-scientifique – protocole d’information",
    "es": "Traducción médico-científica – protocolo informativo"
  },
  "title": {
    "it": "Riconciliazione terapeutica: protocollo informativo EN → IT",
    "en": "Medication reconciliation: full information protocol EN → IT",
    "fr": "Conciliation médicamenteuse : protocole complet EN → IT",
    "es": "Conciliación de la medicación: protocolo completo EN → IT"
  },
  "context": {
    "it": "Traduzione integrale di un testo originale medico-scientifico, con metodo, passaggi informativi e limiti. Elaborato dimostrativo di ambito linguistico: non costituisce istruzione clinica o consulenza sanitaria.",
    "en": "Complete English-to-Italian translation of an original medical information protocol, focusing on accuracy, terminology and limits. It demonstrates language work, not clinical advice or treatment instructions.",
    "fr": "Traduction intégrale d’un protocole d’information médico-scientifique original ; il s’agit d’un travail linguistique démonstratif, sans conseil médical ni consigne thérapeutique.",
    "es": "Traducción íntegra de un protocolo informativo médico-científico original; trabajo lingüístico de demostración, sin asesoramiento médico ni instrucciones terapéuticas."
  },
  "source": [
    "TITLE AND PURPOSE — INFORMATION REVIEW AT AN OUTPATIENT VISIT. Medication reconciliation is the structured process of comparing the medicines recorded in a patient's file with the medicines that the patient says they currently use. The purpose of this illustrative document is to describe how information is gathered, checked and handed over for clinical review. This text does not instruct a patient to start, stop or change treatment, and it does not describe the procedures of an actual healthcare provider.",
    "INFORMATION TO BE CONFIRMED. At the appointment, an authorised healthcare professional may ask the patient to bring an up-to-date list of prescribed medicines, over-the-counter products and relevant supplements. The professional records the names and other details supplied by the patient and checks them against available clinical records. If information is unclear, the discrepancy must be flagged for verification rather than silently corrected. Patients should not be asked to make a medical decision on the basis of an administrative list.",
    "REVIEW AND RESPONSIBILITIES. The example workflow separates information collection, discrepancy reporting and clinical validation. An administrative assistant may help arrange documents or confirm that a required form has been received, but cannot assess the safety of a medicine, interpret symptoms or approve a treatment plan. Only appropriately qualified healthcare personnel can evaluate the clinical significance of the information. An unresolved item remains marked as pending until the responsible professional has reviewed it.",
    "DATA HANDLING AND COMMUNICATION. The working document should contain only information necessary for the agreed purpose and should be shared solely through authorised channels. Access permissions, retention arrangements and any patient communication must follow the healthcare organisation's applicable procedures and privacy obligations. A draft list is not the final clinical record. If the patient reports a possible adverse reaction or an urgent concern, the administrative process must direct the issue to the appropriate healthcare professional without attempting to provide medical advice.",
    "LIMITATIONS AND FINAL OUTPUT. A completed comparison does not, by itself, demonstrate that a treatment is appropriate or that medication-related risks have been eliminated. The final output of this language example is a clearly structured report stating which information has been provided, which discrepancies need clarification and which decisions are reserved for clinical review. No patient data have been used. The original source and its Italian translation are presented in full so that terminology, conditions and qualifications can be checked side by side."
  ],
  "target": [
    "TITOLO E FINALITÀ — VERIFICA DELLE INFORMAZIONI DURANTE UNA VISITA AMBULATORIALE. La riconciliazione terapeutica è un processo strutturato che consiste nel confrontare i medicinali riportati nella documentazione del paziente con quelli che il paziente dichiara di assumere attualmente. Questo documento illustrativo descrive le modalità di raccolta, verifica e trasmissione delle informazioni al personale sanitario responsabile della valutazione clinica. Non contiene indicazioni per iniziare, sospendere o modificare una terapia e non rappresenta le procedure di una struttura sanitaria reale.",
    "INFORMAZIONI DA CONFERMARE. Durante la visita, un professionista sanitario autorizzato può chiedere al paziente di portare un elenco aggiornato dei medicinali prescritti, dei prodotti senza obbligo di prescrizione e degli integratori pertinenti. Il professionista registra le denominazioni e gli altri dati comunicati dal paziente e li confronta con la documentazione clinica disponibile. Le eventuali discrepanze o informazioni poco chiare devono essere segnalate per la verifica, senza correzioni arbitrarie. Un elenco amministrativo non deve indurre il paziente a prendere decisioni terapeutiche.",
    "VERIFICA E RESPONSABILITÀ. Il flusso di lavoro dell'esempio distingue la raccolta delle informazioni, la segnalazione delle discrepanze e la validazione clinica. Il personale di supporto amministrativo può contribuire all'organizzazione dei documenti o verificare la ricezione di un modulo, ma non può valutare la sicurezza di un medicinale, interpretare sintomi o approvare un piano terapeutico. Il significato clinico delle informazioni può essere valutato soltanto da professionisti sanitari adeguatamente qualificati. Le questioni irrisolte restano segnalate come in sospeso fino alla verifica del responsabile.",
    "TRATTAMENTO DEI DATI E COMUNICAZIONI. Il documento di lavoro deve contenere esclusivamente le informazioni necessarie alla finalità concordata ed essere condiviso soltanto attraverso canali autorizzati. Permessi di accesso, tempi di conservazione ed eventuali comunicazioni al paziente devono rispettare le procedure applicabili della struttura e gli obblighi in materia di riservatezza. Una bozza di elenco non coincide con la documentazione clinica definitiva. Se un paziente segnala una possibile reazione avversa o una situazione urgente, il personale di supporto deve indirizzare la segnalazione al professionista sanitario competente, senza formulare consigli medici.",
    "LIMITI ED ELABORATO FINALE. Il completamento del confronto non dimostra, di per sé, l'appropriatezza di una terapia né l'assenza di rischi correlati ai medicinali. Il risultato di questo esempio linguistico è una relazione strutturata che distingue le informazioni fornite, le discrepanze da chiarire e le decisioni riservate alla valutazione clinica. Non sono stati utilizzati dati di pazienti. Il testo di partenza e la traduzione italiana sono riportati integralmente, così da permettere il confronto diretto della terminologia, delle condizioni e delle cautele."
  ],
  "terminology": [
    {
      "source": "medication reconciliation",
      "target": "riconciliazione terapeutica",
      "explanation": {
        "it": "La formulazione indica il confronto strutturato delle terapie dichiarate e registrate, non una modifica autonoma della prescrizione.",
        "en": "This denotes a structured comparison of reported and recorded medication, not authority to change prescriptions.",
        "fr": "Il s'agit du rapprochement des traitements déclarés et consignés, sans décision autonome de prescription.",
        "es": "Se refiere a comparar la medicación declarada y registrada, sin cambiar prescripciones por cuenta propia."
      }
    },
    {
      "source": "over-the-counter products",
      "target": "prodotti senza obbligo di prescrizione",
      "explanation": {
        "it": "Esplicita in modo comprensibile la categoria, evitando l'anglicismo OTC in un testo destinato a lettori italiani.",
        "en": "The Italian wording spells out the category rather than leaving the unexplained English abbreviation OTC.",
        "fr": "La version italienne explicite la catégorie sans conserver une abréviation anglaise.",
        "es": "La versión italiana explica la categoría en lugar de dejar una sigla inglesa sin aclarar."
      }
    },
    {
      "source": "discrepancy",
      "target": "discrepanza",
      "explanation": {
        "it": "Mantiene il significato di differenza da verificare, senza qualificarla automaticamente come errore clinico.",
        "en": "A discrepancy is a difference requiring verification, not necessarily a clinical error.",
        "fr": "Une divergence à clarifier n'est pas nécessairement une erreur clinique.",
        "es": "Una discrepancia requiere verificación y no implica necesariamente un error clínico."
      }
    },
    {
      "source": "adverse reaction",
      "target": "reazione avversa",
      "explanation": {
        "it": "Il termine tecnico è reso senza aggiungere interpretazioni o suggerimenti di trattamento.",
        "en": "The established term is preserved without suggesting a diagnosis or treatment.",
        "fr": "Le terme spécialisé est conservé sans introduire de diagnostic ni de traitement.",
        "es": "Se mantiene el término técnico sin sugerir diagnósticos ni tratamientos."
      }
    }
  ],
  "method": {
    "it": "Traduzione medico-scientifica per paragrafi paralleli, con controllo delle definizioni, delle responsabilità professionali, delle negazioni e delle indicazioni di riservatezza.",
    "en": "Parallel medical-scientific translation with checks on definitions, professional responsibilities, negatives and confidentiality conditions.",
    "fr": "Traduction médico-scientifique parallèle avec contrôle des définitions, responsabilités, négations et clauses de confidentialité.",
    "es": "Traducción médico-científica paralela con revisión de definiciones, responsabilidades, negaciones y confidencialidad."
  },
  "review": {
    "it": "Controllo sistematico della corrispondenza tra originale e traduzione, senza aggiungere raccomandazioni cliniche. Verificati termini, limiti, responsabilità e completezza dei cinque paragrafi.",
    "en": "Source-target comparison without introducing clinical advice; terminology, limits, responsibilities and all five sections are reviewed.",
    "fr": "Comparaison des deux textes sans ajout de recommandations médicales ; contrôle de la terminologie, des limites et des cinq sections.",
    "es": "Comparación bilingüe sin añadir consejos clínicos; revisión de términos, límites, responsabilidades y las cinco secciones."
  },
  "output": {
    "it": "Protocollo informativo completo con cinque sezioni, testo originale inglese e traduzione italiana integrale, esclusivamente dimostrativo.",
    "en": "Complete five-section information protocol with full English source and Italian translation, for demonstration only.",
    "fr": "Protocole informatif complet en cinq sections, avec original anglais et traduction intégrale en italien.",
    "es": "Protocolo informativo completo de cinco secciones, con original inglés y traducción íntegra al italiano."
  }
}
];