# NoeTom — Revisione editoriale quadrilingue del sito e del portfolio
**Data:** 4 dicembre 2026  
**Ambiente:** ramo di revisione `chatgpt/noetom-portfolio-multilingual-copyedit-2026-12-04`  
**Produzione:** non modificata

## Ambito esaminato

- **71 dossier completi del portfolio:** 42 casi operativi, 29 esempi di traduzione con testo di partenza e testo di arrivo.
- **18 schede storiche del portfolio** e **22 documenti dimostrativi integrali**, pubblicati tramite 88 pagine localizzate.
- **17 contenuti blog per lingua** (16 pubblicati e una bozza): italiano, inglese, francese e spagnolo.
- **Quattro dizionari editoriali principali** per titoli, servizi, home, navigazione e contatti.
- Controlli automatici su **179 oggetti di contenuto**, **7.899 campi testuali** e ulteriori **1.573 stringhe** dei dizionari principali. I numeri indicano una copertura di screening tecnico, **non** una certificazione di lettura umana parola per parola.

## Errori e incoerenze corretti

1. **Ruolo e genere della protagonista:** nei dossier `digital-tools-request-workflow` e `inbox-handover-cover-full` una professionista era chiamata «il titolare» in sezioni o documenti successivi. Uniformati gli articoli e le preposizioni a «la titolare», «alla titolare», «della titolare» e i titoli relativi, senza alterare dati o decisioni.
2. **Formulazioni innaturali degli scenari:** ripuliti **15 scenari in tutte e quattro le lingue (60 testi)**, sostituendo incipit ridondanti quali «una consulente descritta nel caso dimostrativo», *an illustrative consultant*, *une boutique illustrative*, *una tienda de ejemplo*. La natura dimostrativa resta indicata nei disclaimer dedicati.
3. **Coerenza informativa fra lingue:** riscritte **14 introduzioni localizzate aggiuntive** relative a organizzazione dei webinar, gestione degli archivi, copy dei servizi e flussi di richieste. Allineati partecipanti già iscritti, finalità del servizio, documenti, responsabilità e natura delle richieste.
4. **Spagnolo:** corretta una frase contraddittoria sui diritti di reso e rimborso; reso più naturale il riferimento ai partecipanti già iscritti a un seminario web.
5. **Italiano:** eliminata la ripetizione «Caso dimostrativo dimostrativo» in un dossier di traduzione.
6. **Inglese, francese e spagnolo:** affinati i riferimenti ai dati ipotetici nella relazione ambientale, mantenendo corrispondenza tra originale e traduzione, tutti i valori e le unità di misura.
7. **Assistente FAQ in francese:** sostituita l'espressione «données fictives» con «données de démonstration», in linea con l'identità editoriale del portfolio.

## Correzioni volutamente **non** applicate

- «Chers chers clients» è parte dell'originale volutamente scorretto, etichettato **AVANT — BROUILLON À RÉVISER**. Correggerlo distruggerebbe il confronto prima/dopo.
- «TITOLARE» come titolo di sezione seguito da «Titolare:» su una riga nuova non costituisce una duplicazione editoriale.
- «Fallito ad autenticare…» è un esempio di traduzione letterale da correggere, non il testo professionale proposto come versione definitiva.

## Verifiche tecniche e limiti

- Invariati **71 dossier** e relative quattro versioni consultabili (284 pagine); mantenuti **64 articoli**, **88 pagine documentali** e la sitemap completa di **480 URL**.
- Aggiunti test di regressione per l'identità della professionista, la naturalezza degli scenari e le ripetizioni accidentali. Tutti i test vanno rieseguiti sul commit finale e consultati nei risultati GitHub Actions.
- La revisione distingue **controllo editoriale mirato** e **screening completo automatizzato**. Non sarebbe corretto dichiarare una certificazione linguistica umana integrale di ogni testo senza un'ulteriore lettura specialistica madrelingua per inglese, francese e spagnolo.
- La verifica della consegna di una email reale dal modulo contatti è distinta dal collaudo con risposte simulate del provider.
- Il sito pubblico non deve essere sostituito fino alla conclusione della verifica e all'autorizzazione alla pubblicazione.

**Regola editoriale per modifiche future:** ogni nuovo esempio deve mantenere invariati persona, ruolo, genere, data, numeri, importi, autorizzazioni e documenti in tutti i passaggi; le quattro versioni devono essere idiomatiche, non soltanto traduzioni letterali; le bozze volutamente scorrette vanno etichettate e conservate per il confronto.
