import type { Language } from "./i18n/types";

// Lightweight URL index. Article bodies remain in the lazy-loaded blog chunk.
// A regression test compares every entry with the editorial data.
export const BLOG_ROUTE_SLUGS: Record<Language, Record<string,string>> = {
  "it": {
    "1": "come-organizzare-la-tua-agenda-in-5-step",
    "2": "perche-delegare-e-la-scelta-piu-efficace-per-far-crescere-la-tua-attivita",
    "3": "5-strumenti-gratuiti-utili-per-organizzare-meglio-il-lavoro-con-clienti-e-appuntamenti",
    "4": "gestione-email-come-organizzare-la-posta-in-arrivo-e-riprendere-il-controllo-del-tuo-tempo",
    "5": "supporto-multilingue-come-gestire-richieste-e-comunicazioni-in-inglese-francese-e-spagnolo",
    "6": "organizzare-un-corso-online-la-checklist-operativa-per-non-dimenticare-nulla",
    "7": "come-preparare-la-tua-attivita-per-le-ferie-estive-senza-stress",
    "8": "customer-care-come-migliorare-esperienza-dei-tuoi-clienti-fin-dal-primo-contatto",
    "9": "disdette-ultimo-minuto-come-gestirle-senza-stress",
    "10": "come-organizzare-agenda-libero-professionista",
    "11": "sito-web-o-landing-page",
    "12": "desk-research-ricerche-online-metodo",
    "13": "procedure-operative-standard-sop-delega",
    "14": "collaborazione-remoto-sicurezza-digitale",
    "15": "richieste-clienti-italiani-risposte-scritte",
    "16": "ordini-listini-preventivi-controlli-operativi",
    "17": "clienti-italiani-email-ordine-metodo-operativo",
    "18": "preparare-documenti-per-traduzione"
  },
  "en": {
    "1": "organise-your-calendar-five-steps",
    "2": "delegating-operational-work-safely",
    "3": "free-tools-to-organise-customer-work",
    "4": "email-management-organised-inbox",
    "5": "communicating-with-italian-customers",
    "6": "organising-online-course-checklist",
    "7": "preparing-business-before-holidays",
    "8": "customer-care-clear-first-response",
    "9": "handling-last-minute-cancellations",
    "10": "freelancers-calendar-without-rushing",
    "11": "website-or-landing-page-italian-market",
    "12": "desk-research-verify-summarise-information",
    "13": "sops-back-office-delegation",
    "14": "remote-collaboration-access-data-security",
    "15": "italian-customer-enquiries-written-replies",
    "16": "orders-price-lists-quotations-operational-checks",
    "17": "italian-customer-emails-order-updates-workflow",
    "18": "preparing-documents-for-italian-translation"
  },
  "fr": {
    "1": "organiser-son-agenda-en-cinq-etapes",
    "2": "deleguer-les-taches-operationnelles-sans-perdre-le-controle",
    "3": "cinq-outils-gratuits-organisation-clients-rendez-vous",
    "4": "gestion-des-emails-organiser-sa-messagerie",
    "5": "communiquer-avec-ses-clients-italiens",
    "6": "organiser-un-cours-en-ligne-liste-de-controle",
    "7": "preparer-son-activite-avant-les-vacances",
    "8": "ameliorer-la-relation-client-des-le-premier-message",
    "9": "gerer-les-annulations-de-derniere-minute",
    "10": "agenda-independant-sans-courir-partout",
    "11": "site-web-ou-page-de-destination-italie",
    "12": "recherche-documentaire-verifier-synthetiser",
    "13": "procedures-operationnelles-sop-delegation",
    "14": "collaboration-distance-acces-securite-donnees",
    "15": "demandes-clients-italiens-reponses-ecrites",
    "16": "commandes-tarifs-devis-controles-operationnels",
    "17": "clients-italiens-courriels-commandes-methode",
    "18": "preparer-documents-traduction-italien"
  },
  "es": {
    "1": "organizar-agenda-cinco-pasos",
    "2": "delegar-tareas-operativas-sin-perder-control",
    "3": "cinco-herramientas-gratuitas-organizar-trabajo",
    "4": "organizar-correo-electronico-clientes",
    "5": "comunicacion-con-clientes-italianos-localizacion",
    "6": "organizar-curso-online-lista-control",
    "7": "preparar-negocio-antes-vacaciones",
    "8": "atencion-cliente-desde-primer-mensaje",
    "9": "gestionar-cancelaciones-ultima-hora",
    "10": "agenda-autonomos-sin-ir-con-prisas",
    "11": "sitio-web-o-landing-page-mercado-italiano",
    "12": "investigacion-documental-verificar-fuentes",
    "13": "procedimientos-operativos-sop-delegar",
    "14": "colaboracion-remota-accesos-seguridad",
    "15": "consultas-clientes-italianos-respuestas-escritas",
    "16": "pedidos-tarifas-presupuestos-controles-operativos",
    "17": "clientes-italianos-correos-pedidos-seguimiento",
    "18": "preparar-documentos-traduccion-italiano"
  }
};
export const BLOG_SLUG_ALIASES: Record<string,string> = {
  "il-costo-del-carico-mentale": "come-organizzare-agenda-libero-professionista",
  "the-cost-of-mental-load": "come-organizzare-agenda-libero-professionista",
  "errori-comuni-siti-multilingue": "supporto-multilingue-come-gestire-richieste-e-comunicazioni-in-inglese-francese-e-spagnolo",
  "multilingual-website-mistakes": "supporto-multilingue-come-gestire-richieste-e-comunicazioni-in-inglese-francese-e-spagnolo",
  "guida-pratica-alla-delega": "perche-delegare-e-la-scelta-piu-efficace-per-far-crescere-la-tua-attivita",
  "delegation-playbook-for-solopreneurs": "perche-delegare-e-la-scelta-piu-efficace-per-far-crescere-la-tua-attivita",
  "online-desk-research-best-practices": "desk-research-ricerche-online-metodo",
  "back-office-sops-effective-delegation": "procedure-operative-standard-sop-delega",
  "remote-collaboration-digital-security": "collaborazione-remoto-sicurezza-digitale",
  "gestione-email-disordine-digitale": "gestione-email-come-organizzare-la-posta-in-arrivo-e-riprendere-il-controllo-del-tuo-tempo"
};

export function getBlogIndexPath(lang: Language): string {
  return lang === "it" ? "/blog" : `/${lang}/blog`;
}
export function getBlogPostPath(slug: string,lang: Language): string {
  return `${getBlogIndexPath(lang)}/${slug}`;
}
export function getTranslatedBlogSlug(requested: string,sourceLang: Language,targetLang: Language): string | undefined {
  const alias = BLOG_SLUG_ALIASES[requested] || requested;
  const local = Object.entries(BLOG_ROUTE_SLUGS[sourceLang]).find(([id,slug])=>slug===alias || slug===requested || id===requested);
  const original = local || Object.entries(BLOG_ROUTE_SLUGS.it).find(([,slug])=>slug===alias || slug===requested);
  return original ? BLOG_ROUTE_SLUGS[targetLang][original[0]] : undefined;
}
