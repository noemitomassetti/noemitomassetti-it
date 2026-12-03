import type { Language } from "./types";

/** Shared server-readable and browser metadata for localisation pages. */
export const ITALIAN_LOCALISATION_META: Record<Language,{title:string;description:string}> = {
  it: {
    title: "Localizzazione in Italiano per Aziende Estere | Noemi Tomassetti",
    description: "Traduzioni tra italiano e inglese, francese o spagnolo, localizzazione e revisione di testi per il mercato italiano, in base alla natura di ogni incarico."
  },
  en: {
    title: "Italian Translation & Localisation Services | Noemi Tomassetti",
    description: "Italian-language localisation, editing and translation between Italian and English, French or Spanish. Scope and language direction are assessed for each project."
  },
  fr: {
    title: "Localisation en Italien pour Entreprises | Noemi Tomassetti",
    description: "Traduction entre l’italien et l’anglais, le français ou l’espagnol, localisation et révision des contenus destinés au public italien."
  },
  es: {
    title: "Traducción y Localización al Italiano | Noemi Tomassetti",
    description: "Traducción entre el italiano y el inglés, francés o español, localización y revisión de contenidos destinados al público italiano."
  }
};
