import type { Language } from "./i18n/types";

/** Original NoeTom blog cover artwork. Six approved digital-workspace images
 * plus eleven topic-specific reframed compositions. All stored locally;
 * no stock imagery, third-party CDN or external hotlinking.
 * The same visual accompanies all four language versions of each article.
 */
const PHOTOS: Record<number, {photo: string; alt: Record<Language,string>}> = {
  17: { photo: "/blog/covers/articolo-17.webp", alt: { it: "Fotografia illustrativa: scrivania con portatile, agenda, penna e appunti per pianificare i follow-up professionali", en: "Illustrative photograph: laptop, notebook and pen on a desk for planning professional follow-ups", fr: "Photographie d’illustration : ordinateur portable, agenda et stylo pour organiser les relances professionnelles", es: "Fotografía ilustrativa: portátil, agenda y bolígrafo para organizar seguimientos profesionales" } },
  11: { photo: "/blog/covers/articolo-11.webp", alt: { it: "Fotografia illustrativa: sito web e contenuti digitali", en: "Illustrative photograph: website design and digital content", fr: "Photographie d’illustration : site web et contenus numériques", es: "Fotografía ilustrativa: sitio web y contenidos digitales" } },
  1: { photo: "/blog/covers/articolo-01.webp", alt: { it: "Fotografia illustrativa: agenda e organizzazione degli appuntamenti", en: "Illustrative photograph: calendar and appointment planning", fr: "Photographie d’illustration : agenda et planification des rendez-vous", es: "Fotografía ilustrativa: agenda y planificación de citas" } },
  2: { photo: "/blog/covers/articolo-02.webp", alt: { it: "Fotografia illustrativa: collaborazione e delega delle attività", en: "Illustrative photograph: collaboration and delegation of tasks", fr: "Photographie d’illustration : collaboration et délégation des tâches", es: "Fotografía ilustrativa: colaboración y delegación de tareas" } },
  3: { photo: "/blog/covers/articolo-03.webp", alt: { it: "Fotografia illustrativa: strumenti digitali per il lavoro", en: "Illustrative photograph: digital tools for professional work", fr: "Photographie d’illustration : outils numériques de travail", es: "Fotografía ilustrativa: herramientas digitales de trabajo" } },
  4: { photo: "/blog/covers/articolo-04.webp", alt: { it: "Fotografia illustrativa: gestione della posta elettronica", en: "Illustrative photograph: email organisation", fr: "Photographie d’illustration : gestion des courriels", es: "Fotografía ilustrativa: organización del correo electrónico" } },
  5: { photo: "/blog/covers/articolo-05.webp", alt: { it: "Fotografia illustrativa: scrittura e comunicazione multilingue", en: "Illustrative photograph: multilingual written communication", fr: "Photographie d’illustration : communication écrite multilingue", es: "Fotografía ilustrativa: comunicación escrita multilingüe" } },
  6: { photo: "/blog/covers/articolo-06.webp", alt: { it: "Fotografia illustrativa: organizzazione di un corso online", en: "Illustrative photograph: online course organisation", fr: "Photographie d’illustration : organisation d'une formation en ligne", es: "Fotografía ilustrativa: organización de un curso en línea" } },
  7: { photo: "/blog/covers/articolo-07.webp", alt: { it: "Fotografia illustrativa: pianificazione e continuità del lavoro prima delle ferie", en: "Illustrative photograph: work planning ahead of holidays", fr: "Photographie d’illustration : planification du travail avant les congés", es: "Fotografía ilustrativa: planificación del trabajo antes de las vacaciones" } },
  8: { photo: "/blog/covers/articolo-08.webp", alt: { it: "Fotografia illustrativa: assistenza clienti e comunicazioni professionali", en: "Illustrative photograph: customer support and professional communication", fr: "Photographie d’illustration : relation client et communication professionnelle", es: "Fotografía ilustrativa: atención al cliente y comunicación profesional" } },
  9: { photo: "/blog/covers/articolo-09.webp", alt: { it: "Fotografia illustrativa: cambi di appuntamento e conferme", en: "Illustrative photograph: appointment changes and confirmations", fr: "Photographie d’illustration : changements et confirmations de rendez-vous", es: "Fotografía ilustrativa: cambios y confirmaciones de citas" } },
  10: { photo: "/blog/covers/articolo-10.webp", alt: { it: "Fotografia illustrativa: gestione sostenibile dell'agenda professionale", en: "Illustrative photograph: sustainable professional scheduling", fr: "Photographie d’illustration : gestion durable de l'agenda professionnel", es: "Fotografía ilustrativa: gestión sostenible de la agenda profesional" } },
  12: { photo: "/blog/covers/articolo-12.webp", alt: { it: "Fotografia illustrativa: ricerca online e analisi delle fonti", en: "Illustrative photograph: online research and source evaluation", fr: "Photographie d’illustration : recherche en ligne et vérification des sources", es: "Fotografía ilustrativa: investigación en línea y verificación de fuentes" } },
  13: { photo: "/blog/covers/articolo-13.webp", alt: { it: "Fotografia illustrativa: procedure operative e documentazione del lavoro", en: "Illustrative photograph: operational procedures and work documentation", fr: "Photographie d’illustration : procédures et documentation du travail", es: "Fotografía ilustrativa: procedimientos y documentación del trabajo" } },
  14: { photo: "/blog/covers/articolo-14.webp", alt: { it: "Fotografia illustrativa: collaborazione a distanza e protezione dei documenti", en: "Illustrative photograph: remote collaboration and document security", fr: "Photographie d’illustration : travail à distance et protection des documents", es: "Fotografía ilustrativa: colaboración remota y seguridad documental" } },
  15: { photo: "/blog/covers/articolo-15.webp", alt: { it: "Fotografia illustrativa: risposte scritte ai clienti italiani", en: "Illustrative photograph: written replies to Italian customers", fr: "Photographie d’illustration : réponses écrites aux clients italiens", es: "Fotografía ilustrativa: respuestas escritas a clientes italianos" } },
  16: { photo: "/blog/covers/articolo-16.webp", alt: { it: "Fotografia illustrativa: controllo di ordini, listini e preventivi", en: "Illustrative photograph: review of orders, price lists and quotations", fr: "Photographie d’illustration : suivi des commandes, tarifs et devis", es: "Fotografía ilustrativa: revisión de pedidos, tarifas y presupuestos" } },
};

export const BLOG_IMAGE_IDS = Object.keys(PHOTOS).map(Number);

export function getBlogVisual(articleId: number, language: Language) {
  const visual = PHOTOS[articleId];
  if (!visual) throw new Error(`Missing editorial photo for article ${articleId}`);
  const rawUrl = visual.photo;
  return {
    src: rawUrl,
    alt: visual.alt[language],
    source: rawUrl,
    credit: "NoeTom",
    license: "Original NoeTom visual",
  };
}
