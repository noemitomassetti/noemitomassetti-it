import type { Language } from "./i18n/types";
import type { Localised } from "./portfolioDeepTypes";
const titles:Record<string,Localised>={
"inbox-calendar-triage":{it:"Gestione della posta e dell’agenda",en:"Inbox and calendar management",fr:"Gestion des courriels et de l’agenda",es:"Gestión del correo y la agenda"},
"en-it-digital-onboarding":{it:"Localizzazione di un software",en:"Software localisation",fr:"Localisation d’un logiciel",es:"Localización de software"},
"customer-care-escalations":{it:"Gestione delle richieste clienti",en:"Customer enquiry handling",fr:"Gestion des demandes clients",es:"Gestión de consultas de clientes"},
"research-existing-italian-customers":{it:"Confronto di strumenti di assistenza",en:"Customer support tool comparison",fr:"Comparatif des outils d’assistance",es:"Comparativa de herramientas de asistencia"},
"catalogue-price-list-proofreading":{it:"Revisione di catalogo e listino",en:"Catalogue and price list editing",fr:"Révision de catalogue et de tarifs",es:"Revisión de catálogo y tarifas"},
"website-help-page-microcopy":{it:"Pagina web di assistenza",en:"Website help page",fr:"Page d’assistance web",es:"Página web de ayuda"},
"order-entry-price-list":{it:"Gestione degli ordini e dei listini",en:"Order and price list management",fr:"Gestion des commandes et tarifs",es:"Gestión de pedidos y tarifas"},
"shared-drive-version-control":{it:"Organizzazione di un archivio digitale",en:"Digital file organisation",fr:"Organisation des archives numériques",es:"Organización del archivo digital"},
"online-course-secretariat":{it:"Segreteria di un corso online",en:"Online course administration",fr:"Secrétariat d’une formation en ligne",es:"Secretaría de un curso en línea"},
"web-copy-before-after":{it:"Revisione di una pagina servizi",en:"Service page editing",fr:"Révision d’une page de services",es:"Revisión de una página de servicios"},
"digital-tools-request-workflow":{it:"Gestione di richieste e autorizzazioni",en:"Request and approval tracking",fr:"Suivi des demandes et validations",es:"Seguimiento de solicitudes y autorizaciones"},
"commercial-quote-from-approved-pricelist":{it:"Preparazione di un preventivo",en:"Quote preparation",fr:"Préparation d’un devis",es:"Preparación de un presupuesto"},
"international-client-italian-aftercare":{it:"Assistenza postvendita in italiano",en:"Italian-language after-sales support",fr:"Service après-vente en italien",es:"Atención posventa en italiano"},
"course-information-source-audit":{it:"Verifica di informazioni e fonti",en:"Information and source review",fr:"Vérification des informations et sources",es:"Verificación de información y fuentes"},
"existing-client-notice-editing":{it:"Revisione di una comunicazione ai clienti",en:"Customer notice editing",fr:"Révision d’une communication client",es:"Revisión de una comunicación a clientes"},
"existing-customer-multilingual-email-pack":{it:"Email professionali multilingue",en:"Multilingual business emails",fr:"Courriels professionnels multilingues",es:"Correos profesionales multilingües"}
};
export function getPortfolioTitle(id:string,title:Localised,lang:Language){return titles[id]?.[lang]??title[lang];}
// Explicit result-bearing artifact index for each operational work.
export const RESULT_ARTIFACT:Record<string,number>={
"inbox-calendar-triage":0,"customer-care-escalations":0,"order-entry-price-list":0,"shared-drive-version-control":3,"online-course-secretariat":0,"research-existing-italian-customers":2,"web-copy-before-after":2,"catalogue-price-list-proofreading":1,"digital-tools-request-workflow":0,"commercial-quote-from-approved-pricelist":3,"international-client-italian-aftercare":0,"course-information-source-audit":0,"existing-client-notice-editing":1,"website-help-page-microcopy":1,"existing-customer-multilingual-email-pack":0};
export const PROVENANCE:Localised={it:"Raccolta di elaborati indipendenti, non riferiti a incarichi documentati. Nessun materiale riservato è pubblicato.",en:"A collection of independent work samples, not records of documented commissions. No confidential material is published.",fr:"Une sélection de travaux indépendants, non issus de missions documentées. Aucun document confidentiel n’est publié.",es:"Una selección de trabajos independientes, no procedentes de encargos documentados. No se publica material confidencial."};
