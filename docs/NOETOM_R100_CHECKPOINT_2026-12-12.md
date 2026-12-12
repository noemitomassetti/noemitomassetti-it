# NoeTom R100 — checkpoint 2026-12-12

## Stato: sviluppo locale sperimentale, NON release operativa

Branch: `noetom-private-tm-recovery`. Sito pubblico e API private di produzione lasciati invariati. Nessun servizio a pagamento attivato. Non usare dati reali dei clienti finché non è completato il collaudo di sicurezza e browser.

### Modifiche della sessione
- `src/components/AutonomousTranslationPanel.tsx`: testo/TXT, editor bilingue, segmentazione, interruzione, evidenze, QA e approvazione, export TXT.
- `src/lib/autonomousTranslation.ts`: recupero da IndexedDB e SQLite, combinazione evidenze, conflitti, due chiamate AI, controlli numeri e placeholder; nessun successo simulato.
- `vite.noetom-local.config.ts`, `noetom-local.html`, `src/noetomLocal.tsx`: ingresso locale dedicato, bind 127.0.0.1:4177, verifica Origin/Host, Ollama su loopback, nessun cloud fallback.
- `src/lib/localOperations.ts`, `src/components/LocalOperationsPanel.tsx`: clienti, progetti, attività, radar scadenze, ore, archivio locale AES-GCM/PBKDF2, esportazione backup cifrato.
- `src/lib/localAssistant.ts`, `src/components/LocalAssistantPanel.tsx`: bozze email, riepiloghi, revisione, customer care con fonti fornite, verbali da testo, Racconta proposte, analisi riferimenti. Nessun accesso automatico agli account o invio.
- `scripts/noetom-corpus.py`: importazione streaming TMX e CSV/TSV, SQLite FTS5, metadati obbligatori, deduplicazione per risorsa, ricerca esatta e candidati fuzzy, query terminologiche, transazione con rollback; non consente DTD/entità. Indice separato dal repository.
- `scripts/test-noetom-corpus.py`, `src/test/noetomAutonomousTranslation.test.ts`, `src/test/noetomLocalOperations.test.ts`: test aggiunti.
- `package.json`: comando dev:noetom; `tsconfig.app.json`: ES2022.Intl.
- Catalogo 50 risorse preesistente conservato, non equivale a 50 corpus installati.

## Risultati realmente eseguiti
Ambiente locale isolato, Node 22.16.0, TypeScript 5.8.3, SQLite 3.46.1.
Compilazione TypeScript strict dei cinque moduli puri riuscita. Copie di sorgenti confrontate con blob GitHub:
- autonomousTranslation.ts: 490003cbef6704ad2f20b12b667bfd2a6a60c94d
- translationMemory.ts: 8eb8276cb5639cd8aa18602ac947f7a2b7e9dc7b
- terminologyImport.ts: 1094b4a7817e0a6f3e70adc2c3a0f6cc72f7a602
- localOperations.ts: c785446e7df77cf892dcaf0f0db110ed196dc631
- localAssistant.ts: 22c38fc7f1f5ce0fe25dcd06bec286c865a3062a
- noetom-corpus.py: f3abc91093e984fc3b0c6d2909831ebd6ed37592

Node test: 23 pass, 0 fail (12 linguistici inclusa fusione indice, 8 operativi/cifratura, 3 assistente). Python unittest: 5 pass, 0 fail. Fixture sintetiche, AI iniettata simulata; nessun modello reale invocato. Non sono stati eseguiti Vitest completo, build Vite completa, test browser, test HTTP del bridge, benchmark su corpus reali, test integrali della sicurezza. Impossibile clonare il repository/installare dipendenze nell'ambiente locale di verifica per mancanza di DNS/accesso rete; GitHub connettore operativo. Archivio storico v3 individuato in Libreria ma materializzazione raw non autorizzata nella precedente sessione.

