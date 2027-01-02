import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { PortfolioDeepShowcase } from "../components/PortfolioDeepShowcase";
import { TRANSLATION_DEEP_CASES } from "../lib/portfolioDeepCatalog";

afterEach(() => cleanup());
const mount = (lang: "it" | "en" = "it") =>
  render(<MemoryRouter><PortfolioDeepShowcase lang={lang} /></MemoryRouter>);
const cards = () => within(document.getElementById("dossier-results")!).queryAllByRole("article");
const search = () => screen.getByRole("searchbox", {name:"Cerca un elaborato"});
const count = () => Number(screen.getByRole("status").textContent?.match(/:\s*(\d+)\s*\//)?.[1]);

describe("Deep portfolio user experience — three approved service areas", () => {
  it("shows a compact featured selection and exposes the larger catalogue", () => {
    mount();
    const featured=cards().length;
    expect(featured).toBeGreaterThanOrEqual(3);
    expect(count()).toBe(featured);
    fireEvent.click(screen.getByRole("button",{name:"Mostra tutti gli elaborati"}));
    expect(cards().length).toBeGreaterThan(featured);
    expect(count()).toBe(cards().length);
    expect(screen.getByRole("button",{name:"Torna alla selezione"})).toHaveAttribute("aria-expanded","true");
  });
  it("filters by all three areas and by document/dossier type with accessible feedback",()=>{
    mount();
    for(const name of ["Servizi linguistici","Segreteria da remoto e back office","Customer care ed e-commerce"]){
      const button=screen.getByRole("button",{name:new RegExp("^"+name)});
      fireEvent.click(button);
      expect(button).toHaveAttribute("aria-pressed","true");
      expect(cards().length).toBeGreaterThan(0);
      expect(count()).toBe(cards().length);
    }
    fireEvent.click(screen.getByRole("button",{name:"Azzera filtri"}));
    fireEvent.click(screen.getByRole("button",{name:"Documenti"}));
    expect(cards().length).toBeGreaterThan(0);
    for(const card of cards()) expect(within(card).getByRole("link").getAttribute("href")).not.toContain("/dossier/");
  });
  it("supports case-insensitive search, empty results and restores featured work when cleared",()=>{
    mount();
    const featured=cards().length;
    fireEvent.change(search(),{target:{value:"ONBOARDING SOFTWARE"}});
    expect(cards().length).toBeGreaterThan(0);
    fireEvent.change(search(),{target:{value:"xyz-never-a-service"}});
    expect(count()).toBe(0);
    expect(screen.getByText(/Nessun elaborato corrisponde/)).toBeInTheDocument();
    fireEvent.change(search(),{target:{value:""}});
    expect(cards().length).toBe(featured);
  });
  it("searches actual source and target content and keeps opposite directions distinct",()=>{
    mount();
    fireEvent.click(screen.getByRole("button",{name:"Dossier approfonditi"}));
    fireEvent.change(search(),{target:{value:"riassortimento"}});
    expect(cards().length).toBeGreaterThan(0);
    fireEvent.change(search(),{target:{value:"IT → EN"}});
    expect(cards().length).toBe(TRANSLATION_DEEP_CASES.filter(x=>x.direction==="IT-EN").length);
    for(const card of cards()) expect(card).toHaveTextContent("IT → EN");
    fireEvent.change(search(),{target:{value:"EN → IT"}});
    expect(cards().length).toBe(TRANSLATION_DEEP_CASES.filter(x=>x.direction==="EN-IT").length);
    for(const card of cards()) expect(card).toHaveTextContent("EN → IT");
    fireEvent.change(search(),{target:{value:"fieltro reciclado"}});
    expect(cards().length).toBeGreaterThan(0);
  });
  it("shows authentic excerpts and all six language direction controls",()=>{
    mount();
    expect(screen.getAllByText("Anteprima dell’elaborato").length).toBe(cards().length);
    const select=screen.getByRole("combobox",{name:"Direzione di traduzione"});
    for(const dir of ["EN → IT","FR → IT","ES → IT","IT → EN","IT → FR","IT → ES"]) {
      expect(within(select).getByRole("option",{name:dir})).toBeInTheDocument();
    }
  });
  it("labels independent work and provides distinct accessible link names",()=>{
    mount("en");
    expect(screen.getByRole("heading",{name:"Explore work by service"})).toBeInTheDocument();
    expect(screen.getByText(/not records of documented commissions/)).toBeInTheDocument();
    const labels=cards().map(card=>within(card).getByRole("link").getAttribute("aria-label"));
    expect(labels.length).toBeGreaterThanOrEqual(3);
    expect(new Set(labels).size).toBe(labels.length);
  });
});
