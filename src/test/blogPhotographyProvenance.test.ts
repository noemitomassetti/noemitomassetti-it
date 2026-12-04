import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { getBlogPosts } from "../lib/blogData";

const LANGUAGES = ["it","en","fr","es"] as const;

describe("Original branded blog visuals, without stock photography", () => {
  it("uses the existing site portrait only for social-sharing metadata", () => {
    for (const lang of LANGUAGES) {
      const posts = getBlogPosts(lang);
      expect(posts).toHaveLength(16);
      expect(new Set(posts.map(post => post.id)).size).toBe(16);
      for (const post of posts) {
        expect(post.image).toBe("/noemi-tomassetti.png");
        expect(post.alt.trim().length).toBeGreaterThan(30);
        expect(post.image).not.toMatch(/unsplash|pexels|filesafe|pixabay|shutterstock/i);
        expect(post.title.length).toBeGreaterThan(8);
        expect(post.excerpt.length).toBeGreaterThan(20);
      }
    }
  });
  it("creates distinct, accessible cover visuals from genuine article text", () => {
    const component = readFileSync("src/components/EditorialWorkPreview.tsx","utf8");
    expect(component).toContain("{title}");
    expect(component).toContain("{excerpt}");
    expect(component).toContain("{category}");
    expect(component).toContain("PREVIEW_LABEL");
    for (const path of ["src/pages/Blog.tsx","src/pages/BlogPost.tsx","src/pages/Index.tsx"]) {
      const page = readFileSync(path,"utf8");
      expect(page).toContain("EditorialWorkPreview");
      expect(page).not.toMatch(/<img[^>]*src=\{(?:post|visible|item)\.image\}/);
    }
    const blog = readFileSync("src/lib/blogData.ts","utf8");
    expect(blog).not.toMatch(/images\.unsplash|vibe\.filesafe\.space|source\.unsplash/i);
  });
  it("keeps the existing portrait in the hero without inventing photo scenes", () => {
    const home = readFileSync("src/pages/Index.tsx","utf8");
    expect(home).toContain('src="/noemi-tomassetti.png"');
    expect(home).not.toContain("unsplash.com");
  });
});