## Avvio sperimentale sul computer
Usare il branch indicato, Node 22 e dipendenze del progetto installate. Nessuna nuova dipendenza npm aggiunta. Per traduzione/bozze, Ollama locale in esecuzione e modello già installato, con qualità e licenza da verificare. Non configurare endpoint remoto.
PowerShell:
```powershell
$env:NOETOM_OLLAMA_MODEL = "<nome esatto del modello locale installato>"
npm run dev:noetom
```
Aprire http://127.0.0.1:4177/noetom-local.html sullo stesso computer. Non esporre la porta sulla rete o internet. Per indice SQLite serve Python 3 con FTS5. Importare esclusivamente dataset pubblici con diritti verificati; esempio sintattico, non dataset realmente acquisito:
```powershell
python scripts/noetom-corpus.py import --db "$env:USERPROFILE\noetom-public.sqlite" --file "<file TMX UTF-8 senza DTD>" --kind tm --source en --target it --name "<risorsa>" --domain "<settore>" --provenance "<fonte e versione>" --license "<licenza e attribuzione>" --rights-confirmed
python scripts/noetom-corpus.py stats --db "$env:USERPROFILE\noetom-public.sqlite"
$env:NOETOM_TM_DB = "$env:USERPROFILE\noetom-public.sqlite"
npm run dev:noetom
```
Per glossario CSV con intestazioni en,it,fr,es usare --kind term; --delimiter per punto e virgola/tab. I file grandi non sono caricati nel browser. Ricerca fuzzy limitata a candidati FTS, non semantica. Il database deve stare fuori dal repository. Nessun corpus di produzione importato in questa sessione.
Test da eseguire sul clone completo: npm test -- src/test/noetomLanguageResources.test.ts src/test/noetomAutonomousTranslation.test.ts src/test/noetomLocalOperations.test.ts; python scripts/test-noetom-corpus.py; npx tsc -p tsconfig.app.json --noEmit; npm run build. Aggiungere collaudo locale reale su modello, bridge e browser.

## Attività residue e blocchi
- Accesso privato sicuro/produzione, backend con autorizzazioni reali, tenant isolation, ripristino backup, sincronizzazione, audit e sicurezza: da completare; non riabilitare le API pubbliche private.
- Archivio cifrato locale: base implementata, test crypto in Node; test browser/persistenza, restore, concorrenza multi-tab, gestione completa dati: da collaudare/completare. Non usare dati reali prima del collaudo.
- CAT/TMS: pipeline base TXT e RAG implementata, AI reale e UI non collaudate. Mancano DOCX/XLSX/PPTX/PDF/OCR/XLIFF e formattazione, editing avanzato, allineamento documentale, QA avanzato, memorie incrementali private isolate, benchmark professionale 12 direzioni.
- Risorse: 50 voci catalogate, nessuna nuova banca dati effettiva scaricata/importata in questa sessione. Verifiche licenze, dataset per coppia, conversioni, download, importazione reale, benchmark volumi e qualità, indicizzazione semantica e aggiornamenti: aperti.
- CRM/attività/ore/Radar: primo nucleo locale, senza calendario esterno, notifiche, preventivi, pagamenti, workflow TMS completo, gestione collaboratori.
- Assistente: 7 modalità di bozza su input manuale, non multiagente autonomo. Racconta non salva direttamente attività. Mancano orchestrazione, code persistenti, strumenti con autorizzazioni, documenti, OCR, data entry, trascrizione, ricerca web, report.
- Gmail/Calendar/Drive/Outlook e Digital Concierge/sito: integrazioni reali non implementate/collaudate nella sessione. Nessuna comunicazione inviata.
- UX: ambiente locale in italiano, risultati AI selezionabili IT/EN/FR/ES. Interfaccia multilingue completa, PWA, accessibilità e responsive da collaudare.
- Commercializzazione: non pronta. Nessuna pubblicazione o attivazione costi. Licenze, GDPR/AI Act, account multipli, sistemi abbonamenti e SLA da completare.

Non attribuire percentuale complessiva: la checklist R100 non è stata completata. Nessun rilascio o equivalenza ai CAT tool professionali dichiarabile.
