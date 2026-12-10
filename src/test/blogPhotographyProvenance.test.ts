import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { BLOG_IMAGE_IDS, getBlogVisual } from "../lib/blogPhotoCatalog";
import { getBlogPosts } from "../lib/blogData";

const LANGUAGES = ["it","en","fr","es"] as const;

describe("Blog covers: original locally hosted digital-workspace visuals", () => {
  it("provides 17 distinct NoeTom image URLs and localised alt text for every article", () => {
    expect(BLOG_IMAGE_IDS).toHaveLength(17);
    const all = LANGUAGES.map(lang => getBlogPosts(lang));
    for (const [i,lang] of LANGUAGES.entries()) {
      expect(all[i]).toHaveLength(17);
      expect(new Set(all[i].map(post => post.id)).size).toBe(17);
      expect(new Set(all[i].map(post => post.image)).size).toBe(17);
      for (const post of all[i]) {
        const visual = getBlogVisual(post.id,lang);
        expect(post.image).toBe(visual.src);
        expect(post.alt).toBe(visual.alt);
        expect(post.alt.length).toBeGreaterThan(35);
        expect(post.photoLicense).toBe("Original NoeTom visual");
        expect(post.photoSource.startsWith("/blog/covers/articolo-")).toBe(true);
        expect(post.photoSource.endsWith(".webp")).toBe(true);
        expect(post.title.length).toBeGreaterThan(8);
        expect(post.excerpt.length).toBeGreaterThan(20);
      }
    }
    for (let i=1;i<LANGUAGES.length;i++) {
      expect(all[i].map(p=>p.image)).toEqual(all[0].map(p=>p.image));
    }
  });

  it("serves 17 real WebP image files rather than missing placeholders", () => {
    for (const id of BLOG_IMAGE_IDS) {
      const image = readFileSync(`public/blog/covers/articolo-${String(id).padStart(2, "0")}.webp`);
      expect(image.length).toBeGreaterThan(7000);
      expect(image.subarray(0, 4).toString("ascii")).toBe("RIFF");
      expect(image.subarray(8, 12).toString("ascii")).toBe("WEBP");
    }
  });

  it("shows topic-specific local visuals in listing and article pages with an accessible fallback", () => {
    const component = readFileSync("src/components/BlogCoverImage.tsx","utf8");
    expect(component).toContain("<img");
    expect(component).toContain("onError");
    expect(component).toContain("EditorialWorkPreview");
    const build = readFileSync("scripts/build-portfolio-social-pages.ts","utf8");
    expect(build).toContain('"BlogPosting",LANGS,post.image');
    for (const path of ["src/pages/Blog.tsx","src/pages/BlogPost.tsx","src/pages/Index.tsx"]) {
      const source = readFileSync(path,"utf8");
      expect(source).toContain("<BlogCoverImage");
    }
  });

  it("uses the approved professional portrait on the homepage", () => {
    const home = readFileSync("src/pages/Index.tsx","utf8");
    expect(home).toContain('src="/noemi-home-ritratto-originale-2026-12-10.webp"');
  });
});
