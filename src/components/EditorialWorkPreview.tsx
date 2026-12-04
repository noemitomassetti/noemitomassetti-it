import { FileText, Languages } from "lucide-react";
import type { Language } from "@/lib/i18n/types";

/**
 * Branded excerpt of an actual article, not stock photography, a fake office
 * photograph or a simulated client commission. The copy comes from the post.
 */
interface EditorialWorkPreviewProps {
  title: string;
  category: string;
  excerpt: string;
  lang: Language;
  compact?: boolean;
}

const PREVIEW_LABEL: Record<Language,string> = {
  it: "Anteprima editoriale",
  en: "Editorial preview",
  fr: "Aperçu éditorial",
  es: "Vista previa editorial",
};

export function EditorialWorkPreview({title, category, excerpt, lang, compact = false}: EditorialWorkPreviewProps) {
  return (
    <div className={`relative overflow-hidden border border-primary/20 bg-[linear-gradient(125deg,hsl(var(--card)),hsl(var(--secondary)/0.55))] ${compact ? "h-full min-h-40" : "min-h-64 md:min-h-72"} p-5 sm:p-6 flex flex-col gap-3`} aria-label={`${PREVIEW_LABEL[lang]}: ${title}`}>
      <div className="flex items-center justify-between gap-3 text-primary/90">
        <span className="text-[10px] sm:text-xs font-semibold tracking-widest uppercase">Noemi Tomassetti</span>
        <span className="flex items-center gap-1 text-[10px] uppercase tracking-wider font-medium">
          <Languages aria-hidden="true" className="w-3.5 h-3.5"/> IT · EN · FR · ES
        </span>
      </div>
      <div className="h-px bg-primary/20" aria-hidden="true"/>
      <div className="flex gap-2 items-center text-xs text-primary/80">
        <FileText aria-hidden="true" className="w-4 h-4 shrink-0"/>
        <span className="font-semibold uppercase tracking-wide">{category}</span>
      </div>
      <div className="flex-1 flex flex-col justify-center">
        <p className={`font-bold text-foreground leading-snug line-clamp-3 ${compact ? "text-base sm:text-lg" : "text-lg sm:text-xl md:text-2xl"}`}>{title}</p>
        <p className={`text-sm leading-relaxed text-foreground/75 mt-3 ${compact ? "line-clamp-2" : "line-clamp-3"}`}>{excerpt}</p>
      </div>
      <div className="h-px bg-primary/20" aria-hidden="true"/>
      <span className="text-[10px] uppercase tracking-widest text-primary/85 font-semibold">{PREVIEW_LABEL[lang]}</span>
    </div>
  );
}
