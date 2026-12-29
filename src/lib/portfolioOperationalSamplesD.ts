import type { OperationalDeepCase } from "./portfolioOperationalTypes";

/** All four cases and every deliverable are original sample portfolio samples. */
export const OPERATIONAL_SAMPLES_D: OperationalDeepCase[] = [
  {
    "id": "course-information-source-audit",
    "category": "research",
    "title": {
      "it": "Ricerca documentale: una FAQ senza informazioni contraddittorie",
      "en": "Source audit: a course FAQ without conflicting details",
      "fr": "Vérification documentaire : une FAQ de formation cohérente",
      "es": "Verificación documental: preguntas frecuentes sin contradicciones"
    },
    "service": {
      "it": "Ricerca informativa e verifica documentale",
      "en": "Informational desk research and source checks",
      "fr": "Recherche d'informations et contrôle des sources",
      "es": "Investigación informativa y comprobación de fuentes"
    },
    scenario: {
      "it": "Verificare tre documenti con orari e istruzioni discordanti prima di predisporre una FAQ per 42 iscritti a una formazione online.",
      "en": "Audit three conflicting documents before preparing a FAQ for 42 online-course registrants.",
      "fr": "Vérifier trois documents présentant des horaires et consignes contradictoires avant de préparer une FAQ pour 42 inscrits.",
      "es": "Verificar tres documentos con horarios e instrucciones contradictorias antes de preparar preguntas frecuentes para 42 inscritos."
    },
    "objective": {
      "it": "Ricostruire la provenienza delle informazioni, distinguere dati confermati da dati in attesa e proporre una FAQ utilizzabile senza aggiungere senza riscontro orari, link o autorizzazioni.",
      "en": "Document the provenance of each statement, label outstanding decisions and prepare a draft FAQ without fabricating times or access links.",
      "fr": "Retracer l'origine des données et élaborer une FAQ provisoire sans inventer des horaires ou des liens.",
      "es": "Rastrear la procedencia de los datos y preparar una guía sin añadir sin confirmar horarios ni accesos."
    },
    "inputs": {
      "it": "Programma P-v02, programma P-v03, bozza email E-v01 e nota dell'organizzatrice N-04: tutti documenti di riferimento. P-v02 indica 17:30; P-v03 indica 18:00; la nota N-04 non dichiara ancora l'approvazione definitiva.",
      "en": "Reference schedule versions P-v02 and P-v03, email E-v01 and owner note N-04; 17:30 and 18:00 remain unresolved.",
      "fr": "Programmes de référence P-v02 et P-v03, courriel E-v01 et note N-04 ; l'horaire n'est pas encore validé.",
      "es": "Programas de referencia P-v02 y P-v03, correo E-v01 y nota N-04; el horario sigue pendiente."
    },
    "workflow": [
      {
        "it": "Inventariare i documenti, il loro autore e lo stato di approvazione.",
        "en": "Register each document and approval status.",
        "fr": "Répertorier les versions et validations.",
        "es": "Registrar las versiones y aprobaciones."
      },
      {
        "it": "Confrontare le informazioni punto per punto, segnalando i conflitti.",
        "en": "Compare conflicting details side by side.",
        "fr": "Comparer les contradictions.",
        "es": "Comparar las diferencias."
      },
      {
        "it": "Registrare fonti e versioni anziché dedurre che la più recente sia automaticamente approvata.",
        "en": "Do not mistake a newer file for an approved one.",
        "fr": "Ne pas confondre nouveauté et validation.",
        "es": "No confundir versión nueva con aprobación."
      },
      {
        "it": "Proporre FAQ con risposte autorizzate e segnaposto per dati non confermati.",
        "en": "Draft a FAQ that keeps unknown details visibly pending.",
        "fr": "Rédiger une FAQ indiquant les données en attente.",
        "es": "Redactar preguntas frecuentes con datos pendientes."
      },
      {
        "it": "Sottoporre la versione finale all'organizzatrice per un'approvazione esplicita.",
        "en": "Obtain explicit sign-off before distributing materials.",
        "fr": "Obtenir une validation avant l'envoi.",
        "es": "Solicitar aprobación antes del envío."
      }
    ],
    "artifacts": [
      {
        "title": {
          "it": "Registro delle fonti e delle versioni",
          "en": "Source/version register",
          "fr": "Registre des sources",
          "es": "Registro de fuentes"
        },
        "content": "REGISTRO DOCUMENTALE — REGISTRO DELLE FONTI\nF-01 | P-v02 | Programma | Orario indicato: 17:30 | Stato: versione precedente; NON confermare.\nF-02 | P-v03 | Programma | Orario indicato: 18:00 | Stato: bozza più recente; approvazione NON documentata.\nF-03 | E-v01 | Email partecipanti | Dice «link nella prossima comunicazione» | Stato: bozza, NON inviata.\nF-04 | N-04 | Nota organizzatrice | Chiede verifica dell'orario | Stato: istruzione attiva, non una conferma.\nDECISIONE APERTA D-01: l'orario definitivo deve essere confermato dall'organizzatrice. DECISIONE APERTA D-02: indicare soltanto il canale ufficiale per ottenere il link quando verrà effettivamente distribuito.\nRegola: registrare sempre data, origine, versione, decisione e persona che approva.",
        "explanation": {
          "it": "Un file più recente non equivale automaticamente a una fonte approvata.",
          "en": "A recent file is not necessarily an authorised source.",
          "fr": "Un document récent n'est pas nécessairement validé.",
          "es": "Un archivo reciente no implica aprobación."
        }
      },
      {
        "title": {
          "it": "FAQ informativa con punti da confermare",
          "en": "Draft attendee FAQ",
          "fr": "FAQ provisoire",
          "es": "Preguntas frecuentes provisionales"
        },
        "content": "FAQ PER PARTECIPANTI GIÀ ISCRITTI — BOZZA\nD. Quando si svolge l'incontro?\nR. L'orario è in corso di verifica. L'organizzatrice comunicherà la conferma attraverso il canale già utilizzato per le iscrizioni. Non considerare definitive le indicazioni delle vecchie versioni del programma.\nD. Come riceverò le istruzioni di accesso?\nR. Le istruzioni verranno inviate dall'organizzatrice dopo la verifica dei dati tecnici. Non pubblichiamo qui un link di esempio.\nD. È possibile utilizzare il materiale dopo l'incontro?\nR. La disponibilità di eventuali materiali deve essere confermata dall'organizzatrice; la presente bozza non promette registrazioni né attestati.\nSTATO: testo da approvare, non comunicazione inviata. Nessun nuovo partecipante viene cercato o contattato.",
        "explanation": {
          "it": "Le risposte sono utili anche quando manca una conferma, perché non trasformano una bozza in promessa.",
          "en": "An informative FAQ can be clear without presenting unknowns as promises.",
          "fr": "La FAQ reste utile même si certains points sont à confirmer.",
          "es": "Una FAQ puede ser clara sin convertir dudas en promesas."
        }
      },
      {
        "title": {
          "it": "Memo di consegna e controlli",
          "en": "Decision handover memo",
          "fr": "Note de transmission",
          "es": "Nota de entrega"
        },
        "content": "MEMO ALL'ORGANIZZATRICE — ESEMPIO\nOggetto: allineamento delle informazioni ai 42 iscritti\nHo confrontato le versioni del programma e la bozza della comunicazione. Due informazioni non risultano approvate: (1) orario d'inizio, indicato come 17:30 nel documento P-v02 e 18:00 nella bozza P-v03; (2) modalità e data di trasmissione del collegamento di accesso.\nTi propongo di confermare in modo esplicito i due punti e validare la FAQ allegata. In assenza di conferma, la bozza mantiene le informazioni come «da verificare»; non viene inviata ai partecipanti. Ho conservato riferimenti delle fonti e numeri di versione per rendere ricostruibile ogni successiva modifica. Non ho effettuato reclutamento, comunicazioni a freddo o attività commerciali.",
        "explanation": {
          "it": "Una consegna operativa separa ciò che è già verificato da ciò che richiede una decisione.",
          "en": "The handover clearly distinguishes checks completed from decisions pending.",
          "fr": "La note sépare les vérifications des décisions.",
          "es": "La entrega separa verificaciones y decisiones pendientes."
        }
      },
      {
        "title": {
          "it": "Fonti originali simulate e verifica puntuale",
          "en": "Simulated source documents and cross-check",
          "fr": "Sources simulées et vérification",
          "es": "Fuentes simuladas y comprobación"
        },
        "language": "it",
        "content": "FASCICOLO FONTI — TESTI COMPLETI DELL'ESERCIZIO, TUTTI DI ESEMPIO\nF-01 | P-v02 | 12/11/2026 | programma precedente, non validato\n«L'incontro online inizierà alle 17:30. Istruzioni di accesso da comunicare via email.»\nF-02 | P-v03 | 14/11/2026 | programma in bozza, non validato\n«L'incontro online inizierà alle 18:00. Istruzioni di accesso dopo verifica tecnica.»\nF-03 | E-v01 | 15/11/2026 | bozza email, non inviata\n«Il link sarà nella prossima comunicazione ai 42 iscritti. Eventuali materiali saranno comunicati dopo l'approvazione.»\nF-04 | N-04 | 16/11/2026 | istruzione dell'organizzatrice\n«Verificare l'orario prima di inviare la comunicazione agli iscritti. Non pubblicare link o materiali non approvati. Confermare i punti con me.»\n\nTRACCIABILITÀ FAQ\nQ1 orario: F-01 vs F-02, conflitto; F-04 richiede conferma → risposta: in verifica.\nQ2 accesso: F-01/F-02/F-03/F-04, canale email indicato ma link e momento non validati → nessun link nella bozza.\nQ3 materiali: F-03/F-04, disponibilità condizionata all'approvazione → non promettere.\nDecisioni: D-01 orario; D-02 modalità/data invio link; D-03 materiali (conferma eventuale, non promessa).\nStato finale: FAQ v01, revisione interna, invio bloccato; 42 destinatari già iscritti, nessuna anagrafica necessaria all'esempio. Dopo conferma aggiornare ciascuna risposta, registrare fonte e data di approvazione, rimuovere i testi superati e conservare v01.",
        "explanation": {
          "it": "I testi fonte permettono di verificare direttamente ogni informazione della FAQ e ogni conflitto.",
          "en": "Source excerpts let the reader independently trace every FAQ statement and conflict.",
          "fr": "Les textes sources permettent de retracer chaque réponse et contradiction.",
          "es": "Los textos fuente permiten verificar cada respuesta y contradicción."
        }
      }
    ],
    "qualityChecks": [
      {
        "it": "Nessun orario presentato come confermato in assenza di approvazione.",
        "en": "Unapproved times are never labelled confirmed.",
        "fr": "Aucun horaire non validé n'est présenté comme définitif.",
        "es": "No se confirma ningún horario no aprobado."
      },
      {
        "it": "Tutti i riferimenti a persone e documenti sono di riferimento; nessuna fonte reale viene citata falsamente.",
        "en": "All references are sample; no real sources are falsely cited.",
        "fr": "Les références sont de référence et clairement présentées comme telles.",
        "es": "Todas las referencias son de referencia."
      },
      {
        "it": "La guida riguarda partecipanti già iscritti e non il reclutamento di nuovi nominativi.",
        "en": "Only existing attendees are in scope, not participant recruitment.",
        "fr": "Uniquement les participants déjà inscrits.",
        "es": "Solo participantes ya inscritos."
      }
    ],
    "limits": {
      "it": "Ricerca e organizzazione delle informazioni fornite o accessibili; nessuna certificazione, verifica normativa, reclutamento partecipanti, prospecting o creazione di fatti non documentati.",
      "en": "Documentary work only; no certification, legal checks, participant recruitment or prospecting.",
      "fr": "Recherche informative sans certification, recrutement ni prospection.",
      "es": "Investigación documental sin certificación, captación ni reclutamiento."
    },
    "handoff": {
      "it": "Registro fonti, FAQ in bozza, memo con decisioni aperte e richiesta di autorizzazione.",
      "en": "Source register, draft FAQ and approval memo.",
      "fr": "Registre, FAQ et note de validation.",
      "es": "Registro, FAQ y nota de aprobación."
    }
  },
  {
    "id": "existing-client-notice-editing",
    "category": "writing",
    "title": {
      "it": "Revisione editoriale: una comunicazione ai clienti senza promesse improprie",
      "en": "Editorial rewrite: a customer update without unsupported promises",
      "fr": "Révision rédactionnelle : informer sans promesses injustifiées",
      "es": "Revisión editorial: informar sin promesas infundadas"
    },
    "service": {
      "it": "Scrittura e revisione di comunicazioni professionali",
      "en": "Professional writing and editorial revision",
      "fr": "Rédaction et révision de communications",
      "es": "Redacción y revisión de comunicaciones"
    },
    scenario: {
      "it": "Revisionare un avviso sull’assistenza destinato a clienti già acquisiti, chiarendo il testo e rimuovendo promesse non approvate su tempi di risposta o rimborsi.",
      "en": "Edit an existing-customer support notice, clarifying its message and removing unapproved response-time or refund promises.",
      "fr": "Réviser un avis d’assistance pour les clients existants, clarifier le texte et supprimer les promesses non validées de délais ou remboursements.",
      "es": "Revisar un aviso de asistencia para clientes actuales, aclarar el texto y eliminar promesas de plazos o reembolsos no aprobadas."
    },
    "objective": {
      "it": "Rendere il messaggio leggibile, preciso e cortese, distinguendo la presa in carico dalla risoluzione e segnalando gli elementi da approvare.",
      "en": "Replace vague claims with a usable, approval-ready customer notice.",
      "fr": "Remplacer les formules ambiguës par un texte prêt pour validation.",
      "es": "Sustituir afirmaciones vagas por un texto claro sujeto a aprobación."
    },
    "inputs": {
      "it": "Bozza editoriale interna e indicazioni generiche: comunicazione per clienti esistenti, canale email ordinario, nessun tempo di risposta approvato e nessuna politica rimborsi verificata.",
      "en": "Draft notice, existing-customer audience, support mailbox and no verified service-level commitment.",
      "fr": "Brouillon, clientèle existante, aucune garantie de délai confirmée.",
      "es": "Borrador, clientes actuales y sin plazos garantizados confirmados."
    },
    "workflow": [
      {
        "it": "Evidenziare affermazioni assolute, ambigue o non comprovate.",
        "en": "Flag unsupported and absolute claims.",
        "fr": "Repérer les affirmations non étayées.",
        "es": "Detectar promesas sin respaldo."
      },
      {
        "it": "Definire destinatario, canale e azione richiesta.",
        "en": "Identify audience, channel and next step.",
        "fr": "Définir le public et l'action attendue.",
        "es": "Definir destinatarios y siguiente paso."
      },
      {
        "it": "Riscrivere oggetto, apertura, istruzioni, aspettative e chiusura.",
        "en": "Rewrite subject, opening, instructions, expectations and close.",
        "fr": "Réécrire l'objet et le message.",
        "es": "Reescribir asunto y mensaje."
      },
      {
        "it": "Preparare domande per il responsabile sui punti non documentati.",
        "en": "Ask the owner to validate unresolved policy details.",
        "fr": "Soumettre les conditions à validation.",
        "es": "Solicitar validación del responsable."
      },
      {
        "it": "Rileggere tono, leggibilità e coerenza con il servizio.",
        "en": "Check tone, readability and accuracy.",
        "fr": "Contrôler ton et précision.",
        "es": "Revisar tono y precisión."
      }
    ],
    "artifacts": [
      {
        "title": {
          "it": "Testo originale da correggere",
          "en": "Original copy before editing",
          "fr": "Texte source avant révision",
          "es": "Texto antes de la revisión"
        },
        "content": "BOZZA ORIGINALE — TESTO DI PARTENZA\nOggetto: comunicazione importante a tutti i nostri utenti!!!\nCiao a tutti, abbiamo cambiato il sistema di gestione delle richieste e da ora vi garantiamo la risposta a qualunque problema entro 24 ore. Per tutto quello che non funziona provvediamo al rimborso immediato e automatico. Vi chiediamo di scrivere al nostro indirizzo email allegando tutti i documenti che avete, anche se non sono pertinenti, così riusciamo a sapere tutto subito.\nSe non ricevete risposta, riscrivete ogni giorno e usate anche gli altri canali. Per favore non telefonate perché è tutto online. Grazie per la comprensione.\nDIAGNOSI EDITORIALE: promessa di 24 ore priva di prova; rimborsi e automatismi non verificati; raccolta eccessiva di dati; tono brusco e indicazioni contraddittorie sui canali.",
        "explanation": {
          "it": "La bozza dimostra cosa correggere: linguaggio enfatico, promesse non verificate e richiesta indiscriminata di documenti.",
          "en": "The draft exposes unsupported guarantees and excessive data requests.",
          "fr": "La version initiale cumule des promesses et une demande excessive de données.",
          "es": "El borrador tiene garantías no verificadas y pide demasiados datos."
        }
      },
      {
        "title": {
          "it": "Comunicazione riscritta pronta per approvazione",
          "en": "Revised customer announcement",
          "fr": "Communication révisée",
          "es": "Aviso revisado"
        },
        "content": "VERSIONE RIVISTA — BOZZA DA APPROVARE\nOggetto: Come inviare una richiesta al servizio clienti\nGentile cliente,\nabbiamo aggiornato le modalità con cui organizziamo le richieste di assistenza, per gestirle in modo più chiaro e tracciabile. Se ha bisogno di informazioni su un ordine o su un servizio già acquistato, può rispondere a questa email indicando il riferimento della pratica e una breve descrizione della richiesta.\nLe chiediamo di inviare soltanto i documenti necessari alla verifica del caso. Se serviranno ulteriori dettagli, la contatteremo attraverso il canale concordato.\nLa ricezione del messaggio non equivale alla risoluzione immediata della richiesta: tempi e possibili soluzioni verranno comunicati dopo le verifiche previste.\nGrazie per la collaborazione.\nAssistenza clienti — servizio di supporto\nNOTA DI LAVORO: il testo non viene inviato finché il responsabile non approva la procedura.",
        "explanation": {
          "it": "Il testo revisionato definisce il passo successivo senza aggiungere senza riscontro tempi, rimborsi o condizioni commerciali.",
          "en": "The rewrite explains the next step without inventing response times or refund policies.",
          "fr": "La nouvelle version clarifie l'étape suivante sans promesse injustifiée.",
          "es": "La versión revisada explica el procedimiento sin añadir sin confirmar garantías."
        }
      },
      {
        "title": {
          "it": "Scheda decisioni editoriali e approvazioni",
          "en": "Editorial change log",
          "fr": "Journal des corrections",
          "es": "Registro de cambios"
        },
        "content": "REGISTRO MODIFICHE — DOCUMENTO DI LAVORO\n1. «Comunicazione importante!!!» → oggetto informativo, specifico e non allarmistico.\n2. «Risposta a qualunque problema entro 24 ore» → eliminata perché manca un livello di servizio approvato; evitare di confondere presa in carico e soluzione.\n3. «Rimborso immediato e automatico» → eliminato: non esiste un'indicazione verificata del responsabile.\n4. «Tutti i documenti» → «soltanto i documenti necessari», per evitare raccolte indiscriminate.\n5. «Riscrivete ogni giorno» → tolto: non è una procedura di assistenza verificata.\nDA APPROVARE: indirizzo di risposta effettivamente presidiato, canale ufficiale, eventuali tempi comunicabili, procedure di gestione dei casi particolari.\nSTATO: versione editoriale proposta, non comunicazione realmente spedita.",
        "explanation": {
          "it": "Ogni cambiamento importante è giustificato e tracciabile prima dell'approvazione.",
          "en": "Each key edit is documented with a reason.",
          "fr": "Chaque modification importante est justifiée.",
          "es": "Cada cambio importante queda documentado."
        }
      },
      {
        "title": {
          "it": "Scheda redazionale e criteri di accettazione",
          "en": "Editorial handoff and acceptance criteria",
          "fr": "Fiche éditoriale et critères de validation",
          "es": "Ficha editorial y criterios de aceptación"
        },
        "language": "it",
        "content": "COMUNICAZIONE ASSISTENZA | scheda consegna v02\nPubblico: clienti già acquisiti; obiettivo informativo; canale: email aziendale in uso, da confermare. Registro: formale, cortese, persona singolare di cortesia. Voce coerente: «Gentile cliente», «Le chiediamo», «la contatteremo».\nControllo puntuale rispetto al testo sorgente:\n- Oggetto: descrive l'azione richiesta, senza punti esclamativi o urgenze non confermate.\n- Primo paragrafo: introduce la procedura e spiega come inviare riferimento e descrizione.\n- Secondo: riduce documenti non pertinenti; chiarisce il canale di eventuali integrazioni.\n- Terzo: distingue ricezione, verifica e soluzione, senza tempi garantiti.\n- Chiusura: tono coerente, nessuna istruzione di duplicare richieste.\nRequisiti superati nella bozza: chiarezza dell'azione, uniformità del registro, assenza di promesse non supportate, assenza di richieste indiscriminate di dati.\nDa validare con il responsabile: indirizzo effettivo, data di adozione della procedura, tempi autorizzati, eventuale canale alternativo e condizioni di assistenza. Accettazione: testo approvato per iscritto e versione archiviata; prima, stato «bozza» e invio bloccato.",
        "explanation": {
          "it": "La revisione diventa una consegna tracciabile con criteri editoriali e approvazioni distinte.",
          "en": "The editorial handoff includes concrete acceptance criteria and approval steps.",
          "fr": "La livraison éditoriale est assortie de critères et de validations.",
          "es": "La entrega editorial incluye criterios de aceptación y validaciones."
        }
      }
    ],
    "qualityChecks": [
      {
        "it": "Nessuna promessa di risposta o rimborso non autorizzata.",
        "en": "No unsupported timing or refund guarantee.",
        "fr": "Aucune garantie non approuvée.",
        "es": "Ninguna garantía sin aprobación."
      },
      {
        "it": "Dati richiesti limitati agli elementi necessari.",
        "en": "Only necessary customer data are requested.",
        "fr": "Données limitées au nécessaire.",
        "es": "Solo datos necesarios."
      },
      {
        "it": "Distinzione tra bozza e comunicazione effettivamente inviata.",
        "en": "Draft status is clearly separated from sending.",
        "fr": "Le brouillon n'est pas présenté comme envoyé.",
        "es": "El borrador no se presenta como enviado."
      }
    ],
    "limits": {
      "it": "Revisione di contenuti e comunicazioni verso clienti già acquisiti: non definizione di rimborsi, amministrazione, fatturazione o campagne di acquisizione.",
      "en": "Writing and editing only; no refund decisions, invoicing or customer acquisition.",
      "fr": "Rédaction uniquement, sans facturation ni prospection.",
      "es": "Redacción sin facturación ni captación."
    },
    "handoff": {
      "it": "Versione originale annotata, testo riscritto e scheda di approvazione.",
      "en": "Annotated original, edited version and approval notes.",
      "fr": "Original commenté, révision et suivi.",
      "es": "Original anotado, revisión y controles."
    }
  },
  {
    "id": "website-help-page-microcopy",
    "category": "web",
    "title": {
      "it": "Contenuti web: pagina Assistenza con FAQ, moduli e messaggi chiari",
      "en": "Website content: a clear customer-support page and microcopy",
      "fr": "Contenu web : page d'assistance et microtextes clairs",
      "es": "Contenido web: página de ayuda y microtextos claros"
    },
    "service": {
      "it": "Contenuti editoriali per siti e landing page",
      "en": "Editorial website and landing-page copy",
      "fr": "Rédaction de contenus web",
      "es": "Redacción de contenidos web"
    },
    scenario: {
      "it": "Riscrivere i testi di una pagina Assistenza, chiarendo i campi del modulo, i passaggi successivi e le informazioni da non inviare. Il lavoro riguarda i contenuti, non lo sviluppo.",
      "en": "Rewrite support-page copy, clarifying form fields, next steps and information not to send. Editorial scope, not development.",
      "fr": "Réécrire les textes d’une page d’aide, clarifier les champs, les étapes et les données à ne pas envoyer. Travail éditorial, non technique.",
      "es": "Reescribir una página de ayuda, aclarar campos, pasos e información que no debe enviarse. Trabajo editorial, no de desarrollo."
    },
    "objective": {
      "it": "Preparare testi da inserire nel CMS: titoli, istruzioni, etichette dei campi, messaggi di conferma e FAQ, senza promettere funzionalità non verificate.",
      "en": "Provide clear CMS-ready headings, labels, confirmation messages and FAQs, with no unsupported website functionality.",
      "fr": "Rédiger des titres, champs et FAQ clairs pour intégration par le client.",
      "es": "Preparar títulos, etiquetas y FAQ para que el cliente los incorpore al sitio."
    },
    "inputs": {
      "it": "Pagina iniziale di esempio e brief: destinatari solo clienti esistenti, canale di contatto da verificare, richiesta numero ordine facoltativa se pertinente, nessuna registrazione obbligatoria dichiarata.",
      "en": "Sample existing page, help-page brief and an unverified contact process.",
      "fr": "Page de référence et procédure de contact à confirmer.",
      "es": "Página de referencia y proceso de contacto por verificar."
    },
    "workflow": [
      {
        "it": "Mappare le domande principali del cliente già acquisito.",
        "en": "Map real informational questions within the sample brief.",
        "fr": "Lister les questions essentielles.",
        "es": "Identificar preguntas frecuentes."
      },
      {
        "it": "Separare informazioni editoriali da funzionalità tecniche non verificate.",
        "en": "Distinguish written content from unverified technical features.",
        "fr": "Séparer texte et fonctionnalités non confirmées.",
        "es": "Separar textos y funciones no verificadas."
      },
      {
        "it": "Creare gerarchia H1/H2, testi dei campi, indicazioni ed esempi.",
        "en": "Write headings, labels and helpful field descriptions.",
        "fr": "Rédiger titres et libellés.",
        "es": "Redactar títulos y etiquetas."
      },
      {
        "it": "Evitare raccolte superflue e promesse di tempi non autorizzati.",
        "en": "Avoid needless data requests and unverifiable service claims.",
        "fr": "Éviter collecte excessive et promesses.",
        "es": "Evitar datos excesivos y promesas."
      },
      {
        "it": "Confermare con il titolare procedure, link e invio reale prima della messa online.",
        "en": "Obtain owner confirmation on real forms, links and workflow.",
        "fr": "Faire valider les procédures.",
        "es": "Validar enlaces y proceso."
      }
    ],
    "artifacts": [
      {
        "title": {
          "it": "Pagina iniziale: problemi di chiarezza",
          "en": "Original problematic page",
          "fr": "Page initiale",
          "es": "Página original"
        },
        "content": "ESTRATTO ORIGINALE — TESTO DI PARTENZA\nH1: AIUTO E ALTRO\nTesto iniziale: Per qualsiasi cosa scrivici e risolveremo tutto subito. Le risposte arrivano subito in automatico, quindi niente problemi!\nCampo: Nome / Cognome / Indirizzo completo / Telefono / Data di nascita / Codice fiscale / Numero ordine / Messaggio.\nPulsante: VAI\nMessaggio di invio: Perfetto, il problema è risolto!\nFAQ: Come si fa? — Scrivici. Quanto ci mettete? — Pochissimo. Devo inviare documenti? — Tutti.\nPROBLEMI: promessa non verificata di risposta e soluzione; etichette vaghe; dati superflui per molte richieste; messaggio di conferma che confonde l'invio con la chiusura del caso; FAQ priva di risposte utili.",
        "explanation": {
          "it": "Il testo confonde l'invio di una richiesta con la sua soluzione e richiede troppe informazioni.",
          "en": "The original confuses submission with resolution and overcollects personal data.",
          "fr": "Le texte confond envoi et résolution.",
          "es": "El texto confunde envío y resolución."
        }
      },
      {
        "title": {
          "it": "Testi CMS-ready: pagina Assistenza e microcopy",
          "en": "CMS-ready support-page copy",
          "fr": "Textes prêts pour CMS",
          "es": "Textos listos para CMS"
        },
        "content": "PROPOSTA EDITORIALE — TESTI, NON CODICE\nH1: Assistenza per gli ordini e i servizi acquistati\nIntroduzione: Hai bisogno di un chiarimento su un ordine già effettuato? Descrivi la richiesta e indica il riferimento dell'ordine, se disponibile. Ti risponderemo attraverso il canale confermato dall'azienda.\nH2: Prima di scriverci\n• Verifica se hai ricevuto una comunicazione aggiornata relativa alla tua pratica.\n• Tieni a portata di mano il numero d'ordine, se pertinente.\nH2: Invia una richiesta\nCampo «Indirizzo email» — Inserisci l'email su cui desideri ricevere un riscontro.\nCampo «Riferimento ordine (se disponibile)» — Indica il codice riportato nella conferma.\nCampo «Descrivi la richiesta» — Spiega brevemente di quali informazioni hai bisogno.\nPulsante: Invia richiesta\nMESSAGGIO DA MOSTRARE SOLO DOPO CONFERMA REALE DELL'INVIO: «Richiesta ricevuta. La presa in carico non equivale alla risoluzione; riceverai ulteriori informazioni attraverso il canale indicato.»\nNOTA: verificare effettiva raccolta e gestione dei dati con chi cura il sito; non si sviluppano moduli o servizi tecnici in questo incarico.",
        "explanation": {
          "it": "La proposta offre testi pronti all'inserimento, subordinati alla verifica delle funzioni del sito.",
          "en": "Copy is ready for client-side implementation but does not claim technical development.",
          "fr": "Textes à intégrer après vérification des fonctions.",
          "es": "Textos para incorporar tras verificar funciones."
        }
      },
      {
        "title": {
          "it": "FAQ, casi limite e note d'integrazione",
          "en": "FAQ and integration notes",
          "fr": "FAQ et notes",
          "es": "FAQ y notas de integración"
        },
        "content": "FAQ EDITORIALE PROPOSTA\nD. Dove trovo il numero d'ordine?\nR. Se hai ricevuto una conferma d'acquisto, verifica il riferimento riportato nel messaggio. Se non lo trovi, descrivi comunque la richiesta.\nD. Posso modificare l'ordine con questo modulo?\nR. Il modulo consente di inviare una richiesta di verifica: non modifica automaticamente ordini già effettuati. Eventuali modifiche dipendono dalle procedure approvate dall'azienda.\nD. La conferma di invio significa che il problema è risolto?\nR. No. Significa che il sistema ha accettato la richiesta, se l'invio è effettivamente andato a buon fine. La soluzione dipende dalle verifiche successive.\nNOTE PER IL RESPONSABILE WEB: confermare che il modulo invii davvero, che il messaggio di successo sia mostrato soltanto dopo esito positivo, che la gestione privacy sia corretta, che eventuali link funzionino e che non si presentino funzionalità inesistenti. L'incarico editoriale non sostituisce sviluppo, test tecnici o consulenza privacy.",
        "explanation": {
          "it": "Le FAQ gestiscono aspettative realistiche e distinguono il lavoro editoriale dall'implementazione tecnica.",
          "en": "FAQs set truthful expectations; implementation remains outside the editing service.",
          "fr": "Les FAQ séparent le contenu de l'intégration.",
          "es": "Las FAQ separan redacción e implementación."
        }
      },
      {
        "title": {
          "it": "Microcopy di errore, conferma e stati del modulo",
          "en": "Form error, confirmation and state copy",
          "fr": "Microtextes d’erreur et états du formulaire",
          "es": "Microtextos de error y estados del formulario"
        },
        "language": "it",
        "content": "SPECIFICA REDAZIONALE PER IL CMS — interfaccia simulata\nTitolo pagina/SEO: Assistenza ordini e servizi acquistati | [Marchio]\nMeta description: Hai una domanda su un ordine già effettuato? Consulta le FAQ e scopri quali informazioni indicare nella richiesta di assistenza.\nEtichette persistenti: Indirizzo email (obbligatorio); Riferimento ordine (facoltativo); Descrivi la richiesta (obbligatorio).\nIstruzione prima dell'invio: Non inserire password, dati di pagamento o informazioni di altre persone. Indica soltanto i dati necessari alla verifica.\nERRORI ASSOCIATI AI CAMPI\nEmail vuota: Inserisci l'indirizzo email a cui possiamo rispondere.\nEmail non valida: Verifica il formato, ad esempio nome@esempio.invalid.\nDescrizione vuota: Descrivi brevemente la tua richiesta.\nRiferimento non disponibile: lascia il campo vuoto e descrivi la richiesta.\nSTATI\nInvio in corso (solo durante la richiesta effettiva): Invio in corso…\nInvio riuscito (solo dopo conferma effettiva): Richiesta ricevuta. Riceverai un aggiornamento dopo le verifiche.\nInvio non riuscito: Non siamo riusciti a inviare la richiesta. Riprova. Se il problema persiste, utilizza il canale di assistenza indicato dall'azienda.\nNessuna conferma di successo: non mostrare «risolto» né azzerare il testo digitato prima dell'esito.\nNOTE PER INTEGRAZIONE: etichette sempre visibili, errori comprensibili e associati al campo, stato annunciato alle tecnologie assistive; controllo del percorso con tastiera, verifica dei contenuti privacy e del canale di fallback. Le funzioni e i test tecnici spettano al gestore del sito; questa è una specifica di testi, non un modulo funzionante.",
        "explanation": {
          "it": "Ogni messaggio è associato a una condizione d'interfaccia; errori e conferme non vengono confusi.",
          "en": "Each message is tied to a real interface condition; error and success states remain distinct.",
          "fr": "Chaque message correspond à un état ; erreurs et confirmations sont distinctes.",
          "es": "Cada mensaje se vincula a un estado; errores y confirmaciones se distinguen."
        }
      }
    ],
    "qualityChecks": [
      {
        "it": "Nessuna funzionalità tecnica presentata come esistente senza verifica.",
        "en": "No unverified feature is claimed as implemented.",
        "fr": "Aucune fonction non vérifiée n'est promise.",
        "es": "No se promete ninguna función no comprobada."
      },
      {
        "it": "Microcopy coerente: «ricevuta» non significa «risolta».",
        "en": "Receipt is not misrepresented as resolution.",
        "fr": "Réception ne signifie pas résolution.",
        "es": "Recibida no significa resuelta."
      },
      {
        "it": "Campi e richieste ridotti al necessario per il contesto.",
        "en": "Only context-relevant fields are proposed.",
        "fr": "Seules les données nécessaires sont proposées.",
        "es": "Solo datos necesarios."
      }
    ],
    "limits": {
      "it": "Solo testi, microcopy, strutturazione FAQ e revisione editoriale: non sviluppo, hosting, SEO tecnico, configurazione del modulo o consulenza giuridica.",
      "en": "Copy only: not coding, hosting, form setup or legal compliance advice.",
      "fr": "Rédaction uniquement, pas de développement ni d'hébergement.",
      "es": "Solo redacción, sin desarrollo ni alojamiento."
    },
    "handoff": {
      "it": "File di testi per CMS, FAQ, etichette e note di verifica da passare a chi gestisce il sito.",
      "en": "CMS-ready copy, FAQs, form labels and implementation notes.",
      "fr": "Textes et remarques pour le responsable technique.",
      "es": "Textos y notas para quien gestiona la web."
    }
  },
  {
    "id": "existing-customer-multilingual-email-pack",
    "category": "backoffice",
    "title": {
      "it": "Comunicazioni EN, FR, ES: tre email operative per clienti già acquisiti",
      "en": "Customer communication in English, French and Spanish",
      "fr": "Communications clients en anglais, français et espagnol",
      "es": "Comunicaciones a clientes en inglés, francés y español"
    },
    "service": {
      "it": "Comunicazioni professionali multilingue per clienti esistenti",
      "en": "Multilingual written customer communications",
      "fr": "Communications écrites avec des clients existants",
      "es": "Comunicación escrita con clientes actuales"
    },
    scenario: {
      "it": "Preparare tre email professionali per rapporti commerciali esistenti: chiarimento di un codice ordine in inglese, approvazione di un documento in francese e modifica di un appuntamento in spagnolo.",
      "en": "Prepare three messages for existing customer relationships: order-code clarification in English, document approval in French and tentative rescheduling in Spanish.",
      "fr": "Préparer trois courriels pour des relations existantes : référence de commande en anglais, validation en français et modification de rendez-vous en espagnol.",
      "es": "Preparar tres correos para relaciones existentes: aclaración de código en inglés, aprobación documental en francés y cambio de cita en español."
    },
    "objective": {
      "it": "Mostrare comunicazioni complete, naturali e prudenti nelle tre lingue, distinguendo chiarimenti, approvazioni e appuntamenti non confermati.",
      "en": "Demonstrate usable, natural professional emails with clear approval boundaries.",
      "fr": "Démontrer des courriels précis avec validations explicites.",
      "es": "Mostrar correos profesionales claros y prudentes."
    },
    "inputs": {
      "it": "Tre pratiche e tre destinatari di fantasia: ORD-041 con codice ambiguo, DOC-018 in attesa di approvazione, agenda CAL-09 senza conferma.",
      "en": "Three wholly sample existing-customer scenarios and no verified live order, file or calendar data.",
      "fr": "Trois situations de référence, sans données réelles.",
      "es": "Tres situaciones de referencia y ningún dato real."
    },
    "workflow": [
      {
        "it": "Individuare scopo, relazione esistente e registro appropriato.",
        "en": "Identify purpose, existing relationship and appropriate register.",
        "fr": "Définir le registre et le contexte.",
        "es": "Determinar el registro y el contexto."
      },
      {
        "it": "Preparare messaggi senza introdurre fatti o autorizzazioni non verificati.",
        "en": "Draft without introducing unapproved facts.",
        "fr": "Rédiger sans inventer d'autorisations.",
        "es": "Redactar sin añadir sin confirmar autorizaciones."
      },
      {
        "it": "Evidenziare esattamente l'informazione richiesta al cliente.",
        "en": "Make the requested response explicit.",
        "fr": "Préciser la réponse attendue.",
        "es": "Precisar la respuesta solicitada."
      },
      {
        "it": "Verificare chiarezza, formule di cortesia e coerenza terminologica.",
        "en": "Check professional register and language accuracy.",
        "fr": "Contrôler le style et la terminologie.",
        "es": "Comprobar el tono y la terminología."
      },
      {
        "it": "Sottoporre i testi all'approvazione prima di ogni eventuale invio.",
        "en": "Seek sign-off before external communication.",
        "fr": "Valider avant envoi.",
        "es": "Pedir aprobación antes del envío."
      }
    ],
    "artifacts": [
      {
        "language": "en",
        "title": {
          "it": "Email inglese: verifica riferimento d'ordine",
          "en": "English: order reference check",
          "fr": "Anglais : vérification d'une référence",
          "es": "Inglés: aclaración de pedido"
        },
        "content": "Subject: Clarification required — order reference ORD-041\nDear Customer,\nThank you for your message regarding order ORD-041. We have reviewed the information provided and noticed that the item reference in the attachment does not match the code shown in the original order summary.\nBefore we update the internal record, could you please confirm which item reference you intended to use? There is no need to resend the full order or any unrelated personal information; the correct product code is sufficient for this check.\nWe have not changed the order or its delivery arrangements at this stage. Once we receive your clarification, we will review the next steps in accordance with the agreed procedure.\nKind regards,\nCustomer Support — sample company\nINTERNAL STATUS: draft only; no customer contact or database update has occurred.",
        "explanation": {
          "it": "La richiesta evita modifiche non autorizzate e non pretende documenti superflui.",
          "en": "The email asks for one precise detail without changing the order.",
          "fr": "Le courriel demande une précision sans modifier la commande.",
          "es": "Solicita un único dato y no cambia el pedido."
        }
      },
      {
        "language": "fr",
        "title": {
          "it": "Email francese: approvazione documento",
          "en": "French: document approval request",
          "fr": "Français : demande de validation",
          "es": "Francés: aprobación documental"
        },
        "content": "Objet : Document DOC-018 — demande de validation de la version révisée\nBonjour,\nNous vous transmettons, pour examen, la version révisée du document DOC-018. Les modifications proposées concernent uniquement la présentation des informations et les références que vous nous aviez signalées. Aucun changement supplémentaire ne sera considéré comme accepté sans votre confirmation.\nPourriez-vous vérifier cette version et nous indiquer, en réponse à ce courriel, si elle peut être validée ou si vous souhaitez apporter d'autres corrections ? Si certains éléments nécessitent une décision de votre part, nous les laisserons en attente jusqu'à réception de vos instructions.\nLa version jointe reste un projet de travail et ne doit pas être considérée comme un document approuvé.\nBien cordialement,\nÉquipe de coordination — entreprise de référence\nSTATUT INTERNE : projet non envoyé, validation à obtenir.",
        "explanation": {
          "it": "Il francese distingue proposta, revisione e approvazione definitiva.",
          "en": "The French text distinguishes an edited draft from an approved document.",
          "fr": "La distinction entre brouillon et validation est explicite.",
          "es": "El francés diferencia borrador y aprobación."
        }
      },
      {
        "language": "es",
        "title": {
          "it": "Email spagnola: proposta di orario",
          "en": "Spanish: tentative appointment change",
          "fr": "Espagnol : proposition de rendez-vous",
          "es": "Español: propuesta de horario"
        },
        "content": "Asunto: Propuesta de cambio de horario — referencia CAL-09\nBuenos días:\nHemos recibido su solicitud relativa a la reunión prevista en la referencia CAL-09. Antes de realizar cualquier cambio en la agenda, necesitamos comprobar las disponibilidades y confirmar con usted la alternativa que resulte adecuada.\nPor el momento, la cita acordada anteriormente sigue vigente. En cuanto dispongamos de una opción verificada, se la comunicaremos para que pueda aceptarla o proponer otra posibilidad. No consideraremos modificada la reunión hasta que ambas partes hayan confirmado el nuevo horario.\nGracias por su comprensión. Quedamos a su disposición para cualquier aclaración relacionada con esta cita.\nAtentamente,\nSecretaría de coordinación — empresa de referencia\nESTADO INTERNO: borrador pendiente de aprobación; no se ha modificado ninguna reserva.",
        "explanation": {
          "it": "Il testo spagnolo non scambia la proposta di modifica per un appuntamento confermato.",
          "en": "The Spanish email preserves the original meeting until both parties agree.",
          "fr": "Le rendez-vous initial reste maintenu.",
          "es": "La cita original se mantiene hasta la confirmación."
        }
      },
      {
        "title": {
          "it": "Registro multilingue di approvazione e follow-up",
          "en": "Multilingual approval and follow-up log",
          "fr": "Registre multilingue de suivi",
          "es": "Registro multilingüe de seguimiento"
        },
        "language": "it",
        "content": "ID | Lingua | Richiesta | Stato della richiesta | Decisione necessaria\nORD-041 | EN | Codice discordante | Bozza non inviata | Verificare allegato e riepilogo, approvare richiesta del solo codice.\nDOC-018 | FR | Approvazione versione | Bozza non inviata | Allegare effettivamente versione revisionata e approvabile; altrimenti bloccare invio.\nCAL-09 | ES | Cambio orario | Bozza non inviata | Controllare agenda; formulare opzione solo dopo verifica.\nControllo linguistico: EN «order reference» distinto da «item reference»; FR «projet de travail» non equivale a «document approuvé»; ES «cita acordada» rimane valida fino alla conferma delle parti.\nControllo invio: destinatario già acquisito, oggetto e pratica corrispondenti, allegato DOC-018 verificato, livello di cortesia uniforme, nessuna informazione superflua. Dopo approvazione, registrare data e canale di invio effettivo; fino ad allora nessun follow-up avviato.",
        "explanation": {
          "it": "Il controllo preserva la precisione linguistica e la tracciabilità delle tre pratiche.",
          "en": "The log preserves linguistic accuracy and traceability across three cases.",
          "fr": "Le suivi préserve précision linguistique et traçabilité des trois dossiers.",
          "es": "El registro conserva precisión lingüística y trazabilidad de los tres casos."
        }
      }
    ],
    "qualityChecks": [
      {
        "it": "Ogni elaborato è marcato nella propria lingua EN, FR o ES.",
        "en": "Each actual artifact has the correct language tag.",
        "fr": "La langue de chaque document est indiquée correctement.",
        "es": "Cada documento tiene la etiqueta de idioma correcta."
      },
      {
        "it": "Nessun messaggio lascia intendere che un ordine o appuntamento sia già modificato.",
        "en": "No email claims an unapproved change happened.",
        "fr": "Aucune modification non approuvée n'est annoncée.",
        "es": "No se anuncia ningún cambio sin aprobar."
      },
      {
        "it": "I testi sono bozze di lavoro, non corrispondenza inviata.",
        "en": "All content remains sample and unsent.",
        "fr": "Tous les messages sont de référence et non envoyés.",
        "es": "Todos son borradores de referencia."
      }
    ],
    "limits": {
      "it": "Supporto alle comunicazioni scritte con interlocutori già acquisiti, sempre nel perimetro linguistico concordato; niente prospecting, telemarketing, gestione fatture o invio autonomo di comunicazioni delicate.",
      "en": "Written support for existing customers only, within agreed language and approval boundaries; no cold outreach or invoicing.",
      "fr": "Communication écrite avec des clients existants, sans prospection ni facturation.",
      "es": "Comunicación escrita con clientes actuales, sin prospección ni facturación."
    },
    "handoff": {
      "it": "Tre email complete EN, FR, ES, ciascuna con scopo, tono, limiti e richiesta di approvazione.",
      "en": "Three complete EN, FR and ES emails with review checkpoints.",
      "fr": "Trois courriels complets et contrôles de validation.",
      "es": "Tres correos completos con revisión y autorización."
    }
  }
];

