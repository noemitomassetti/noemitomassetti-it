import type { Language } from "./types";

/** Shared server-readable and browser metadata for localisation pages. */
export const ITALIAN_LOCALISATION_META: Record<Language,{title:string;description:string}> = {
  it: {
    title: "Localizzazione in Italiano per Aziende Estere | Noemi Tomassetti",
    description: "Traduzioni italiano-inglese, francese e spagnolo, localizzazione di siti web ed e-commerce, revisione linguistica e adattamento culturale per il mercato italiano."
  },
  en: {
    title: "Italian Translation & Localisation Services | Noemi Tomassetti",
    description: "Native Italian translation, website and e-commerce localization, proofreading and cultural adaptation for Italy. English, French and Spanish language services."
  },
  fr: {
    title: "Localisation en Italien pour Entreprises | Noemi Tomassetti",
    description: "Traduction vers et depuis l’italien, localisation de sites web et e-commerce, relecture et adaptation culturelle pour le marché italien. Anglais, français, espagnol."
  },
  es: {
    title: "Traducción y Localización al Italiano | Noemi Tomassetti",
    description: "Traducción desde y hacia el italiano, localización web y de comercio electrónico, revisión lingüística y adaptación cultural. Inglés, francés y español."
  }
};
