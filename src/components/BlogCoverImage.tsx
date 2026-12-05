import { useState } from "react";
import type { Language } from "@/lib/i18n/types";
import { EditorialWorkPreview } from "@/components/EditorialWorkPreview";

interface ArticleImage {
  id: number;
  image: string;
  alt: string;
  title: string;
  category: string;
  excerpt: string;
  photoCredit?: string;
}

interface BlogCoverImageProps {
  post: ArticleImage;
  lang: Language;
  compact?: boolean;
}

/** Original locally hosted cover for each article; accessible editorial fallback on image failure. */
export function BlogCoverImage({ post, lang, compact = false }: BlogCoverImageProps) {
  const [unavailable, setUnavailable] = useState(false);
  if (!post.image || unavailable) {
    return <EditorialWorkPreview
      title={post.title} category={post.category} excerpt={post.excerpt}
      lang={lang} compact={compact}
    />;
  }

  return (
    <figure className={`relative w-full overflow-hidden bg-muted ${compact ? "h-full min-h-40" : "aspect-video"}`}>
      <img
        src={post.image}
        alt={post.alt}
        width={1200}
        height={675}
        loading={compact ? "lazy" : "eager"}
        decoding="async"
        referrerPolicy="no-referrer"
        className="block h-full w-full object-cover"
        onError={() => setUnavailable(true)}
      />
      {!compact && (
        <figcaption className="absolute bottom-0 right-0 bg-background/85 px-3 py-1 text-[11px] text-foreground/80">
          {lang === "it" ? "Immagine illustrativa" : lang === "en" ? "Illustrative image" : lang === "fr" ? "Image d’illustration" : "Imagen ilustrativa"}
          {" · "}{post.photoCredit || "NoeTom"}
        </figcaption>
      )}
    </figure>
  );
}
