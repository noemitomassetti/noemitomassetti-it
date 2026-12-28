import type { Language } from "./i18n/types";

export type Localised<T = string> = Record<Language, T>;

export interface TerminologyChoice {
  source: string;
  target: string;
  explanation: Localised;
}

export type PublicTranslationDirection = "EN-IT" | "FR-IT" | "ES-IT" | "IT-EN" | "IT-FR" | "IT-ES";

export interface TranslationDeepCase {
  id: string;
  direction: PublicTranslationDirection;
  domain: Localised;
  title: Localised;
  context: Localised;
  source: string[];
  target: string[];
  terminology: TerminologyChoice[];
  method: Localised;
  review: Localised;
  output: Localised;
}

/** Demonstrations only: all companies, products, dates and correspondence are invented. */
export const TRANSLATION_SAMPLE_NOTICE: Localised = {
  "it": "Elaborato professionale indipendente. I dati di prova illustrano il metodo e non provengono da un incarico documentato. Non sono pubblicati materiali riservati.",
  "en": "Independent professional work sample. Test data illustrate the method; they are not records of a documented commission. No confidential materials are published.",
  "fr": "Document professionnel indépendant. Les données de test illustrent la méthode et ne proviennent pas d’une mission documentée. Aucun document confidentiel n’est publié.",
  "es": "Trabajo profesional independiente. Los datos de prueba ilustran el método y no proceden de un encargo documentado. No se publican materiales confidenciales."
};

export const DIRECTION_LABELS: Record<PublicTranslationDirection, string> = {
  "EN-IT": "EN → IT", "FR-IT": "FR → IT", "ES-IT": "ES → IT",
  "IT-EN": "IT → EN", "IT-FR": "IT → FR", "IT-ES": "IT → ES"
};
