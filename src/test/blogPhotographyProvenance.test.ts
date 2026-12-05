import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { BLOG_IMAGE_IDS, getBlogVisual } from "../lib/blogPhotoCatalog";
import { getBlogPosts } from "../lib/blogData";

const LANGUAGES = ["it","en","fr","es"] as const;

describe("Blog photos: one licensed contextual photograph per article", () => {
  it("provides 17 distinct photo URLs, localised alt text, provenance and an image for every article", () => {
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
        expect(post.photoLicense).toBe("Unsplash License");
        expect(post.photoSource).toMatch(/^https:\/\/images\.unsplash\.com\/photo-/);
        expect(post.title.length).toBeGreaterThan(8);
        expect(post.excerpt.length).toBeGreaterThan(20);
      }
    }
    for (let i=1;i<LANGUAGES.length;i++) {
      expect(all[i].map(p=>p.image)).toEqual(all[0].map(p=>p.image));
    }
  });

  it("shows a real contextual image in index, listing and article pages with a clear fallback", () => {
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
    expect(home).toContain('src="/noemi-tomassetti.webp"');
  });
});
