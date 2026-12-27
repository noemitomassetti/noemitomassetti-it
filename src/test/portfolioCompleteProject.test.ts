import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { OPERATIONAL_DEEP_CASES } from "../lib/portfolioDeepCatalog";

describe("Complete operational portfolio project", () => {
  it("reconciles all requests with the 12 complete drafts and CSV", () => {
    const item = OPERATIONAL_DEEP_CASES.find(x => x.id === "inbox-calendar-triage")!;
    expect(item.artifacts).toHaveLength(5);
    const register = item.artifacts[0];
    const rows = register.table!.rows;
    expect(rows).toHaveLength(27);
    expect(new Set(rows.map(row => row[0])).size).toBe(27);
    expect(rows.every(row => row.length === register.table!.headers.length && row.every(Boolean))).toBe(true);
    for (const [category, count] of Object.entries({ Risposta: 12, Informazione: 8, Appuntamento: 4, Decisione: 3 })) {
      expect(rows.filter(row => row[2] === category)).toHaveLength(count);
    }
    const ids = [...item.artifacts[1].content.matchAll(/^E-(\d{3}) — Oggetto:/gm)].map(match => "E-" + match[1]);
    expect(ids).toEqual(rows.filter(row => row[2] === "Risposta").map(row => row[0]));
    const csv = readFileSync("public" + register.downloadUrl, "utf8").replace(/^\uFEFF/, "").trimEnd().split(/\r?\n/);
    expect(csv).toHaveLength(rows.length + 1);
    expect(csv.slice(1).map(line => line.split(";")[0])).toEqual(rows.map(row => '"' + row[0] + '"'));
    expect(item.artifacts[4].content).toContain("invii effettivi 0");
  });
});
