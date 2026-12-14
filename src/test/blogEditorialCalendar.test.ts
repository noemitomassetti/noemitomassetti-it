import { describe, expect, it } from "vitest";
import { getBlogPosts, italianEditorialToday, isBlogPostPublic } from "../lib/blogData";

const langs = ["it", "en", "fr", "es"];
const planned: [number, string][] = [
  [11, "2026-08-31"],
  [12, "2026-09-14"],
  [13, "2026-09-28"],
  [14, "2026-10-12"],
  [15, "2026-10-26"],
  [16, "2026-11-09"],
  [17, "2026-11-23"],
];

describe("NoeTom editorial calendar and visibility", () => {
  it("uses the same fortnightly dates in all four languages", () => {
    for (const lang of langs) {
      const byId = new Map(getBlogPosts(lang).map(post => [post.id, post]));
      for (const [id, iso] of planned) {
        expect(byId.get(id)?.dateISO).toBe(iso);
      }
    }
    const dates = planned.map(([, iso]) => new Date(iso + "T12:00:00Z").getTime());
    for (let i = 1; i < dates.length; i++) {
      expect((dates[i] - dates[i-1]) / 86400000).toBe(14);
    }
  });

  it("never exposes unfinished drafts or articles dated in the future", () => {
    const now = new Date("2026-12-14T12:00:00Z");
    for (const lang of langs) {
      const all = getBlogPosts(lang);
      const visible = all.filter(post => isBlogPostPublic(post, now));
      expect(visible).toHaveLength(16);
      expect(visible.some(post => post.id === 6)).toBe(false);
      expect(isBlogPostPublic({ published: true, dateISO: "2099-01-01" }, now)).toBe(false);
      expect(isBlogPostPublic({ published: false, dateISO: "2026-04-06" }, now)).toBe(false);
    }
  });

  it("evaluates publication days in Rome, regardless of visitor time zone", () => {
    expect(italianEditorialToday(new Date("2026-09-13T22:30:00Z"))).toBe("2026-09-14");
    expect(isBlogPostPublic({published: true, dateISO: "2026-09-14"}, new Date("2026-09-13T22:30:00Z"))).toBe(true);
  });

  it("uses a separate locally stored image for every article", () => {
    const posts = getBlogPosts("it");
    const images = posts.map(post => post.image);
    expect(new Set(images).size).toBe(posts.length);
    for (const post of posts) {
      expect(post.image).toBe(`/blog/covers/articolo-${String(post.id).padStart(2, "0")}.webp`);
    }
  });
});
