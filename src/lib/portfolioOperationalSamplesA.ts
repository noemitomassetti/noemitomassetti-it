import type { OperationalDeepCase } from "./portfolioOperationalTypes";

/** Every scenario, name, email and document is invented for demonstration. */
export const OPERATIONAL_SAMPLES_A: OperationalDeepCase[] = [
  {
    "id": "inbox-calendar-triage",
    "category": "backoffice",
    "title": {
      "it": "Posta e agenda: una settimana senza richieste perse",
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
    "scenario": {
      "it": "Una consulente immaginaria riceve 27 email di clienti già acquisiti in tre giorni, ha due appuntamenti provvisori e deve predisporre un quadro attendibile delle priorità.",
      "en": "A fictional consultant has 27 emails from existing customers, two tentative appointments and no clear way to track priorities.",
      "fr": "Une consultante fictive reçoit 27 e-mails de clients existants et doit clarifier deux rendez-vous provisoires.",
      "es": "Una consultora ficticia recibe 27 correos de clientes actuales y necesita organizar dos citas provisionales."
    },
    "objective": {
      "it": "Separare richieste urgenti, attività rinviabili e messaggi informativi; predisporre risposte autorizzabili e un'agenda senza prenotazioni inventate.",
      "en": "Triage requests, prepare drafts for approval and avoid treating tentative meetings as confirmed.",
      "fr": "Classer les demandes, préparer les brouillons et éviter les confirmations non autorisées.",
      "es": "Clasificar solicitudes, preparar respuestas y no confirmar citas no autorizadas."
    },
    "inputs": {
      "it": "27 messaggi di prova, disponibilità settimanali inventate, policy ipotetica di risposta entro due giorni lavorativi e una casella condivisa.",
      "en": "27 synthetic messages, illustrative availability windows and a fictional two-business-day response policy.",
      "fr": "27 messages fictifs, créneaux inventés et règle illustrative de réponse sous deux jours ouvrables.",
      "es": "27 mensajes ficticios, disponibilidad inventada y una norma de respuesta de dos días laborables."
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
          "it": "Registro integrale delle 27 richieste",
          "en": "Complete 27-message tracking register",
          "fr": "Registre complet des 27 demandes",
          "es": "Registro completo de las 27 solicitudes"
        },
        "content": "REGISTRO INTEGRALE — 27 EMAIL FITTIZIE\nE-001 | Lun 09:05 | Risposta | Alta | Pratica A · conferma ricezione materiale | Bozza pronta | Assistente | Approvazione e invio entro mer\nE-002 | Lun 09:22 | Risposta | Media | Pratica B · dove reperire guida | Bozza pronta | Assistente | Approvare collegamento alla cartella autorizzata\nE-003 | Lun 10:11 | Risposta | Media | Pratica C · stato richiesta | Bozza pronta | Assistente | Verificare aggiornamento prima dell’invio\nE-004 | Lun 10:40 | Risposta | Alta | Pratica D · allegato illeggibile | Bozza pronta | Assistente | Chiedere nuova copia di un solo allegato\nE-005 | Lun 11:10 | Risposta | Media | Pratica E · conferma versione documento | Bozza pronta | Assistente | Verificare nome e versione approvata\nE-006 | Lun 12:05 | Risposta | Media | Pratica F · richiesta riepilogo | Bozza pronta | Assistente | Allegare riepilogo approvato, se disponibile\nE-007 | Mar 09:10 | Risposta | Alta | Pratica G · chiarimento riferimento | Bozza pronta | Assistente | Richiedere solo il codice mancante\nE-008 | Mar 09:34 | Risposta | Media | Pratica H · aggiornamento contatti | Bozza pronta | Assistente | Confermare ricezione, attendere istruzioni\nE-009 | Mar 10:05 | Risposta | Bassa | Pratica I · richiesta procedura | Bozza pronta | Assistente | Indicare versione corrente procedura\nE-010 | Mar 11:15 | Risposta | Media | Pratica L · informazioni mancanti | Bozza pronta | Assistente | Chiedere i due elementi necessari\nE-011 | Mar 13:30 | Risposta | Alta | Pratica M · richiesta duplicata | Bozza pronta | Assistente | Verificare ID prima di unificare\nE-012 | Lun 14:02 | Informazione | Bassa | Pratica N · copia per conoscenza | Archiviata | Assistente | Nessuna risposta richiesta\nE-013 | Lun 15:04 | Informazione | Bassa | Pratica O · avviso accesso | Archiviata | Assistente | Registrare riferimento avviso\nE-014 | Mer 09:07 | Risposta | Media | Pratica Alpha · conferma ricezione file | Bozza pronta | Assistente | Approvare risposta mer\nE-015 | Mer 09:35 | Appuntamento | Alta | Pratica Beta · anticipare incontro | In attesa verifica | Titolare | Validare finestra prima di proporre\nE-016 | Mer 10:04 | Decisione | Media | Pratica Gamma · versione corretta documento | In attesa decisione | Titolare | Validare confronto versione 03\nE-017 | Mar 14:10 | Informazione | Bassa | Pratica P · ricevuta materiale | Archiviata | Assistente | Associare alla pratica\nE-018 | Mar 14:40 | Informazione | Bassa | Pratica Q · copia comunicazione | Archiviata | Assistente | Conservare solo copia necessaria\nE-019 | Mar 15:00 | Informazione | Bassa | Pratica R · avviso disponibilità | Archiviata | Assistente | Registrare senza confermare ordini\nE-020 | Mer 10:40 | Informazione | Bassa | Pratica S · aggiornamento interno | Archiviata | Assistente | Associare alla cartella autorizzata\nE-021 | Mer 11:00 | Informazione | Bassa | Pratica T · ricevuta di lettura | Archiviata | Assistente | Nessun invio aggiuntivo\nE-022 | Mer 11:18 | Informazione | Bassa | Pratica U · copia del promemoria | Archiviata | Assistente | Conservare ID e data\nE-023 | Mer 11:45 | Appuntamento | Media | Pratica V · incontro da pianificare | Opzione provvisoria | Titolare | Validare finestra gio 11:00\nE-024 | Mer 12:20 | Appuntamento | Media | Pratica Z · conferma incontro già fissato | In verifica | Assistente | Confrontare con agenda approvata\nE-025 | Mer 13:05 | Appuntamento | Media | Pratica W · richiesta nuova data | Da valutare | Titolare | Raccogliere disponibilità, nessuna prenotazione\nE-026 | Mer 14:20 | Decisione | Alta | Pratica X · richiesta modifica perimetro | In attesa decisione | Titolare | Valutare modifica prima di rispondere\nE-027 | Mer 15:10 | Decisione | Alta | Pratica Y · richiesta accesso riservato | In attesa decisione | Titolare | Verificare autorizzazione, non condividere file\n\nRegole: «chiuso» soltanto dopo invio e registrazione; tutte le bozze sono da approvare; nessun appuntamento modificato. Dati interamente fittizi.",
        "explanation": {
          "it": "Tutte le 27 richieste sono presenti e riconciliate con il riepilogo. Il CSV può essere aperto, ordinato e filtrato in un foglio di calcolo. Non contiene contatti reali.",
          "en": "All 27 requests reconcile with the summary. Open and filter the CSV in a spreadsheet; no real contact data is included.",
          "fr": "Les 27 demandes concordent avec la synthèse. Le CSV peut être trié et filtré dans un tableur sans aucune donnée réelle.",
          "es": "Las 27 solicitudes coinciden con el resumen. El CSV permite ordenar y filtrar en una hoja de cálculo y no contiene datos reales."
        },
        "table": {
          "headers": [
            "ID",
            "Ricezione",
            "Categoria",
            "Priorità",
            "Oggetto sintetico",
            "Stato",
            "Responsabile",
            "Prossima azione"
          ],
          "rows": [
            [
              "E-001",
              "Lun 09:05",
              "Risposta",
              "Alta",
              "Pratica A · conferma ricezione materiale",
              "Bozza pronta",
              "Assistente",
              "Approvazione e invio entro mer"
            ],
            [
              "E-002",
              "Lun 09:22",
              "Risposta",
              "Media",
              "Pratica B · dove reperire guida",
              "Bozza pronta",
              "Assistente",
              "Approvare collegamento alla cartella autorizzata"
            ],
            [
              "E-003",
              "Lun 10:11",
              "Risposta",
              "Media",
              "Pratica C · stato richiesta",
              "Bozza pronta",
              "Assistente",
              "Verificare aggiornamento prima dell’invio"
            ],
            [
              "E-004",
              "Lun 10:40",
              "Risposta",
              "Alta",
              "Pratica D · allegato illeggibile",
              "Bozza pronta",
              "Assistente",
              "Chiedere nuova copia di un solo allegato"
            ],
            [
              "E-005",
              "Lun 11:10",
              "Risposta",
              "Media",
              "Pratica E · conferma versione documento",
              "Bozza pronta",
              "Assistente",
              "Verificare nome e versione approvata"
            ],
            [
              "E-006",
              "Lun 12:05",
              "Risposta",
              "Media",
              "Pratica F · richiesta riepilogo",
              "Bozza pronta",
              "Assistente",
              "Allegare riepilogo approvato, se disponibile"
            ],
            [
              "E-007",
              "Mar 09:10",
              "Risposta",
              "Alta",
              "Pratica G · chiarimento riferimento",
              "Bozza pronta",
              "Assistente",
              "Richiedere solo il codice mancante"
            ],
            [
              "E-008",
              "Mar 09:34",
              "Risposta",
              "Media",
              "Pratica H · aggiornamento contatti",
              "Bozza pronta",
              "Assistente",
              "Confermare ricezione, attendere istruzioni"
            ],
            [
              "E-009",
              "Mar 10:05",
              "Risposta",
              "Bassa",
              "Pratica I · richiesta procedura",
              "Bozza pronta",
              "Assistente",
              "Indicare versione corrente procedura"
            ],
            [
              "E-010",
              "Mar 11:15",
              "Risposta",
              "Media",
              "Pratica L · informazioni mancanti",
              "Bozza pronta",
              "Assistente",
              "Chiedere i due elementi necessari"
            ],
            [
              "E-011",
              "Mar 13:30",
              "Risposta",
              "Alta",
              "Pratica M · richiesta duplicata",
              "Bozza pronta",
              "Assistente",
              "Verificare ID prima di unificare"
            ],
            [
              "E-012",
              "Lun 14:02",
              "Informazione",
              "Bassa",
              "Pratica N · copia per conoscenza",
              "Archiviata",
              "Assistente",
              "Nessuna risposta richiesta"
            ],
            [
              "E-013",
              "Lun 15:04",
              "Informazione",
              "Bassa",
              "Pratica O · avviso accesso",
              "Archiviata",
              "Assistente",
              "Registrare riferimento avviso"
            ],
            [
              "E-014",
              "Mer 09:07",
              "Risposta",
              "Media",
              "Pratica Alpha · conferma ricezione file",
              "Bozza pronta",
              "Assistente",
              "Approvare risposta mer"
            ],
            [
              "E-015",
              "Mer 09:35",
              "Appuntamento",
              "Alta",
              "Pratica Beta · anticipare incontro",
              "In attesa verifica",
              "Titolare",
              "Validare finestra prima di proporre"
            ],
            [
              "E-016",
              "Mer 10:04",
              "Decisione",
              "Media",
              "Pratica Gamma · versione corretta documento",
              "In attesa decisione",
              "Titolare",
              "Validare confronto versione 03"
            ],
            [
              "E-017",
              "Mar 14:10",
              "Informazione",
              "Bassa",
              "Pratica P · ricevuta materiale",
              "Archiviata",
              "Assistente",
              "Associare alla pratica"
            ],
            [
              "E-018",
              "Mar 14:40",
              "Informazione",
              "Bassa",
              "Pratica Q · copia comunicazione",
              "Archiviata",
              "Assistente",
              "Conservare solo copia necessaria"
            ],
            [
              "E-019",
              "Mar 15:00",
              "Informazione",
              "Bassa",
              "Pratica R · avviso disponibilità",
              "Archiviata",
              "Assistente",
              "Registrare senza confermare ordini"
            ],
            [
              "E-020",
              "Mer 10:40",
              "Informazione",
              "Bassa",
              "Pratica S · aggiornamento interno",
              "Archiviata",
              "Assistente",
              "Associare alla cartella autorizzata"
            ],
            [
              "E-021",
              "Mer 11:00",
              "Informazione",
              "Bassa",
              "Pratica T · ricevuta di lettura",
              "Archiviata",
              "Assistente",
              "Nessun invio aggiuntivo"
            ],
            [
              "E-022",
              "Mer 11:18",
              "Informazione",
              "Bassa",
              "Pratica U · copia del promemoria",
              "Archiviata",
              "Assistente",
              "Conservare ID e data"
            ],
            [
              "E-023",
              "Mer 11:45",
              "Appuntamento",
              "Media",
              "Pratica V · incontro da pianificare",
              "Opzione provvisoria",
              "Titolare",
              "Validare finestra gio 11:00"
            ],
            [
              "E-024",
              "Mer 12:20",
              "Appuntamento",
              "Media",
              "Pratica Z · conferma incontro già fissato",
              "In verifica",
              "Assistente",
              "Confrontare con agenda approvata"
            ],
            [
              "E-025",
              "Mer 13:05",
              "Appuntamento",
              "Media",
              "Pratica W · richiesta nuova data",
              "Da valutare",
              "Titolare",
              "Raccogliere disponibilità, nessuna prenotazione"
            ],
            [
              "E-026",
              "Mer 14:20",
              "Decisione",
              "Alta",
              "Pratica X · richiesta modifica perimetro",
              "In attesa decisione",
              "Titolare",
              "Valutare modifica prima di rispondere"
            ],
            [
              "E-027",
              "Mer 15:10",
              "Decisione",
              "Alta",
              "Pratica Y · richiesta accesso riservato",
              "In attesa decisione",
              "Titolare",
              "Verificare autorizzazione, non condividere file"
            ]
          ]
        },
        "downloadUrl": "/portfolio-documenti/registro-27-richieste-dimostrativo.csv"
      },
      {
        "title": {
          "it": "12 bozze di risposta pronte per approvazione",
          "en": "12 complete reply drafts for approval",
          "fr": "12 réponses complètes à valider",
          "es": "12 borradores completos para aprobar"
        },
        "content": "CORRISPONDENZA DIMOSTRATIVA — NESSUN INVIO EFFETTUATO\n\nE-001 — Oggetto: Conferma ricezione del materiale\nBuongiorno, abbiamo ricevuto il materiale relativo alla pratica A. Lo abbiamo registrato nel fascicolo dedicato; la ricezione non costituisce approvazione del contenuto. Le comunicheremo eventuali elementi da integrare dopo la verifica concordata.\nCordiali saluti,\nSegreteria organizzativa — Studio dimostrativo\nStato: bozza da approvare.\n\n────────────────────\n\nE-002 — Oggetto: Accesso alla guida operativa\nBuongiorno, grazie per la richiesta. La guida di riferimento sarà condivisa mediante il collegamento alla cartella autorizzata, dopo aver verificato che sia la versione corrente e che l’accesso sia attivo per il suo profilo.\nCordiali saluti,\nSegreteria organizzativa — Studio dimostrativo\nStato: bozza da approvare.\n\n────────────────────\n\nE-003 — Oggetto: Aggiornamento sulla pratica C\nBuongiorno, abbiamo preso in carico la richiesta di aggiornamento. Stiamo confrontando le informazioni disponibili con il referente; le invieremo un riscontro verificato, senza anticipare una data o un esito non ancora confermati.\nCordiali saluti,\nSegreteria organizzativa — Studio dimostrativo\nStato: bozza da approvare.\n\n────────────────────\n\nE-004 — Oggetto: Richiesta di copia dell’allegato\nBuongiorno, grazie per il messaggio. L’allegato denominato «materiale D» non risulta leggibile. Potrebbe inviare nuovamente soltanto questo file, preferibilmente nel formato concordato? Non occorre ritrasmettere il resto della documentazione.\nCordiali saluti,\nSegreteria organizzativa — Studio dimostrativo\nStato: bozza da approvare.\n\n────────────────────\n\nE-005 — Oggetto: Verifica della versione del documento\nBuongiorno, abbiamo ricevuto la domanda sulla versione del documento. Prima di indicare il file da utilizzare, verificheremo quale versione risulta approvata. Nel frattempo la preghiamo di non sostituire i documenti già in uso.\nCordiali saluti,\nSegreteria organizzativa — Studio dimostrativo\nStato: bozza da approvare.\n\n────────────────────\n\nE-006 — Oggetto: Richiesta di riepilogo della pratica F\nBuongiorno, stiamo predisponendo il riepilogo richiesto. Condivideremo le informazioni pertinenti già approvate, distinguendo gli elementi completati da quelli ancora in verifica. Eventuali punti aperti saranno indicati esplicitamente.\nCordiali saluti,\nSegreteria organizzativa — Studio dimostrativo\nStato: bozza da approvare.\n\n────────────────────\n\nE-007 — Oggetto: Chiarimento sul riferimento della pratica G\nBuongiorno, per associare correttamente la richiesta alla pratica G ci occorre il codice di riferimento riportato nella comunicazione iniziale. È sufficiente quel codice; non invii documenti o dati personali non necessari.\nCordiali saluti,\nSegreteria organizzativa — Studio dimostrativo\nStato: bozza da approvare.\n\n────────────────────\n\nE-008 — Oggetto: Aggiornamento dei recapiti\nBuongiorno, grazie per aver segnalato la variazione. Abbiamo registrato la richiesta e verificheremo quali recapiti possono essere aggiornati secondo le istruzioni concordate. Nessuna modifica definitiva è stata apportata in questa fase.\nCordiali saluti,\nSegreteria organizzativa — Studio dimostrativo\nStato: bozza da approvare.\n\n────────────────────\n\nE-009 — Oggetto: Consultazione della procedura\nBuongiorno, possiamo indicarle la procedura pertinente alla sua richiesta. Prima della condivisione verificheremo data di revisione e versione approvata, così da evitare indicazioni non più valide.\nCordiali saluti,\nSegreteria organizzativa — Studio dimostrativo\nStato: bozza da approvare.\n\n────────────────────\n\nE-010 — Oggetto: Integrazione di due informazioni\nBuongiorno, per completare la verifica della pratica L ci servono soltanto il riferimento della richiesta e la data del documento citato. Una volta ricevuti questi due elementi, potremo individuare il fascicolo corretto e procedere con il controllo.\nCordiali saluti,\nSegreteria organizzativa — Studio dimostrativo\nStato: bozza da approvare.\n\n────────────────────\n\nE-011 — Oggetto: Verifica di una richiesta già registrata\nBuongiorno, abbiamo rilevato una possibile corrispondenza tra il suo ultimo messaggio e una richiesta precedente. Verificheremo i riferimenti prima di unificare le registrazioni, per non perdere eventuali informazioni differenti.\nCordiali saluti,\nSegreteria organizzativa — Studio dimostrativo\nStato: bozza da approvare.\n\n────────────────────\n\nE-014 — Oggetto: Ricezione del file Alpha\nBuongiorno, confermiamo la ricezione del file della pratica Alpha. Il documento è stato associato al registro e resta da esaminare secondo le modalità concordate; questa comunicazione non attesta l’approvazione del contenuto.\nCordiali saluti,\nSegreteria organizzativa — Studio dimostrativo\nStato: bozza da approvare.",
        "explanation": {
          "it": "Ogni bozza corrisponde a una richiesta classificata come risposta nel registro. Nei casi sensibili, il testo chiede una verifica o un’autorizzazione e non promette risultati non confermati.",
          "en": "Each draft matches a reply-classified request in the register. Sensitive issues remain subject to verification and approval.",
          "fr": "Chaque brouillon correspond à une demande classée comme réponse. Les points sensibles nécessitent une vérification et une validation.",
          "es": "Cada borrador corresponde a una solicitud de respuesta del registro. Los asuntos sensibles requieren comprobación y aprobación."
        }
      },
      {
        "title": {
          "it": "Email di proposta appuntamento",
          "en": "Proposed appointment email",
          "fr": "Courriel de proposition de rendez-vous",
          "es": "Correo de propuesta de cita"
        },
        "content": "Oggetto: proposta di nuovo orario per il confronto sul progetto Beta\nBuongiorno,\nabbiamo ricevuto la richiesta di anticipare l'incontro. Prima di confermare una modifica, stiamo verificando le disponibilità aggiornate. Le proporremo eventuali alternative non appena avremo un riscontro attendibile; nel frattempo, l'appuntamento concordato in precedenza resta invariato.\nPer evitare fraintendimenti, nessuno spostamento sarà effettuato senza la sua conferma. Grazie per la collaborazione.\nCordiali saluti,\nSegreteria organizzativa — Studio dimostrativo\nNOTA INTERNA: messaggio da approvare; non inviare prima del controllo dell'agenda.",
        "explanation": {
          "it": "La bozza non promette una disponibilità non verificata e conserva l’appuntamento già concordato.",
          "en": "The draft avoids offering unverified times and preserves the existing appointment.",
          "fr": "Le brouillon ne propose aucun créneau non vérifié et conserve le rendez-vous initial.",
          "es": "El borrador no promete horarios sin comprobar y conserva la cita anterior."
        }
      },
      {
        "title": {
          "it": "Agenda e decisioni — quadro di consegna",
          "en": "Calendar and decisions — handover board",
          "fr": "Agenda et décisions — tableau de suivi",
          "es": "Agenda y decisiones — cuadro de seguimiento"
        },
        "content": "AGENDA DIMOSTRATIVA — QUATTRO RICHIESTE\nE-015 • Beta | Opzione interna: giovedì ore 09:30 | Provvisoria: disponibilità da validare; appuntamento precedente invariato.\nE-023 • V | Opzione interna: giovedì ore 11:00 | Provvisoria: attendere conferma della titolare e del cliente.\nE-024 • Z | Incontro già fissato | Verificare il calendario approvato; nessun cambio.\nE-025 • W | Nuovo incontro richiesto | Nessuno slot riservato: raccogliere disponibilità.\n\nDECISIONI RISERVATE ALLA TITOLARE\nE-016 • Gamma | Confronto versione 03 predisposto | Validare quale documento può essere condiviso.\nE-026 • X | Modifica del perimetro richiesta | Approvare o rifiutare prima di rispondere.\nE-027 • Y | Richiesta di accesso riservato | Verificare autorizzazione; nessuna condivisione fino a conferma.\n\nConsegna: tre decisioni ancora aperte, due opzioni interne non confermate. La segreteria non modifica prenotazioni né concede accessi autonomamente.",
        "explanation": {
          "it": "I quattro appuntamenti e le tre decisioni sono separati dalle dodici risposte. Le opzioni interne restano chiaramente distinte dalle prenotazioni confermate.",
          "en": "The four appointment requests and three owner decisions remain separate from the twelve replies. Tentative internal slots are not confirmed bookings.",
          "fr": "Les quatre rendez-vous et les trois décisions restent distincts des douze réponses. Les créneaux provisoires ne sont pas des réservations confirmées.",
          "es": "Las cuatro citas y las tres decisiones se distinguen de las doce respuestas. Las propuestas internas no se convierten en reservas confirmadas."
        }
      },
      {
        "title": {
          "it": "Riepilogo settimanale per la titolare",
          "en": "Weekly handover summary",
          "fr": "Synthèse hebdomadaire",
          "es": "Resumen semanal"
        },
        "content": "RIEPILOGO SETTIMANALE — STUDIO DIMOSTRATIVO\nPeriodo simulato: lunedì–venerdì, con richieste ricevute nei primi tre giorni.\n\nCONTROLLO OPERATIVO DELLE RICHIESTE\n27 richieste registrate = 12 bozze da approvare + 8 messaggi informativi archiviati + 4 appuntamenti da verificare + 3 decisioni della titolare.\nAvanzamento: classificazione completa 27/27; predisposizione risposte 12/12; invii effettivi 0; modifiche ad appuntamenti 0; autorizzazioni non ancora concesse 3.\n\nPUNTI DI ATTENZIONE\nRichieste di priorità alta: E-001, E-004, E-007, E-011, E-015, E-026, E-027. Dare priorità alla loro approvazione/verifica.\nDati: tutte le voci sono simulate; conservare solo informazioni necessarie al lavoro.\n\nPROSSIME AZIONI\n1. La titolare valida le tre decisioni e le finestre di agenda, senza confermare prima delle verifiche.\n2. L’assistente sottopone le dodici bozze per approvazione e registra soltanto gli invii effettivi.\n3. Aggiornare stato, responsabile e prossima azione nel registro dopo ciascun passaggio.\n4. Chiudere le voci solo a lavorazione conclusa.",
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
        "it": "Ogni bozza ha un ID coerente con una delle 12 richieste del registro; le altre 15 voci hanno stato e prossimo passo.",
        "en": "Every draft matches one of the 12 reply requests; the other 15 entries have a current state and next action.",
        "fr": "Chaque brouillon correspond à l’une des 12 demandes ; les 15 autres ont un statut et une action.",
        "es": "Cada borrador coincide con una de las 12 solicitudes; las otras 15 incluyen estado y siguiente acción."
      }
    ],
    "limits": {
      "it": "Nessuna chiamata commerciale, ricerca di nuovi clienti, gestione di fatture o accesso indiscriminato alla corrispondenza.",
      "en": "No prospecting, invoicing or unrestricted inbox access.",
      "fr": "Aucune prospection, facturation ni consultation illimitée de la messagerie.",
      "es": "Sin prospección, facturación ni acceso indiscriminado al correo."
    },
    "handoff": {
      "it": "Registro integrale e scaricabile (27 righe), 12 bozze di risposta, modello per l’appuntamento, agenda delle quattro richieste, elenco delle tre decisioni e riepilogo riconciliato.",
      "en": "Complete downloadable 27-row register, 12 reply drafts, an appointment email, four appointment requests, three owner decisions and a reconciled handover summary.",
      "fr": "Registre complet de 27 lignes à télécharger, 12 réponses, modèle de courriel, quatre rendez-vous, trois décisions et synthèse cohérente.",
      "es": "Registro completo descargable de 27 filas, 12 borradores, modelo de cita, cuatro solicitudes de agenda, tres decisiones y resumen conciliado."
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
    "scenario": {
      "it": "Un negozio immaginario riceve richieste di assistenza su disponibilità, reso e articolo danneggiato. L’assistente deve rispondere nei limiti delle procedure, senza inventare diritti o rimborsi.",
      "en": "A fictional shop receives availability, return and damage enquiries from existing customers; replies must follow approved policies.",
      "fr": "Une boutique fictive traite trois demandes de clients existants en respectant les procédures.",
      "es": "Una tienda ficticia atiende tres consultas sin inventar derechos ni reembolsos."
    },
    "objective": {
      "it": "Preparare risposte empatiche e operative, assegnare correttamente i casi delicati e mantenere una traccia delle verifiche.",
      "en": "Prepare clear replies, escalate sensitive decisions and preserve a traceable case history.",
      "fr": "Rédiger des réponses utiles, transférer les décisions délicates et suivre chaque dossier.",
      "es": "Redactar respuestas útiles, escalar decisiones sensibles y registrar cada caso."
    },
    "inputs": {
      "it": "Tre ticket fittizi, estratto delle condizioni commerciali non completo, stato degli ordini non verificato e matrice di autorizzazioni esemplificativa.",
      "en": "Three fictional tickets, incomplete terms, unverified stock/order states and an illustrative approval matrix.",
      "fr": "Trois tickets fictifs, conditions incomplètes et matrice d’autorisations.",
      "es": "Tres tickets ficticios, condiciones incompletas y matriz de autorizaciones."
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
        "es": "Consultar normas aprobadas, sin inventar reembolsos."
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
          "it": "Risposta informativa: evita una disponibilità inventata e indica il canale di aggiornamento.",
          "en": "A status reply without inventing stock availability or a date.",
          "fr": "Réponse sans inventer de stock ni de date.",
          "es": "Respuesta sin inventar existencias ni fecha."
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
        "content": "ID CC-103 | Oggetto: segnalazione di articolo danneggiato\nOggetto email: segnalazione ricevuta — verifica in corso\nBuongiorno,\nci dispiace che l'articolo sia arrivato nelle condizioni descritte. Abbiamo registrato la segnalazione e la stiamo inoltrando al referente incaricato della verifica. Per agevolare il controllo, se possibile, può rispondere con una fotografia del danno e il numero d'ordine; non servono ulteriori dati personali.\nNon appena avremo verificato la situazione e le opzioni previste dalle condizioni di acquisto, le invieremo le indicazioni successive. La ringraziamo per la collaborazione.\nREGISTRO: priorità alta; richiesta immagini limitata allo stretto necessario; escalation al responsabile.",
        "explanation": {
          "it": "La risposta mostra empatia, raccoglie solo elementi necessari e non promette una sostituzione anticipata.",
          "en": "The reply is empathetic, minimises data collection and avoids promising an unapproved replacement.",
          "fr": "Réponse empathique, collecte limitée et aucun remplacement promis.",
          "es": "Respuesta empática, datos mínimos y sin prometer sustitución."
        }
      }
    ],
    "qualityChecks": [
      {
        "it": "Nessuna risposta contiene rimborsi o date non autorizzati.",
        "en": "No unsupported refunds or delivery dates.",
        "fr": "Aucun remboursement ou délai inventé.",
        "es": "Sin reembolsos ni fechas inventadas."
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
    "scenario": {
      "it": "Un distributore immaginario deve registrare un ordine per un cliente già acquisito usando un listino approvato, senza sostituirsi al commerciale nelle decisioni su prezzi o conferme.",
      "en": "A fictional distributor needs an existing-customer order recorded against an approved price list without independent price decisions.",
      "fr": "Un distributeur fictif doit vérifier une commande déjà reçue selon les tarifs approuvés.",
      "es": "Un distribuidor ficticio debe registrar un pedido existente sin decidir precios."
    },
    "objective": {
      "it": "Individuare codici errati, controllare moltiplicazioni e mantenere lo stato «da validare» fino alla conferma autorizzata.",
      "en": "Identify invalid product codes, check arithmetic and keep the order pending approval.",
      "fr": "Repérer les références incorrectes, vérifier les montants et conserver la validation.",
      "es": "Detectar códigos incorrectos, comprobar importes y esperar autorización."
    },
    "inputs": {
      "it": "Listino dimostrativo: AR-101 €22,50; AR-205 €68,00; AR-310 €14,00. Ordine di prova: 2 × AR-101; 1 × AR-205; una riga con codice incompleto.",
      "en": "Fictional catalogue: AR-101 €22.50, AR-205 €68.00, AR-310 €14.00; sample order with an incomplete code.",
      "fr": "Tarifs fictifs : AR-101 22,50 €, AR-205 68 €, AR-310 14 € ; une ligne incomplète.",
      "es": "Tarifas ficticias y un pedido con una referencia incompleta."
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
        "es": "Calcular importes sin inventar impuestos y portes."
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
    "scenario": {
      "it": "Uno studio professionale inventato conserva presentazioni, cataloghi e comunicazioni in cartelle con nomi incoerenti e versioni duplicate.",
      "en": "A fictional professional studio has inconsistent folder names and duplicate versions of catalogues, communications and presentations.",
      "fr": "Un cabinet fictif retrouve difficilement ses documents, avec doublons et versions incertaines.",
      "es": "Un despacho ficticio tiene carpetas desordenadas y documentos duplicados."
    },
    "objective": {
      "it": "Definire una struttura semplice per i materiali operativi e ridurre il rischio di usare file non approvati, senza richiedere accesso a dati non necessari.",
      "en": "Create a practical structure, reduce accidental use of outdated files and limit access.",
      "fr": "Structurer les documents, éviter les versions obsolètes et limiter les accès.",
      "es": "Organizar documentos, evitar versiones antiguas y limitar accesos."
    },
    "inputs": {
      "it": "Cartelle di prova con 42 file sintetici, cinque tipologie documentali e tre ruoli: titolare, collaboratore, revisore esterno.",
      "en": "42 entirely synthetic files, five document groups and three fictional access roles.",
      "fr": "42 fichiers fictifs, cinq types de documents et trois rôles d’accès.",
      "es": "42 archivos ficticios, cinco grupos y tres roles."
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
        "content": "CHECKLIST OGNI VENERDÌ\n1. Verificare i file aggiornati nella cartella 02_IN_REVISIONE e identificare quelli in attesa di approvazione.\n2. Controllare che ogni consegna abbia codice progetto, data, numero di versione e stato.\n3. Prima di spostare il file in 03_APPROVATI, verificare l’autorizzazione scritta del responsabile.\n4. Non cancellare le versioni precedenti se esistono vincoli di conservazione concordati; spostarle in archivio controllato.\n5. Controllare che gli accessi temporanei abbiano ancora una motivazione operativa.\n6. Annotare interventi e anomalie in un registro accessibile al titolare.\nESITO DIMOSTRATIVO: 42 file classificati nel modello; un file senza versione da correggere; nessun dato cliente reale trattato.",
        "explanation": {
          "it": "La checklist impedisce che il riordino rimanga un intervento una tantum senza manutenzione.",
          "en": "A repeatable SOP turns initial cleanup into maintainable organisation.",
          "fr": "La procédure rend le classement durable et vérifiable.",
          "es": "El procedimiento permite mantener el orden de forma continua."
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
    "scenario": {
      "it": "Una formatrice immaginaria deve organizzare un webinar per partecipanti già iscritti: inviti, link, materiali, domande frequenti e follow-up informativo.",
      "en": "A fictional trainer needs operational assistance for a webinar with already registered participants, not marketing or recruitment.",
      "fr": "Une formatrice fictive prépare un webinaire pour des participants déjà inscrits, sans recrutement.",
      "es": "Una formadora ficticia organiza un webinar para inscritos existentes, sin captación."
    },
    "objective": {
      "it": "Consegne corrette, comunicazioni puntuali e informazioni coerenti, senza assumere il ruolo di docente o reclutare partecipanti.",
      "en": "Keep logistics clear without teaching, marketing or recruiting attendees.",
      "fr": "Gérer les aspects pratiques sans enseigner ni recruter.",
      "es": "Organizar sin impartir clases ni captar participantes."
    },
    "inputs": {
      "it": "Evento simulato: 12 novembre, ore 17:00–18:30, fuso Europe/Rome; iscritti fittizi già confermati e link dimostrativo non attivo.",
      "en": "Fictional event 12 November 17:00–18:30 Europe/Rome; existing synthetic registrants and a placeholder meeting link.",
      "fr": "Événement fictif le 12 novembre, 17 h–18 h 30, Europe/Rome ; inscrits fictifs.",
      "es": "Evento ficticio el 12 de noviembre, 17:00–18:30, Europe/Rome; inscritos inventados."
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
        "en": "Draft approved-material follow-up without invented certificates.",
        "fr": "Préparer le suivi sans attestation inventée.",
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
        "content": "Oggetto: informazioni pratiche sul webinar del 12 novembre\nBuongiorno,\nti confermiamo che la tua iscrizione al webinar «Comunicazioni professionali più chiare» è registrata. L'incontro dimostrativo si terrà il 12 novembre, dalle 17:00 alle 18:30, ora italiana (Europe/Rome).\nRiceverai il link di accesso nell'email di promemoria, dopo la verifica dell'organizzazione. Ti consigliamo di collegarti dieci minuti prima e di tenere a portata di mano il materiale condiviso.\nSe hai esigenze pratiche relative all'accesso, rispondi a questa email. La segreteria organizzativa ti aiuterà a individuare il referente corretto.\nNOTA: nessun link reale è stato pubblicato in questo esempio; l'evento non è effettivamente previsto.",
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
        "content": "FAQ ORGANIZZATIVA — VERSIONE DI PROVA\nA che ora inizia? Il webinar inizia alle 17:00, ora italiana, e termina alle 18:30.\nDove trovo il link? Il collegamento viene comunicato via email dopo la verifica da parte dell'organizzazione; non utilizzare link ricevuti da fonti non autorizzate.\nDevo installare un programma? Attendi le istruzioni tecniche ufficiali: non sono specificati software o requisiti inventati.\nRiceverò un attestato? L'organizzazione non ne ha previsto il rilascio in questa simulazione.\nPosso ottenere i materiali? I file eventualmente disponibili saranno indicati dall'organizzazione dopo l'approvazione della formatrice.\nA chi scrivo se ho difficoltà? Rispondi alla comunicazione di servizio, senza includere password.",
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
        "it": "Nessuna raccolta di iscritti nuovi, attestati o crediti inventati.",
        "en": "No recruitment or invented certificates.",
        "fr": "Pas de recrutement ni certification inventée.",
        "es": "Sin captación ni certificados inventados."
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
