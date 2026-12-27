import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

describe("Service-led homepage", () => {
  const home = readFileSync("src/pages/Index.tsx", "utf8");
  const about = readFileSync("src/pages/About.tsx", "utf8");
  it("uses the first viewport for professional competencies, not the portrait", () => {
    const hero = home.slice(home.indexOf('<section id="home"'), home.indexOf("SECTION 2: TASKS AND OUTCOMES"));
    expect(hero).not.toContain("<img");
    expect(hero).toContain("home-competencies-title");
    expect(hero).toContain('getLocalizedPath("portfolio", lang)');
    expect(hero).toContain("servicesPath");
    expect(hero).toContain("BookingButton");
    for (const label of ["Traduzioni e localizzazione", "Translation and localisation", "Traduction et localisation", "Traducción y localización"]) expect(hero).toContain(label);
  });
  it("retains a small portrait on the About page", () => {
    expect(about).toContain('src="/noemi-tomassetti.png"');
    expect(about).toContain('width="64"');
    expect(about).toContain('height="64"');
  });
});
