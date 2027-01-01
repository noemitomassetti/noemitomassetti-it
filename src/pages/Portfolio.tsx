import { useLocation } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { PortfolioDeepShowcase } from "@/components/PortfolioDeepShowcase";
import { useSEO } from "@/hooks/useSEO";
import { getLanguageFromPath } from "@/lib/i18n/routes";
export default function Portfolio() {
 const lang=getLanguageFromPath(useLocation().pathname);
 const title=({it:"Portfolio professionale",en:"Professional portfolio",fr:"Portfolio professionnel",es:"Portfolio profesional"})[lang];
 const description=({it:"Una selezione di lavori che illustra le mie competenze e il mio metodo di lavoro.",en:"Selected work illustrating my skills and approach.",fr:"Une sélection de travaux illustrant mes compétences et ma méthode de travail.",es:"Una selección de trabajos que refleja mis competencias y mi método de trabajo."})[lang];
 useSEO({noindex:true,title:title+" | Noemi Tomassetti",description,pageKey:"portfolio",currentLang:lang,ogLocale:({it:"it_IT",en:"en_GB",fr:"fr_FR",es:"es_ES"})[lang]});
 return <Layout lang={lang}><section className="container max-w-6xl mx-auto px-4 pt-8 md:pt-12"><h1 className="text-3xl md:text-5xl font-semibold text-primary">{title}</h1><p className="mt-2 text-muted-foreground">{description}</p></section><PortfolioDeepShowcase lang={lang}/></Layout>;
}
