import type { Localised } from "./portfolioDeepTypes";

export type OperationalCaseCategory = "backoffice" | "research" | "writing" | "web";

export interface OperationalArtifact {
  title: Localised;
  /** Work sample can be in Italian or another displayed language. */
  language?: "it" | "en" | "fr" | "es";
  /** Demonstration deliverable, always labelled as fictional. */
  content: string;
  explanation: Localised;
}

export interface OperationalDeepCase {
  id: string;
  category: OperationalCaseCategory;
  title: Localised;
  service: Localised;
  scenario: Localised;
  objective: Localised;
  inputs: Localised;
  workflow: Localised[];
  artifacts: OperationalArtifact[];
  qualityChecks: Localised[];
  limits: Localised;
  handoff: Localised;
}

/** Not a client testimonial or real project. No customer records are disclosed. */
export const OPERATIONAL_NOTICE: Localised = {
  "it": "Elaborato professionale indipendente. I dati di prova illustrano il metodo e non provengono da un incarico documentato. Non sono pubblicati materiali riservati.",
  "en": "Independent professional work sample. Test data illustrate the method; they are not records of a documented commission. No confidential materials are published.",
  "fr": "Document professionnel indépendant. Les données de test illustrent la méthode et ne proviennent pas d’une mission documentée. Aucun document confidentiel n’est publié.",
  "es": "Trabajo profesional independiente. Los datos de prueba ilustran el método y no proceden de un encargo documentado. No se publican materiales confidenciales."
};
