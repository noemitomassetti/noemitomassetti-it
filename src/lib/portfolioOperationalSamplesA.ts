import type { OperationalDeepCase } from "./portfolioOperationalTypes";

/** All scenarios, names, emails and documents are fictional demonstration materials. */
export const OPERATIONAL_SAMPLES_A: OperationalDeepCase[] = [
  {
    "id": "inbox-calendar-triage",
    "category": "backoffice",
    "title": {
      "it": "Gestione della posta e dell’agenda",
      "en": "Inbox and calendar: a clearly managed week",
      "fr": "Messagerie et agenda : une semaine structurée",
      "es": "Correo y agenda: una semana organizada"
    },
    "service": {
      "it": "Segreteria organizzativa",
      "en": "Organisational secretarial support",
      "fr": "Secrétariat organisationnel",
      "es": "Secretaría organizativa"
    },
    scenario: {
      "it": "Classificare 27 messaggi ricevuti in tre giorni lavorativi, gestire quattro richieste di appuntamento e individuare tre decisioni riservate al referente.",
      "en": "Classify 27 messages received over three working days, handle four appointment requests and identify three decisions requiring the manager’s approval.",
      "fr": "Classer 27 messages sur trois jours ouvrés, traiter quatre demandes de rendez-vous et identifier trois décisions réservées au responsable.",
      "es": "Clasificar 27 mensajes de tres días laborables, gestionar cuatro citas y detectar tres decisiones reservadas al responsable."
    },
    "objective": {
      "it": "Separare richieste urgenti, attività rinviabili e messaggi informativi; predisporre risposte autorizzabili e un'agenda senza prenotazioni non confermate.",
      "en": "Triage requests, prepare drafts for approval and avoid treating tentative meetings as confirmed.",
      "fr": "Classer les demandes, préparer les brouillons et éviter les confirmations non autorisées.",
      "es": "Clasificar solicitudes, preparar respuestas y no confirmar citas no autorizadas."
    },
    "inputs": {
      "it": "Casella simulata, registro di 27 richieste, disponibilità da verificare; presa in carico delle richieste entro due giorni lavorativi, secondo la regola ipotetica del cliente.",
      "en": "Sample inbox, 27 logged messages and availability to be checked; acknowledgement within two working days under the sample client policy.",
      "fr": "Boîte de référence, 27 messages et disponibilités à vérifier ; prise en charge sous deux jours ouvrés selon la règle simulée.",
      "es": "Buzón de referencia, 27 mensajes y disponibilidad pendiente; acuse de recibo en dos días laborables según la regla simulada."
    },
    "workflow": [
      {
        "it": "Classificazione iniziale: richiede risposta, appuntamento, informazione o intervento della titolare.",
        "en": "Classify messages into reply, meeting, information and owner decision.",
        "fr": "Classer les messages : réponse, rendez-vous, information ou décision.",
        "es": "Clasificar mensajes: respuesta, cita, información o decisión."
      },
      {
        "it": "Registro unico: identificativo, stato, responsabile, data e prossimo passo; evitare copie non necessarie.",
        "en": "Maintain a single case log with status, owner, date and next action.",
        "fr": "Tenir un registre unique des dossiers et des prochaines actions.",
        "es": "Mantener un registro único con estado, responsable y siguiente paso."
      },
      {
        "it": "Bozze adattate al tono approvato; nessuna risposta sensibile inviata automaticamente.",
        "en": "Draft replies using the agreed tone; never send sensitive messages automatically.",
        "fr": "Rédiger des réponses selon le ton validé, sans envoi automatique sensible.",
        "es": "Preparar respuestas aprobables, sin envíos automáticos sensibles."
      },
      {
        "it": "Agenda: distinguere opzioni proposte da appuntamenti confermati dopo approvazione.",
        "en": "Separate proposed time slots from approved confirmed meetings.",
        "fr": "Distinguer les créneaux proposés des rendez-vous confirmés.",
        "es": "Distinguir propuestas de horarios de citas confirmadas."
      },
      {
        "it": "Sintesi di fine settimana: attività completate, risposte in attesa, decisioni da prendere.",
        "en": "Summarise completed work, open replies and owner decisions.",
        "fr": "Récapituler les tâches terminées et les points en attente.",
        "es": "Resumir tareas cerradas, respuestas pendientes y decisiones."
      }
    ],
    "artifacts": [
      {
        "title": {
          "it": "Registro operativo delle richieste",
          "en": "Enquiry tracking log",
          "fr": "Registre de suivi",
          "es": "Registro de solicitudes"
        },
        "content": "REGISTRO OPERATIVO — 27 RICHIESTE | fotografia a mercoledì 18/11/2026\nID | Ricezione | Categoria | Richiesta | Priorità | Stato | Referente | Scadenza presa in carico | Azione successiva\nE-001 | 16/11 | R | Ricezione file Alpha | M | Bozza da validare | Assistente | 18/11 | Verificare allegato; approvare bozza\nE-002 | 16/11 | R | Richiesta copia consegna Gamma | M | Bozza da validare | Assistente | 18/11 | Verificare versione autorizzata\nE-003 | 16/11 | I | Report mensile ricevuto | B | Archiviato | Assistente | n.a. | Archiviare in Gamma\nE-004 | 16/11 | R | Chiarimento riferimento Delta | M | Bozza da validare | Assistente | 18/11 | Confrontare registro e documento\nE-005 | 16/11 | A | Proposta incontro Delta | M | Attesa agenda | Titolare | 18/11 | Verificare disponibilità; chiedere conferma\nE-006 | 16/11 | I | Aggiornamento recapito interno | B | Archiviato | Assistente | n.a. | Archiviare senza duplicare dati\nE-007 | 16/11 | R | Richiesta stato pratica Epsilon | M | Bozza da validare | Assistente | 18/11 | Verificare stato con referente\nE-008 | 16/11 | D | Richiesta variazione condizioni | A | Attesa decisione | Titolare | 18/11 | Attendere istruzioni scritte\nE-009 | 16/11 | I | Conferma ricezione newsletter interna | B | Archiviato | Assistente | n.a. | Archiviare\nE-010 | 17/11 | R | Richiesta materiale Zeta | M | Bozza da validare | Assistente | 19/11 | Verificare permessi sul file\nE-011 | 17/11 | R | Domanda procedura di consegna | M | Bozza da validare | Assistente | 19/11 | Controllare procedura corrente\nE-012 | 17/11 | I | Verbale approvato Eta | B | Archiviato | Assistente | n.a. | Indicizzare versione approvata\nE-013 | 17/11 | A | Richiesta spostamento incontro Iota | A | Attesa agenda | Titolare | 19/11 | Mantenere orario attuale; verificare alternativa\nE-014 | 17/11 | R | Conferma ricezione file Alpha | M | Bozza da validare | Assistente | 19/11 | Sottoporre bozza al responsabile\nE-015 | 17/11 | A | Anticipo incontro Beta | A | Attesa agenda | Titolare | 19/11 | Verificare disponibilità; nessuno spostamento\nE-016 | 17/11 | R | Versione documento collaboratore | M | Bozza da validare | Assistente | 19/11 | Confronto v03 e approvata; bozza da validare\nE-017 | 17/11 | I | Promemoria scadenza interna | B | Archiviato | Assistente | n.a. | Registrare promemoria\nE-018 | 17/11 | R | Richiesta aggiornamento pratica Kappa | M | Bozza da validare | Assistente | 19/11 | Validare stato prima di rispondere\nE-019 | 18/11 | D | Richiesta accessi estesi | A | Attesa decisione | Titolare | 20/11 | Confermare necessità e livello minimo\nE-020 | 18/11 | R | File allegato non leggibile | A | Bozza da validare | Assistente | 20/11 | Predisporre richiesta nuovo file\nE-021 | 18/11 | I | Ricevuta di consegna Lambda | B | Archiviato | Assistente | n.a. | Archiviare ricevuta\nE-022 | 18/11 | A | Richiesta incontro Mu | M | Attesa agenda | Titolare | 20/11 | Verificare agenda e fuso\nE-023 | 18/11 | R | Chiarimento su documento Nu | M | Bozza da validare | Assistente | 20/11 | Verificare numero versione\nE-024 | 18/11 | R | Conferma riferimento Xi | M | Bozza da validare | Assistente | 20/11 | Confrontare codice con fonte\nE-025 | 18/11 | I | Aggiornamento procedura Omicron | B | Archiviato | Assistente | n.a. | Archiviare; segnalare revisione\nE-026 | 18/11 | D | Richiesta modifica consegna Pi | A | Attesa decisione | Titolare | 20/11 | Valutare fattibilità; non confermare\nE-027 | 18/11 | I | Avviso manutenzione fornitore | B | Archiviato | Assistente | n.a. | Archiviare e segnalare al referente\nLegenda: R risposta; I informativo; A agenda; D decisione titolare. Priorità A alta, M media, B bassa.\nQuadratura: 12 R + 8 I + 4 A + 3 D = 27. 8 archiviati, 19 aperti. Tutte le risposte sono bozze; nessun invio, spostamento o autorizzazione è simulato come effettivo. Il termine riguarda la presa in carico, non la soluzione.",
        "explanation": {
          "it": "Un registro leggibile sostituisce i promemoria sparsi: ID, stato e azione successiva rendono verificabile ogni richiesta.",
          "en": "A usable log shows the status and next action for each request without relying on scattered reminders.",
          "fr": "Le registre rend visibles l’état et la prochaine action de chaque demande.",
          "es": "El registro muestra estado y próxima acción sin depender de notas dispersas."
        }
      },
      {
        "title": {
          "it": "Email di proposta appuntamento",
          "en": "Proposed appointment email",
          "fr": "Courriel de proposition de rendez-vous",
          "es": "Correo de propuesta de cita"
        },
        "content": "Oggetto: proposta di nuovo orario per il confronto sul progetto Beta\nBuongiorno,\nabbiamo ricevuto la richiesta di anticipare l'incontro. Prima di confermare una modifica, stiamo verificando le disponibilità aggiornate. Le proporremo eventuali alternative non appena avremo un riscontro attendibile; nel frattempo, l'appuntamento concordato in precedenza resta invariato.\nPer evitare fraintendimenti, nessuno spostamento sarà effettuato senza la sua conferma. Grazie per la collaborazione.\nCordiali saluti,\nSegreteria organizzativa — Studio\nNOTA INTERNA: messaggio da approvare; non inviare prima del controllo dell'agenda.",
        "explanation": {
          "it": "La bozza non promette una disponibilità non verificata e conserva l’appuntamento già concordato.",
          "en": "The draft avoids offering unverified times and preserves the existing appointment.",
          "fr": "Le brouillon ne propose aucun créneau non vérifié et conserve le rendez-vous initial.",
          "es": "El borrador no promete horarios sin comprobar y conserva la cita anterior."
        }
      },
      {
        "title": {
          "it": "Riepilogo settimanale per la titolare",
          "en": "Weekly handover summary",
          "fr": "Synthèse hebdomadaire",
          "es": "Resumen semanal"
        },
        "content": "PASSAGGIO DI CONSEGNE | 18 novembre 2026 | Registro E-001–E-027\nRicevuti 27; archiviati 8 (solo informativi); aperti 19. Di questi, 12 bozze da validare, 4 richieste agenda da verificare, 3 decisioni riservate. Nessun invio effettuato.\nEntro oggi: E-001, E-002, E-004, E-005, E-007, E-008 (ricevuti 16/11, presa in carico entro 18/11).\nEntro 19/11: E-010, E-011, E-013, E-014, E-015, E-016, E-018.\nEntro 20/11: E-019, E-020, E-022, E-023, E-024, E-026.\nPriorità alta: E-008, E-013, E-015, E-019, E-020, E-026. La titolare decide su condizioni, accessi e modifiche di consegna. L'assistente prepara il testo per E-020 e verifica i documenti.\nControllo: la somma delle 19 scadenze è 6 + 7 + 6. Il registro conserva l'identificativo; non sono necessarie anagrafiche complete. Alla prossima verifica registrare data, ora, canale e responsabile di ciascun invio realmente effettuato.",
        "explanation": {
          "it": "Il riepilogo distingue ciò che è predisposto da ciò che è effettivamente inviato o confermato.",
          "en": "The handover distinguishes prepared work from messages actually sent or meetings confirmed.",
          "fr": "La synthèse distingue les tâches préparées des actions réellement validées.",
          "es": "El resumen distingue borradores de acciones realmente enviadas o confirmadas."
        }
      }
    ],
    "qualityChecks": [
      {
        "it": "Categorie disgiunte: 12 + 8 + 4 + 3 = 27.",
        "en": "Disjoint categories total 27.",
        "fr": "12 + 8 + 4 + 3 = 27.",
        "es": "12 + 8 + 4 + 3 = 27."
      },
      {
        "it": "Nessuna conferma di appuntamento senza autorizzazione.",
        "en": "No meeting confirmed without approval.",
        "fr": "Aucun rendez-vous confirmé sans accord.",
        "es": "No se confirma ninguna cita sin autorización."
      },
      {
        "it": "Indicazione dello stato e della prossima azione per ogni richiesta.",
        "en": "Every request has a state and next action.",
        "fr": "Chaque demande a un statut et une action suivante.",
        "es": "Cada solicitud tiene estado y siguiente acción."
      },
      {
        "it": "27 ID univoci, 19 pratiche aperte e 8 archiviate; scadenze calcolate su giorni lavorativi.",
        "en": "27 unique IDs; 19 open and 8 archived; business-day deadlines.",
        "fr": "27 identifiants uniques ; 19 ouverts et 8 archivés ; échéances ouvrées.",
        "es": "27 ID únicos, 19 abiertos y 8 archivados; plazos en días laborables."
      }
    ],
    "limits": {
      "it": "Nessuna chiamata commerciale, ricerca di nuovi clienti, gestione di fatture o accesso indiscriminato alla corrispondenza.",
      "en": "No prospecting, invoicing or unrestricted inbox access.",
      "fr": "Aucune prospection, facturation ni consultation illimitée de la messagerie.",
      "es": "Sin prospección, facturación ni acceso indiscriminado al correo."
    },
    "handoff": {
      "it": "Registro testuale di 27 richieste, bozza per l'agenda e riepilogo con scadenze verificabili.",
      "en": "Complete 27-row text register, scheduling draft and reconciled deadline summary.",
      "fr": "Registre textuel complet de 27 demandes, projet de courriel et synthèse des échéances.",
      "es": "Registro textual de 27 solicitudes, borrador de agenda y resumen de plazos comprobables."
    }
  },
  {
    "id": "customer-care-escalations",
    "category": "backoffice",
    "title": {
      "it": "Customer care: tre casi, tre risposte e un protocollo",
      "en": "Written customer care: three realistic scenarios",
      "fr": "Relation client écrite : trois situations",
      "es": "Atención al cliente: tres situaciones"
    },
    "service": {
      "it": "Customer care per clienti già acquisiti",
      "en": "Written support for existing customers",
      "fr": "Relation écrite avec clients existants",
      "es": "Atención escrita a clientes actuales"
    },
    scenario: {
      "it": "Gestire tre richieste di assistenza: disponibilità, reso e articolo danneggiato. Formulare risposte verificabili e inoltrare le richieste che richiedono autorizzazione.",
      "en": "Handle three support enquiries: availability, return and damaged item. Draft verifiable replies and escalate decisions requiring approval.",
      "fr": "Traiter trois demandes : disponibilité, retour et article endommagé. Rédiger des réponses vérifiables et transmettre les décisions à valider.",
      "es": "Gestionar tres consultas: disponibilidad, devolución y artículo dañado. Redactar respuestas verificables y escalar decisiones pendientes."
    },
    "objective": {
      "it": "Preparare risposte empatiche e operative, assegnare correttamente i casi delicati e mantenere una traccia delle verifiche.",
      "en": "Prepare clear replies, escalate sensitive decisions and preserve a traceable case history.",
      "fr": "Rédiger des réponses utiles, transférer les décisions délicates et suivre chaque dossier.",
      "es": "Redactar respuestas útiles, escalar decisiones sensibles y registrar cada caso."
    },
    "inputs": {
      "it": "Tre ticket di esempio, estratto delle condizioni commerciali non completo, stato degli ordini non verificato e matrice di autorizzazioni esemplificativa.",
      "en": "Three sample tickets, incomplete terms, unverified stock/order states and an illustrative approval matrix.",
      "fr": "Trois tickets de référence, conditions incomplètes et matrice d’autorisations.",
      "es": "Tres tickets de referencia, condiciones incompletas y matriz de autorizaciones."
    },
    "workflow": [
      {
        "it": "Leggere la richiesta distinguendo fatti comunicati dal cliente e informazioni da controllare.",
        "en": "Separate the customer’s statements from facts needing verification.",
        "fr": "Distinguer déclarations du client et informations à vérifier.",
        "es": "Diferenciar lo dicho por el cliente de los hechos por comprobar."
      },
      {
        "it": "Consultare la procedura approvata, senza interpretare autonomamente regole di rimborso.",
        "en": "Check approved procedures; do not invent refund rules.",
        "fr": "Consulter la procédure validée, sans inventer les remboursements.",
        "es": "Consultar los procedimientos aprobados sin inventar condiciones de reembolso."
      },
      {
        "it": "Preparare una risposta con un solo prossimo passo e un termine soltanto se confermato.",
        "en": "Draft one clear next step and no unverified dates.",
        "fr": "Formuler une étape suivante claire, sans date non confirmée.",
        "es": "Indicar un siguiente paso claro sin fechas inciertas."
      },
      {
        "it": "Escalation per reclami, rimborsi, anomalie o informazioni non presenti.",
        "en": "Escalate refunds, complaints and unknown conditions.",
        "fr": "Transmettre les remboursements et les litiges.",
        "es": "Escalar reembolsos, quejas y condiciones desconocidas."
      },
      {
        "it": "Aggiornare il registro dopo l’approvazione, senza segnare come inviati i messaggi in bozza.",
        "en": "Record outcomes only after approval and action.",
        "fr": "Mettre à jour le suivi après validation.",
        "es": "Actualizar el registro solo tras aprobar y actuar."
      }
    ],
    "artifacts": [
      {
        "title": {
          "it": "Ticket 1: disponibilità non confermata",
          "en": "Ticket 1: stock status",
          "fr": "Ticket 1 : disponibilité",
          "es": "Ticket 1: disponibilidad"
        },
        "content": "ID CC-101 | Oggetto: disponibilità della finitura sabbia\nOggetto email: richiesta ricevuta — finitura sabbia\nBuongiorno,\ngrazie per averci contattato in merito al suo ordine. Stiamo verificando la disponibilità della finitura richiesta e non vogliamo comunicarle un dato non ancora confermato. La aggiorneremo via email quando il magazzino avrà fornito un riscontro attendibile.\nNel frattempo, non è necessario che effettui un nuovo ordine. Se desidera modificare la richiesta, può rispondere direttamente a questo messaggio.\nCordiali saluti, Servizio clienti.\nREGISTRO: stato «verifica magazzino»; nessuna data promessa; bozza da approvare.",
        "explanation": {
          "it": "Risposta informativa: evita una disponibilità non confermata e indica il canale di aggiornamento.",
          "en": "A status reply without inventing stock availability or a date.",
          "fr": "Réponse sans inventer de stock ni de date.",
          "es": "Respuesta que no da por confirmadas las existencias ni promete una fecha."
        }
      },
      {
        "title": {
          "it": "Ticket 2: richiesta di reso",
          "en": "Ticket 2: return enquiry",
          "fr": "Ticket 2 : retour produit",
          "es": "Ticket 2: solicitud de devolución"
        },
        "content": "ID CC-102 | Oggetto: richiesta informazioni su reso\nOggetto email: verifica della sua richiesta di reso\nBuongiorno,\nabbiamo ricevuto la richiesta relativa all'articolo indicato. Per fornirle istruzioni corrette dobbiamo prima verificare la data dell'acquisto e le condizioni applicabili all'ordine. La invitiamo quindi a rispondere indicando il riferimento dell'ordine, senza inviare documenti di pagamento o dati bancari.\nDopo la verifica le comunicheremo la procedura prevista per il suo caso. Questa risposta non costituisce ancora accettazione del reso o conferma di un rimborso.\nCordiali saluti, Servizio clienti.\nREGISTRO: stato «attesa riferimento ordine», assegnazione al referente autorizzato per le decisioni.",
        "explanation": {
          "it": "Separazione netta fra presa in carico e approvazione di un reso, che resta di competenza del committente.",
          "en": "Clearly distinguishes acknowledgement from approval of a return.",
          "fr": "Distingue accusé de réception et acceptation du retour.",
          "es": "Distingue recepción de solicitud y aprobación de devolución."
        }
      },
      {
        "title": {
          "it": "Ticket 3: articolo danneggiato",
          "en": "Ticket 3: damaged item",
          "fr": "Ticket 3 : article endommagé",
          "es": "Ticket 3: artículo dañado"
        },
        "content": "ID CC-103 | Oggetto: segnalazione di articolo danneggiato\nOggetto email: segnalazione ricevuta — verifica in corso\nBuongiorno,\nci dispiace che l'articolo sia arrivato nelle condizioni descritte. Abbiamo registrato la segnalazione e la stiamo inoltrando al referente incaricato della verifica. Per agevolare il controllo, se possibile, può rispondere con una fotografia del danno e il numero d'ordine; non servono ulteriori dati personali.\nNon appena avremo verificato la situazione e le opzioni previste dalle condizioni di acquisto, le invieremo le indicazioni successive. La ringraziamo per la collaborazione.\nCordiali saluti, Servizio clienti.\nREGISTRO: priorità alta; richiesta immagini limitata allo stretto necessario; escalation al responsabile.",
        "explanation": {
          "it": "La risposta mostra empatia, raccoglie solo elementi necessari e non promette una sostituzione anticipata.",
          "en": "The reply is empathetic, minimises data collection and avoids promising an unapproved replacement.",
          "fr": "Réponse empathique, collecte limitée et aucun remplacement promis.",
          "es": "Respuesta empática, datos mínimos y sin prometer sustitución."
        }
      },
      {
        "title": {
          "it": "Registro ticket e protocollo di escalation",
          "en": "Ticket log and escalation protocol",
          "fr": "Registre des tickets et procédure d’escalade",
          "es": "Registro de incidencias y protocolo de escalado"
        },
        "language": "it",
        "content": "REGISTRO CC-101–CC-103 | 18/11/2026 | SIMULAZIONE\nID | Bisogno | Priorità | Responsabile | Stato | Azione successiva | Evidenza di chiusura\nCC-101 | Finitura sabbia | Media | Magazzino | Attesa riscontro | Confermare SKU e disponibilità con referente | Risposta approvata + data invio\nCC-102 | Reso | Media | Referente resi | Attesa dati | Recuperare solo riferimento ordine; verificare condizioni e termini applicabili | Istruzioni approvate + esito comunicato\nCC-103 | Danno consegna | Alta | Responsabile assistenza | Escalation | Acquisire foto pertinente se disponibile, senza dati superflui; applicare procedura | Decisione autorizzata + comunicazione al cliente\n\nPROTOCOLLO OPERATIVO CC-SOP-01\n1. Registrare richiesta e codice pratica; se duplicata, collegarla al ticket esistente.\n2. Verificare per ogni caso fonte interna, versione e referente; separare disponibilità, reso e danno.\n3. Preparare risposta con riconoscimento del problema, informazioni confermate, domanda minima e prossimo passo. La bozza non è un invio.\n4. Escalation: dati mancanti → referente competente; richiesta di modifica economica o condizioni non chiare → decisione responsabile; rischio di ritardo → segnalare subito e proporre un aggiornamento approvato.\n5. Se arriva una conferma, aggiornare stato e fonte; comunicare soltanto la decisione verificata. Se la risposta non arriva entro il termine concordato, sollecitare internamente e aggiornare il cliente senza promettere esiti.\n6. Chiudere solo dopo esito documentato; conservare dati strettamente pertinenti e rispettare le procedure del cliente.\nREPORT: 3 aperti, 0 risolti, 0 inviati; 1 priorità alta. Nessun rimborso, data di spedizione o diritto è deciso dall'assistente. Il protocollo non sostituisce le condizioni effettive né una verifica normativa.",
        "explanation": {
          "it": "I tre messaggi sono collegati a casi, responsabilità e condizioni di chiusura verificabili.",
          "en": "Each reply is linked to a recorded case, owner and closure condition.",
          "fr": "Chaque réponse est reliée à un ticket, un responsable et un critère de clôture.",
          "es": "Cada respuesta se vincula a un ticket, responsable y criterio de cierre."
        }
      }
    ],
    "qualityChecks": [
      {
        "it": "Nessuna risposta contiene rimborsi o date non autorizzati.",
        "en": "No unsupported refunds or delivery dates.",
        "fr": "Aucun remboursement ou délai non confirmé.",
        "es": "Sin reembolsos ni fechas no confirmadas."
      },
      {
        "it": "Ogni ticket distingue stato, responsabile e documenti necessari.",
        "en": "Each ticket records status, owner and required information.",
        "fr": "Chaque ticket précise le statut et les informations nécessaires.",
        "es": "Cada caso registra estado, responsable y datos mínimos."
      }
    ],
    "limits": {
      "it": "Il servizio riguarda clienti esistenti e non comprende attività legale, emissione di rimborsi, fatture o ricerca di nuovi acquirenti.",
      "en": "Existing-customer support only; no legal advice, processing refunds, invoicing or prospecting.",
      "fr": "Clients existants uniquement, sans conseil juridique, remboursement, facturation ni prospection.",
      "es": "Solo clientes actuales; sin asesoría jurídica, reembolsos, facturas ni captación."
    },
    "handoff": {
      "it": "Tre email complete, registro ticket, regole di escalation e checklist di approvazione.",
      "en": "Three complete emails, ticket log, escalation rules and approval checklist.",
      "fr": "Trois courriels, suivi des tickets et règles de validation.",
      "es": "Tres correos, registro de tickets y controles."
    }
  },
  {
    "id": "order-entry-price-list",
    "category": "backoffice",
    "title": {
      "it": "Ordini e listini: verifiche, anomalie e consegna",
      "en": "Order entry and price lists: controlled workflow",
      "fr": "Commandes et tarifs : vérification et suivi",
      "es": "Pedidos y tarifas: control y seguimiento"
    },
    "service": {
      "it": "Inserimento ordini, dati e listini",
      "en": "Operational order and data entry",
      "fr": "Saisie opérationnelle de commandes",
      "es": "Registro operativo de pedidos"
    },
    scenario: {
      "it": "Registrare un ordine con listino di riferimento, controllare quantità e importi e sospendere le righe non verificabili senza modificare autonomamente prezzi o condizioni.",
      "en": "Record an order against a reference price list, check quantities and totals, and hold unverified lines without changing prices or terms.",
      "fr": "Enregistrer une commande selon un tarif de référence, vérifier quantités et montants et suspendre les lignes non vérifiables.",
      "es": "Registrar un pedido con una tarifa de referencia, comprobar cantidades e importes y retener líneas pendientes sin modificar condiciones."
    },
    "objective": {
      "it": "Individuare codici errati, controllare moltiplicazioni e mantenere lo stato «da validare» fino alla conferma autorizzata.",
      "en": "Identify invalid product codes, check arithmetic and keep the order pending approval.",
      "fr": "Repérer les références incorrectes, vérifier les montants et conserver la validation.",
      "es": "Detectar códigos incorrectos, comprobar importes y esperar autorización."
    },
    "inputs": {
      "it": "Listino di lavoro: AR-101 €22,50; AR-205 €68,00; AR-310 €14,00. Ordine di prova: 2 × AR-101; 1 × AR-205; una riga con codice incompleto.",
      "en": "Sample catalogue: AR-101 €22.50, AR-205 €68.00, AR-310 €14.00; sample order with an incomplete code.",
      "fr": "Tarifs de référence : AR-101 22,50 €, AR-205 68 €, AR-310 14 € ; une ligne incomplète.",
      "es": "Tarifas de referencia y un pedido con una referencia incompleta."
    },
    "workflow": [
      {
        "it": "Controllo formale: codice, quantità, unità, valuta e versione del listino.",
        "en": "Check SKU, quantity, unit, currency and price-list version.",
        "fr": "Vérifier référence, quantité, unité, devise et version.",
        "es": "Verificar referencia, cantidad, unidad, moneda y versión."
      },
      {
        "it": "Confronto con listino approvato; le righe non riconosciute non vengono indovinate.",
        "en": "Match against approved prices; never guess missing SKUs.",
        "fr": "Comparer au tarif validé sans deviner les références.",
        "es": "Cruzar con tarifa aprobada sin adivinar códigos."
      },
      {
        "it": "Calcolo dei totali di riga, separati da imposte e trasporto non noti.",
        "en": "Calculate line totals separately from unknown taxes and transport.",
        "fr": "Calculer les lignes sans inventer frais et taxes.",
        "es": "Calcular importes sin añadir sin confirmar impuestos y portes."
      },
      {
        "it": "Segnalazione dell’anomalia per correzione del cliente o referente autorizzato.",
        "en": "Escalate exceptions for owner or customer confirmation.",
        "fr": "Transmettre les anomalies pour confirmation.",
        "es": "Escalar anomalías para validación."
      },
      {
        "it": "Archiviazione con stato «in verifica», tracciando la versione approvata.",
        "en": "Archive as pending, recording the approved version.",
        "fr": "Conserver l’état « à vérifier » et la version.",
        "es": "Archivar con estado pendiente y versión."
      }
    ],
    "artifacts": [
      {
        "title": {
          "it": "Matrice di controllo ordine",
          "en": "Order-check matrix",
          "fr": "Tableau de contrôle commande",
          "es": "Matriz de control del pedido"
        },
        "content": "LISTINO DI RIFERIMENTO: L-2026-11, versione ipotetica 03\nAR-101 | Accessorio A | €22,50 | Quantità 2 | Totale riga €45,00 | Esito: OK\nAR-205 | Accessorio B | €68,00 | Quantità 1 | Totale riga €68,00 | Esito: OK\nAR-3?0 | Accessorio C | prezzo non applicato | Quantità 3 | Totale: non calcolabile | Esito: CODICE DA CHIARIRE\nTOTALE PROVVISORIO SOLE RIGHE VERIFICATE: €113,00. Esclusi trasporto e imposte. Il totale dell’ordine NON è definitivo: una riga non è validata.\nSTATO: in verifica, non confermato. Nessuna fattura o ordine definitivo generati.",
        "explanation": {
          "it": "Il totale provvisorio somma solo le righe valide: 45 + 68 = 113 euro, senza attribuire un prezzo alla riga incerta.",
          "en": "Only approved lines are totalled: €45 + €68 = €113; the unknown SKU remains unresolved.",
          "fr": "Seules les lignes validées entrent dans le total de 113 € ; la référence incomplète est signalée.",
          "es": "Solo se suman líneas verificadas: 45 + 68 = 113 euros; la referencia dudosa queda pendiente."
        }
      },
      {
        "title": {
          "it": "Email di richiesta chiarimento",
          "en": "Exception clarification email",
          "fr": "Courriel de clarification",
          "es": "Correo de aclaración"
        },
        "content": "Oggetto: verifica di un codice nell’ordine — riferimento ORD-058\nBuongiorno,\nnel controllo preliminare dell’ordine ORD-058 abbiamo riscontrato un codice prodotto non completo: «AR-3?0». Per evitare un inserimento errato, abbiamo lasciato la riga in sospeso e non abbiamo applicato un prezzo presunto.\nLe altre due righe risultano coerenti con il listino di riferimento. Prima di procedere, può confermarci il codice corretto dell’ultimo articolo e la quantità desiderata?\nUna volta ricevuta l’indicazione, sottoporremo il riepilogo aggiornato alla consueta verifica prevista dalla procedura. Grazie.\nNOTA: modello da autorizzare prima dell’invio.",
        "explanation": {
          "it": "La richiesta evidenzia una sola anomalia concreta e non scarica sul cliente controlli interni superflui.",
          "en": "The email asks a focused question, without making an unauthorised assumption.",
          "fr": "Le courriel cible une anomalie précise sans hypothèse.",
          "es": "El correo plantea una duda concreta y evita suposiciones."
        }
      },
      {
        "title": {
          "it": "Nota di consegna operativa",
          "en": "Operational handover note",
          "fr": "Note de transmission",
          "es": "Nota de entrega operativa"
        },
        "content": "CONSEGNA AL REFERENTE — ORD-058\nStato: IN VERIFICA. Listino utilizzato: L-2026-11 v03. Righe validate: 2 di 3. Somma parziale: €113,00 esclusi oneri non disponibili.\nAnomalia aperta: riferimento «AR-3?0», quantità dichiarata 3, prezzo non attribuito. Azione richiesta: attendere conferma del codice, aggiornare la matrice, ricontrollare quantità e importi.\nControlli finali prima della conferma: versione listino, codice SKU, duplicati, indicazione valuta, eventuali condizioni commerciali approvate e autorizzazione del referente.\nNon è stata effettuata emissione di fattura né conferma commerciale; il file è un prospetto di supporto.",
        "explanation": {
          "it": "Una consegna utile esplicita cosa è verificato, cosa manca e chi deve decidere.",
          "en": "The handover makes verified facts, outstanding exceptions and decision authority explicit.",
          "fr": "La note précise les vérifications, les points ouverts et l’autorisation nécessaire.",
          "es": "La nota distingue datos verificados, pendientes y autorización."
        }
      },
      {
        "title": {
          "it": "Richiesta originale e traccia di riconciliazione",
          "en": "Source request and reconciliation trail",
          "fr": "Demande d’origine et rapprochement",
          "es": "Solicitud original y conciliación"
        },
        "language": "it",
        "content": "ORD-058 | RICHIESTA ORIGINALE DI ESEMPIO (non ordine accettato)\n«Buongiorno, chiediamo due unità dell'accessorio AR-101, una di AR-205 e tre dell'accessorio C, codice AR-3?0. Fateci sapere se i riferimenti sono corretti prima della conferma.»\n\nLISTINO L-2026-11 v03 | ESTRATTO COMPLETO DELLE TRE VOCI\nSKU | Descrizione | Prezzo unitario EUR\nAR-101 | Accessorio A | 22,50\nAR-205 | Accessorio B | 68,00\nAR-310 | Accessorio C | 14,00\n\nCONTROLLO INCROCIATO\nR1: corrispondenza esatta SKU; 2 × 22,50 = 45,00.\nR2: corrispondenza esatta SKU; 1 × 68,00 = 68,00.\nR3: corrispondenza incerta; il catalogo contiene AR-310 ma non si assume che sia il codice richiesto. Prezzo e totale lasciati vuoti.\nSomma delle sole righe validate: 45,00 + 68,00 = 113,00 EUR. Quantità richieste 6; quantità su righe validate 3; 3 sospese.\nPer l'eventuale ricalcolo dopo risposta: se il cliente confermasse AR-310 e quantità 3, la riga sarebbe 42,00 EUR e la somma righe 155,00 EUR. Questo è soltanto un controllo condizionale, non una conferma.\nRegistro versione: ORD-058-v01, stato bozza interna; v02 da predisporre dopo conferma scritta, con riferimento alla risposta. Trasporto, imposte e condizioni commerciali esclusi in assenza di istruzioni.",
        "explanation": {
          "it": "Il prospetto consente di ricostruire i calcoli dal messaggio iniziale e dal listino, senza confondere le ipotesi con dati approvati.",
          "en": "The calculation can be traced to the source request and price list without treating assumptions as approved.",
          "fr": "Le calcul est traçable jusqu’à la demande et au tarif sans confondre hypothèses et données validées.",
          "es": "El cálculo se reconstruye desde la solicitud y tarifa sin tratar hipótesis como datos aprobados."
        }
      }
    ],
    "qualityChecks": [
      {
        "it": "Moltiplicazioni controllate e totale provvisorio coerente.",
        "en": "Line arithmetic and subtotal checked.",
        "fr": "Calculs et sous-total vérifiés.",
        "es": "Cálculos y subtotal verificados."
      },
      {
        "it": "Un codice incompleto non riceve un prezzo presunto.",
        "en": "No inferred price for an incomplete code.",
        "fr": "Aucun prix supposé pour la référence incomplète.",
        "es": "No se asigna precio a códigos incompletos."
      }
    ],
    "limits": {
      "it": "Supporto commerciale-operativo, non contabilità, fatturazione, determinazione autonoma dei prezzi o acquisizione clienti.",
      "en": "Operational commercial support only: no accounting, invoicing, independent pricing or prospecting.",
      "fr": "Appui commercial opérationnel uniquement, sans comptabilité ni prospection.",
      "es": "Apoyo comercial operativo, sin contabilidad, facturas ni captación."
    },
    "handoff": {
      "it": "Registro ordini, foglio delle eccezioni, bozza email e nota di consegna.",
      "en": "Order register, exception log, email draft and handover note.",
      "fr": "Registre, anomalies, projet de courriel et note de transmission.",
      "es": "Registro, anomalías, correo y resumen."
    }
  },
  {
    "id": "shared-drive-version-control",
    "category": "backoffice",
    "title": {
      "it": "Archivi digitali: struttura cartelle, versioni e accessi",
      "en": "Shared files: folders, versions and permissions",
      "fr": "Archives numériques : versions et accès",
      "es": "Archivos digitales: versiones y permisos"
    },
    "service": {
      "it": "Organizzazione documenti e Drive",
      "en": "Digital archive organisation",
      "fr": "Organisation documentaire numérique",
      "es": "Organización de archivos y Drive"
    },
    scenario: {
      "it": "Riorganizzare un archivio condiviso di presentazioni, cataloghi e comunicazioni: identificare duplicati, versioni valide e autorizzazioni.",
      "en": "Reorganise a shared archive of presentations, catalogues and communications, identifying duplicates, current versions and permissions.",
      "fr": "Réorganiser des présentations, catalogues et communications partagés, identifier doublons, versions valides et droits d’accès.",
      "es": "Reorganizar presentaciones, catálogos y comunicaciones compartidos, identificando duplicados, versiones vigentes y permisos."
    },
    "objective": {
      "it": "Definire una struttura semplice per i materiali operativi e ridurre il rischio di usare file non approvati, senza richiedere accesso a dati non necessari.",
      "en": "Create a practical structure, reduce accidental use of outdated files and limit access.",
      "fr": "Structurer les documents, éviter les versions obsolètes et limiter les accès.",
      "es": "Organizar documentos, evitar versiones antiguas y limitar accesos."
    },
    "inputs": {
      "it": "Inventario di lavoro completo di 12 file, cinque tipologie documentali e tre ruoli: titolare, collaboratore, revisore esterno.",
      "en": "Complete sample inventory of 12 files, five document types and three roles.",
      "fr": "Inventaire de référence complet de 12 fichiers, cinq types de documents et trois rôles.",
      "es": "Inventario de referencia de 12 archivos, cinco tipos documentales y tres perfiles."
    },
    "workflow": [
      {
        "it": "Inventario di cartelle e tipologie senza aprire materiale riservato non necessario.",
        "en": "Inventory names and categories without unnecessarily accessing confidential content.",
        "fr": "Inventorier les dossiers sans ouvrir des données sensibles.",
        "es": "Inventariar sin abrir datos sensibles innecesarios."
      },
      {
        "it": "Definire un albero con poche cartelle stabili e una posizione separata per le bozze.",
        "en": "Create a small, stable folder hierarchy with separate drafts.",
        "fr": "Créer une arborescence stable avec brouillons séparés.",
        "es": "Crear carpetas estables y borradores separados."
      },
      {
        "it": "Applicare convenzioni di naming, data, versione e stato di approvazione.",
        "en": "Apply consistent filename, date, version and status rules.",
        "fr": "Définir nommage, date, version et validation.",
        "es": "Aplicar nombres, fechas, versiones y estados."
      },
      {
        "it": "Mappare le autorizzazioni strettamente necessarie e farle confermare al titolare.",
        "en": "Map least-privilege permissions for owner approval.",
        "fr": "Préparer les autorisations minimales à valider.",
        "es": "Preparar permisos mínimos para aprobación."
      },
      {
        "it": "Consegnare guida di utilizzo e checklist di verifica periodica.",
        "en": "Deliver a short maintenance SOP and review checklist.",
        "fr": "Fournir une procédure et une checklist de suivi.",
        "es": "Entregar instrucciones y lista de control."
      }
    ],
    "artifacts": [
      {
        "title": {
          "it": "Albero di archivio e convenzioni",
          "en": "Folder taxonomy and naming",
          "fr": "Arborescence et nommage",
          "es": "Árbol de carpetas y nombres"
        },
        "content": "ARCHIVIO_OPERATIVO/\n01_CLIENTI_ESISTENTI/ [solo informazioni necessarie alle attività in corso]\n  2026_Cliente-Alpha/01_RICHIESTE | 02_MATERIALI | 03_CONSEGNE_APPROVATE\n02_CONTENUTI/ 01_BOZZE | 02_IN_REVISIONE | 03_APPROVATI\n03_LISTINI/ 01_CORRENTI | 99_ARCHIVIATI\n04_PROCEDURE/ 01_TEMPLATE | 02_CHECKLIST\n99_ARCHIVIO_STORICO/\nREGOLA NOMI: AAAA-MM-GG_progetto_tipo_vNN_stato.ext\nESEMPIO: 2026-11-04_catalogo_scheda-prodotto_v03_APPROVATO.docx\nNon usare «finale_finalissimo»; un nuovo file approvato sostituisce la versione corrente, senza eliminare la cronologia richiesta.",
        "explanation": {
          "it": "La struttura separa bozze e approvati, rende evidente la versione attuale e limita cartelle ambigue.",
          "en": "Clear draft/approved separation, stable filenames and predictable retrieval.",
          "fr": "Séparation nette des brouillons et fichiers validés ; versions lisibles.",
          "es": "Separación clara entre borradores, aprobados y versiones."
        }
      },
      {
        "title": {
          "it": "Matrice permessi proposta",
          "en": "Proposed access matrix",
          "fr": "Matrice d’autorisations",
          "es": "Matriz de permisos"
        },
        "content": "MATRICE DI ACCESSO — DA VALIDARE CON IL TITOLARE\nTitolare: lettura e modifica su tutto il progetto; gestione delle autorizzazioni.\nCollaboratore operativo: modifica nelle cartelle 01_RICHIESTE e 02_MATERIALI assegnate; sola lettura su 03_CONSEGNE_APPROVATE.\nRevisore esterno: accesso temporaneo in sola lettura alla singola cartella 02_IN_REVISIONE, senza visibilità sul restante archivio.\nAccessi da revocare quando la collaborazione termina; evitare collegamenti pubblici «chiunque abbia il link».\nATTENZIONE: la matrice descrive una proposta operativa. Non certifica la configurazione reale di sicurezza di alcun provider cloud.",
        "explanation": {
          "it": "Ruoli e limiti di accesso sono documentati prima di qualsiasi modifica, senza dichiarare una sicurezza certificata.",
          "en": "Permission proposals require owner sign-off and do not claim provider-level security guarantees.",
          "fr": "Les droits proposés doivent être validés et ne constituent pas une certification.",
          "es": "Los permisos son propuestas para aprobar, no una certificación técnica."
        }
      },
      {
        "title": {
          "it": "Procedura di manutenzione archivio",
          "en": "Archive maintenance checklist",
          "fr": "Procédure de maintenance",
          "es": "Procedimiento de mantenimiento"
        },
        "content": "CHECKLIST OGNI VENERDÌ\n1. Verificare i file aggiornati nella cartella 02_IN_REVISIONE e identificare quelli in attesa di approvazione.\n2. Controllare che ogni consegna abbia codice progetto, data, numero di versione e stato.\n3. Prima di spostare il file in 03_APPROVATI, verificare l’autorizzazione scritta del responsabile.\n4. Non cancellare le versioni precedenti se esistono vincoli di conservazione concordati; spostarle in archivio controllato.\n5. Controllare che gli accessi temporanei abbiano ancora una motivazione operativa.\n6. Annotare interventi e anomalie in un registro accessibile al titolare.\nESITO DI LAVORO: 12 file censiti nel registro di lavoro; un file senza versione da correggere; nessun dato cliente reale trattato.",
        "explanation": {
          "it": "La checklist impedisce che il riordino rimanga un intervento una tantum senza manutenzione.",
          "en": "A repeatable SOP turns initial cleanup into maintainable organisation.",
          "fr": "La procédure rend le classement durable et vérifiable.",
          "es": "El procedimiento permite mantener el orden de forma continua."
        }
      },
      {
        "title": {
          "it": "Inventario e registro delle modifiche",
          "en": "Inventory and change log",
          "fr": "Inventaire et journal des modifications",
          "es": "Inventario y registro de cambios"
        },
        "language": "it",
        "content": "INVENTARIO — PROPOSTA DI MIGRAZIONE | 12 FILE DI PROVA\nID | Nome attuale | Nome proposto | Destinazione | Stato\nF01 | alpha_richiesta.docx | 2026-11-02_alpha_richiesta_v01_RICEVUTO.docx | 01_RICHIESTE | Da approvare\nF02 | alpha_note.docx | 2026-11-03_alpha_note_v01_BOZZA.docx | 02_MATERIALI | Da approvare\nF03 | alpha_consegna_finale.pdf | 2026-11-04_alpha_consegna_v02_APPROVATO.pdf | 03_CONSEGNE_APPROVATE | Approvazione simulata registrata\nF04 | beta_richiesta.docx | 2026-11-03_beta_richiesta_v01_RICEVUTO.docx | 01_RICHIESTE | Da approvare\nF05 | beta_materiali.xlsx | 2026-11-04_beta_materiali_v01_BOZZA.xlsx | 02_MATERIALI | Da approvare\nF06 | catalogo_finale_finalissimo.docx | 2026-11-04_catalogo_scheda_v03_APPROVATO.docx | 02_CONTENUTI/03_APPROVATI | Approvazione simulata registrata\nF07 | catalogo_v02.docx | 2026-11-03_catalogo_scheda_v02_SUPERATO.docx | 99_ARCHIVIO_STORICO | Conservare\nF08 | scheda_nuova.docx | Da definire (versione non nota) | 02_CONTENUTI/02_IN_REVISIONE | Anomalia aperta\nF09 | listino_nov.xlsx | 2026-11-01_listino_prezzi_v03_APPROVATO.xlsx | 03_LISTINI/01_CORRENTI | Approvazione simulata registrata\nF10 | listino_ott.xlsx | 2026-10-01_listino_prezzi_v02_SUPERATO.xlsx | 03_LISTINI/99_ARCHIVIATI | Conservare\nF11 | template_email.docx | 2026-11-01_assistenza_template_v01_BOZZA.docx | 04_PROCEDURE/01_TEMPLATE | Da approvare\nF12 | checklist.docx | 2026-11-01_archivio_checklist_v01_BOZZA.docx | 04_PROCEDURE/02_CHECKLIST | Da approvare\n\nCONTROLLO DI CONSEGNA: 12 censiti, 3 con approvazione simulata, 2 da conservare, 6 in attesa di approvazione e 1 anomalia. Nessun file spostato, rinominato o cancellato realmente.\nPiano di ripristino: conservare elenco percorsi originali, esportare elenco permessi e ottenere conferma su copia/backup prima della migrazione; testare il ripristino di un file di prova. Registrare per ogni modifica ID, percorso precedente, percorso nuovo, approvatore ed esito effettivo. F08 rimane nel percorso originale fino al chiarimento della versione.",
        "explanation": {
          "it": "L'inventario mette in relazione ogni file con percorso, stato e possibilità di ripristino.",
          "en": "Each file is linked to a proposed path, status and recovery plan.",
          "fr": "Chaque fichier est associé à un chemin, un statut et un plan de restauration.",
          "es": "Cada archivo se vincula a ruta, estado y plan de recuperación."
        }
      }
    ],
    "qualityChecks": [
      {
        "it": "Le bozze non vengono presentate come documenti approvati.",
        "en": "Drafts never shown as approved documents.",
        "fr": "Un brouillon n’est jamais présenté comme validé.",
        "es": "Un borrador no aparece como aprobado."
      },
      {
        "it": "Permessi minimi da approvare e revocare secondo necessità.",
        "en": "Least-privilege access for approval and revocation.",
        "fr": "Accès minimaux à approuver et révoquer.",
        "es": "Permisos mínimos sujetos a validación y revocación."
      }
    ],
    "limits": {
      "it": "Organizzazione documentale; non amministrazione aziendale, gestione contabile o consulenza specialistica di cybersecurity.",
      "en": "Document organisation, not administration, bookkeeping or certified cybersecurity consultancy.",
      "fr": "Classement documentaire, pas gestion administrative ni audit de cybersécurité.",
      "es": "Organización documental, no administración, contabilidad ni auditoría de ciberseguridad."
    },
    "handoff": {
      "it": "Schema cartelle, convenzione file, matrice accessi e procedura settimanale.",
      "en": "Folder taxonomy, naming conventions, permissions matrix and weekly SOP.",
      "fr": "Arborescence, nommage, droits et procédure.",
      "es": "Carpetas, nombres, permisos y procedimiento."
    }
  },
  {
    "id": "online-course-secretariat",
    "category": "backoffice",
    "title": {
      "it": "Corso online: comunicazioni e materiali senza disordine",
      "en": "Online course: organiser, participants and materials",
      "fr": "Formation en ligne : organisation et supports",
      "es": "Curso online: organización y materiales"
    },
    "service": {
      "it": "Supporto organizzativo a corsi e webinar",
      "en": "Operational support for courses and webinars",
      "fr": "Appui organisationnel aux formations",
      "es": "Apoyo organizativo a cursos"
    },
    scenario: {
      "it": "Predisporre la segreteria operativa di un webinar: inviti agli iscritti, accesso, materiali, FAQ e comunicazioni successive.",
      "en": "Prepare webinar administration: registered-attendee invitations, access, materials, FAQs and follow-up communications.",
      "fr": "Préparer le secrétariat d’un webinaire : invitations aux inscrits, accès, documents, FAQ et suivi.",
      "es": "Preparar la secretaría de un seminario web: invitaciones a inscritos, acceso, materiales, preguntas frecuentes y seguimiento."
    },
    "objective": {
      "it": "Consegne corrette, comunicazioni puntuali e informazioni coerenti, senza assumere il ruolo di docente o reclutare partecipanti.",
      "en": "Keep logistics clear without teaching, marketing or recruiting attendees.",
      "fr": "Gérer les aspects pratiques sans enseigner ni recruter.",
      "es": "Organizar sin impartir clases ni captar participantes."
    },
    "inputs": {
      "it": "Evento simulato: 12 novembre, ore 17:00–18:30, fuso Europe/Rome; iscritti di esempio già confermati e link di lavoro non attivo.",
      "en": "Sample event 12 November 17:00–18:30 Europe/Rome; existing synthetic registrants and a placeholder meeting link.",
      "fr": "Événement de référence le 12 novembre, 17 h–18 h 30, Europe/Rome ; inscrits de référence.",
      "es": "Evento de referencia el 12 de noviembre, 17:00–18:30, Europe/Rome; inscritos de referencia."
    },
    "workflow": [
      {
        "it": "Confermare con la formatrice programma, orario, modalità di accesso e file autorizzati.",
        "en": "Confirm timing, access details and approved files with the trainer.",
        "fr": "Confirmer horaires, accès et documents validés.",
        "es": "Confirmar horario, acceso y materiales aprobados."
      },
      {
        "it": "Preparare invito e promemoria, controllando fuso e durata.",
        "en": "Draft invitations and reminders, checking time zone and duration.",
        "fr": "Préparer invitations et rappels avec fuseau horaire.",
        "es": "Preparar invitaciones y recordatorios con zona horaria."
      },
      {
        "it": "Raccogliere FAQ logistiche da comunicazioni dei partecipanti già iscritti.",
        "en": "Consolidate logistical FAQs from already registered participants.",
        "fr": "Regrouper les questions pratiques des inscrits.",
        "es": "Recopilar preguntas prácticas de los inscritos."
      },
      {
        "it": "Verificare checklist prima dell’evento e segnalare problemi tecnici al referente.",
        "en": "Run pre-event checks and escalate technical issues.",
        "fr": "Vérifier les points clés et transmettre les problèmes techniques.",
        "es": "Revisar checklist y escalar incidencias técnicas."
      },
      {
        "it": "Predisporre email successiva con materiali approvati, senza promesse di attestati.",
        "en": "Draft approved-material follow-up without unsupported certificates.",
        "fr": "Préparer le suivi sans attestation non confirmée.",
        "es": "Preparar seguimiento sin prometer certificados."
      }
    ],
    "artifacts": [
      {
        "title": {
          "it": "Email di benvenuto ai già iscritti",
          "en": "Welcome email to registrants",
          "fr": "Courriel de bienvenue",
          "es": "Correo de bienvenida"
        },
        "content": "Oggetto: informazioni pratiche sul webinar del 12 novembre\nBuongiorno,\nti confermiamo che la tua iscrizione al webinar «Comunicazioni professionali più chiare» è registrata. L'incontro di lavoro si terrà il 12 novembre, dalle 17:00 alle 18:30, ora italiana (Europe/Rome).\nRiceverai il link di accesso nell'email di promemoria, dopo la verifica dell'organizzazione. Ti consigliamo di collegarti dieci minuti prima e di tenere a portata di mano il materiale condiviso.\nSe hai esigenze pratiche relative all'accesso, rispondi a questa email. La segreteria organizzativa ti aiuterà a individuare il referente corretto.\nNOTA: nessun link reale è stato pubblicato in questo esempio; l'evento non è effettivamente previsto.",
        "explanation": {
          "it": "L'invito distingue gli iscritti già presenti dal reclutamento di nuovi partecipanti.",
          "en": "Only already registered participants are addressed; no recruitment.",
          "fr": "Le courriel s’adresse uniquement aux personnes déjà inscrites.",
          "es": "Solo se escribe a inscritos existentes; no hay captación."
        }
      },
      {
        "title": {
          "it": "FAQ logistiche per partecipanti",
          "en": "Participant logistics FAQ",
          "fr": "FAQ pratique des participants",
          "es": "Preguntas frecuentes de asistencia"
        },
        "content": "FAQ ORGANIZZATIVA — VERSIONE DI PROVA\nA che ora inizia? Il webinar inizia alle 17:00, ora italiana, e termina alle 18:30.\nDove trovo il link? Il collegamento viene comunicato via email dopo la verifica da parte dell'organizzazione; non utilizzare link ricevuti da fonti non autorizzate.\nDevo installare un programma? Attendi le istruzioni tecniche ufficiali: non sono specificati software o requisiti non confermati.\nRiceverò un attestato? L'organizzazione non ne ha previsto il rilascio in questa simulazione.\nPosso ottenere i materiali? I file eventualmente disponibili saranno indicati dall'organizzazione dopo l'approvazione della formatrice.\nA chi scrivo se ho difficoltà? Rispondi alla comunicazione di servizio, senza includere password.",
        "explanation": {
          "it": "La FAQ mantiene soltanto informazioni confermate e segnala chiaramente ciò che dipende dall’organizzazione.",
          "en": "The FAQ distinguishes confirmed details from items requiring the organiser's approval.",
          "fr": "La FAQ sépare les informations confirmées des éléments à valider.",
          "es": "La FAQ distingue datos confirmados de información pendiente."
        }
      },
      {
        "title": {
          "it": "Checklist prima e dopo evento",
          "en": "Pre/post-event checklist",
          "fr": "Checklist avant/après",
          "es": "Lista antes y después"
        },
        "content": "CONTROLLO PRIMA DELL'EVENTO\n□ Programma finale approvato □ Orario e fuso ricontrollati □ Destinatari limitati agli iscritti □ Link verificato dal referente □ File autorizzati e denominati □ Test tecnico eseguito da chi gestisce la piattaforma □ Messaggio di supporto pronto.\nCONTROLLO DOPO L'EVENTO\n□ Disponibilità dei materiali verificata □ Link eventuali approvati □ Email di ringraziamento in bozza □ Eventuali problemi tecnici registrati senza dati non necessari □ Domande didattiche rinviate alla formatrice.\nSINTESI OPERATIVA: 90 minuti pianificati; nessun attestato dichiarato; nessun partecipante reclutato; nessuna attività didattica svolta dall’assistente.",
        "explanation": {
          "it": "Il documento mostra la distinzione fra coordinamento e attività didattica, con verifiche prima di ogni invio.",
          "en": "Separates logistics from teaching and adds approval gates.",
          "fr": "Distingue logistique et pédagogie avec étapes de validation.",
          "es": "Distingue coordinación y docencia con controles antes de enviar."
        }
      },
      {
        "title": {
          "it": "Scaletta operativa e messaggi pre/post evento",
          "en": "Run sheet and pre/post-event messages",
          "fr": "Planning et messages avant/après",
          "es": "Plan operativo y mensajes antes/después"
        },
        "language": "it",
        "content": "WEBINAR SIMULATO | 12/11/2026 | Europe/Rome | 17:00–18:30\nResponsabilità: Segreteria (S); organizzatrice (O); referente tecnico (T); formatrice (F).\n10/11 entro 12:00 | O | Approvare programma, destinatari e condizioni di accesso.\n11/11 entro 10:00 | T | Verificare collegamento e modalità di accesso.\n11/11 entro 15:00 | S | Predisporre promemoria solo per iscritti confermati; invio dopo O.\n12/11 ore 16:40 | T | Test di collegamento; segnalare eventuale impedimento a O.\n12/11 ore 16:50 | S | Gestire richieste logistiche; inoltrare anomalie a T.\n17:00–18:30 | F | Conduzione didattica (fuori dall'incarico di segreteria).\n13/11 entro 12:00 | O/F | Approvare eventuali materiali e riscontro ai partecipanti.\n13/11 entro 15:00 | S | Consegnare riepilogo e bozza email post-evento.\n\nEMAIL PROMEMORIA — bozza\nOggetto: Webinar del 12 novembre — promemoria e accesso\nBuongiorno, l'incontro è in programma oggi dalle 17:00 alle 18:30, ora italiana. Le istruzioni di accesso saranno inserite dal referente solo dopo verifica. Se hai difficoltà, rispondi a questa email; non inviare password. Ti consigliamo di collegarti alle 16:50. Grazie, Segreteria organizzativa.\nNota: bloccare l'invio finché il collegamento effettivo non è inserito e verificato.\n\nEMAIL POST EVENTO — bozza condizionata alla conferma che l'incontro si sia svolto\nOggetto: Grazie per la partecipazione — webinar del 12 novembre\nBuongiorno, grazie per aver partecipato. Se desideri chiarimenti organizzativi o informazioni sui materiali eventualmente disponibili, puoi rispondere a questa email. Le domande didattiche saranno inoltrate alla formatrice. Non vengono promessi registrazioni o attestati. Un cordiale saluto, Segreteria organizzativa.\nStato: due bozze non inviate, nessun accesso effettivo né attività didattica.",
        "explanation": {
          "it": "La scaletta rende verificabili dipendenze, responsabilità e comunicazioni prima e dopo l'evento.",
          "en": "The run sheet specifies dependencies, owners and messages around the event.",
          "fr": "Le planning précise les dépendances, responsables et communications.",
          "es": "El plan especifica dependencias, responsables y comunicaciones."
        }
      }
    ],
    "qualityChecks": [
      {
        "it": "Orario, durata, fuso e link verificati prima della comunicazione.",
        "en": "Time, duration, time zone and link require validation.",
        "fr": "Horaire, durée, fuseau et accès validés.",
        "es": "Horario, duración, zona horaria y enlace verificados."
      },
      {
        "it": "Nessuna raccolta di iscritti nuovi, attestati o crediti non confermati.",
        "en": "No recruitment or unsupported certificates.",
        "fr": "Pas de recrutement ni certification non confirmée.",
        "es": "Sin captación ni certificados no confirmados."
      }
    ],
    "limits": {
      "it": "Segreteria e supporto logistico: non docenza, certificazione, marketing o reclutamento di partecipanti.",
      "en": "Logistical assistance only; not teaching, certification, marketing or attendee recruitment.",
      "fr": "Logistique uniquement, sans enseignement ni recrutement.",
      "es": "Solo logística; no docencia, certificados ni captación."
    },
    "handoff": {
      "it": "Inviti, FAQ, checklist, promemoria e follow-up da approvare.",
      "en": "Invitations, FAQs, checklists, reminders and approval-ready follow-up.",
      "fr": "Invitations, FAQ, checklist et suivi.",
      "es": "Invitaciones, FAQ, controles y seguimiento."
    }
  }
];

