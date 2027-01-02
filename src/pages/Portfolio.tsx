import { useLocation } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { PortfolioDeepShowcase } from "@/components/PortfolioDeepShowcase";
import { useSEO } from "@/hooks/useSEO";
import { getLanguageFromPath } from "@/lib/i18n/routes";
export default function Portfolio() {
 const lang=getLanguageFromPath(useLocation().pathname);
 const title=({it:"Portfolio professionale",en:"Professional portfolio",fr:"Portfolio professionnel",es:"Portfolio profesional"})[lang];
 const description=({it:"Elaborati indipendenti ed esempi dimostrativi per conoscere il mio metodo di lavoro. I dossier utilizzano dati fittizi o di prova, non incarichi documentati.",en:"Independent work and demonstration samples illustrating my approach. Dossiers use fictional data or test data, not documented client commissions.",fr:"Travaux indépendants et exemples de mise en situation illustrant ma méthode. Les dossiers utilisent des données fictives ou de test, et non des missions documentées.",es:"Trabajos independientes y ejemplos demostrativos que ilustran mi método. Los dosieres utilizan datos ficticios o de prueba, no encargos documentados."})[lang];
 useSEO({noindex:true,title:title+" | Noemi Tomassetti",description,pageKey:"portfolio",currentLang:lang,ogLocale:({it:"it_IT",en:"en_GB",fr:"fr_FR",es:"es_ES"})[lang]});
 return <Layout lang={lang}><section className="container max-w-6xl mx-auto px-4 pt-8 md:pt-12"><h1 className="text-3xl md:text-5xl font-semibold text-primary">{title}</h1><p className="mt-2 text-muted-foreground">{description}</p></section><PortfolioDeepShowcase lang={lang}/></Layout>;
}
