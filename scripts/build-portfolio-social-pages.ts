/**
 * Generate HTML with server-visible Open Graph metadata for the four portfolio
 * hubs and all deep dossiers. React still renders the interactive client app.
 * All work samples are original demonstrations, clearly distinguished from client commissions.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { DEEP_PORTFOLIO_ITEMS, getDeepPortfolioPath } from "../src/lib/portfolioDeepCatalog";
import { ROUTES } from "../src/lib/i18n/routes";
import { itLocale } from "../src/lib/i18n/locales/it";
import { enLocale } from "../src/lib/i18n/locales/en";
import { frLocale } from "../src/lib/i18n/locales/fr";
import { esLocale } from "../src/lib/i18n/locales/es";
import { ITALIAN_LOCALISATION_META } from "../src/lib/i18n/italianLocalisationMeta";
import { getBlogPosts, getBlogIndexPath, getBlogPostPath } from "../src/lib/blogData";
import { alignLegacyBlogCopy } from "../src/lib/blogEditorialOverrides";
import { PORTFOLIO_DOCUMENTS } from "../src/lib/portfolioData";
import { getPortfolioDocumentPath } from "../src/lib/portfolioDocumentPaths";

type Language = "it" | "en" | "fr" | "es";
const LANGS: Language[] = ["it", "en", "fr", "es"];
const DICTS = {it:itLocale,en:enLocale,fr:frLocale,es:esLocale};
const PAGE_META = [
  ["home","homeTitle","homeDesc"],
  ["services","servicesTitle","servicesDesc"],
  ["about","aboutTitle","aboutDesc"],
  ["resources","resourcesTitle","resourcesDesc"],
  ["contact","contactTitle","contactDesc"],
  ["privacy","privacyTitle","privacyDesc"],
  ["cookie","cookieTitle","cookieDesc"],
  ["italianLocalisation","servicesTitle","servicesDesc"]
] as const;
const BASE = "https://www.noemitomassetti.it";
const OG_IMAGE = BASE + "/noemi-tomassetti.png";
const LOCALES: Record<Language, string> = { it: "it_IT", en: "en_GB", fr: "fr_FR", es: "es_ES" };
const ROOTS: Record<Language, string> = {
  it: "/it/esempi-di-lavoro", en: "/work-examples",
  fr: "/fr/exemples-de-projets", es: "/es/ejemplos-de-trabajo"
};
const TITLES: Record<Language,string> = {
  it: "Portfolio: assistenza virtuale, back office e traduzioni | Noemi Tomassetti",
  en: "Italian Virtual Assistant: work samples and translations | Noemi Tomassetti",
  fr: "Portfolio : assistante virtuelle italophone et traductions | Noemi Tomassetti",
  es: "Portfolio: asistencia virtual en italiano y traducciones | Noemi Tomassetti"
};
const DESCRIPTIONS: Record<Language,string> = {
  it: "Consulta elaborati originali dimostrativi di segreteria, back office, assistenza clienti scritta, testi professionali e traduzioni IT ↔ EN/FR/ES, non commissionati da clienti.",
  en: "Explore original, independently prepared work samples of Italian-speaking virtual assistance, written customer care, back-office organisation, content editing and translation.",
  fr: "Consultez des exemples de travaux originaux en secrétariat italophone, relation client écrite, back-office, rédaction et traduction, réalisés à titre de démonstration.",
  es: "Consulta muestras originales de asistencia virtual en italiano, atención escrita al cliente, back office, redacción y traducción, preparadas con fines demostrativos."
};
const FICTIONAL: Record<Language,string> = {
  it: "Elaborato originale a scopo dimostrativo. Non deriva da un incarico commissionato e non contiene dati di clienti reali.",
  en: "Original work sample created for demonstration, not a client commission. No real customer records are used.",
  fr: "Travail original préparé à titre de démonstration, hors commande client et sans données de clients réels.",
  es: "Trabajo original preparado como muestra, no por encargo de un cliente y sin datos de clientes reales."
};
const esc = (s:string) => s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
const templatePath = "dist/index.html";
if (!existsSync(templatePath)) throw new Error("Build output not found. Run vite build first.");
const template = readFileSync(templatePath, "utf8");
const isProduction = process.env.VERCEL_ENV === "production" || process.env.CONTEXT === "production" || process.env.SITE_PUBLIC_RELEASE === "true";
const robots = isProduction ? "index, follow" : "noindex, nofollow";

function updateMeta(html:string, attr:string, key:string, value:string) {
  const rex = new RegExp('<meta\\s+'+attr+'="'+key+'"\\s+content="[^"]*"\\s*\\/?>', "i");
  const replacement = '<meta '+attr+'="'+key+'" content="'+esc(value)+'">';
  if (!rex.test(html)) throw new Error("Missing metadata key: "+key);
  return html.replace(rex,replacement);
}

function render(path:string, lang:Language, title:string, description:string, alternates:(l:Language)=>string, summary:string, pageType:"WebPage"|"BlogPosting"="WebPage", supportedAlternates:readonly Language[]=LANGS, socialImage?:string) {
  const canonical = BASE + path;
  const resolvedImage = socialImage?.startsWith("https://images.unsplash.com/photo-") ? socialImage : OG_IMAGE;
  let html = template.replace(/<html lang="[^"]+"/, '<html lang="'+lang+'"');
  html = html.replace(/<title>[\s\S]*?<\/title>/, "<title>"+esc(title)+"</title>");
  html = updateMeta(html,"name","description",description);
  html = updateMeta(html,"name","robots",robots);
  html = updateMeta(html,"property","og:title",title);
  if (pageType==="BlogPosting") html = updateMeta(html,"property","og:type","article");
  html = updateMeta(html,"property","og:description",description);
  html = updateMeta(html,"property","og:url",canonical);
  html = updateMeta(html,"property","og:locale",LOCALES[lang]);
  html = updateMeta(html,"property","og:image",resolvedImage);
  html = updateMeta(html,"name","twitter:title",title);
  html = updateMeta(html,"name","twitter:description",description);
  html = updateMeta(html,"name","twitter:image",resolvedImage);
  html = html.replace(/<link rel="canonical"[^>]+>/i,'<link rel="canonical" href="'+canonical+'">');
  html = html.replace(/\s*<link rel="alternate"[^>]+>/g,"");
  const defaultLocale:Language=supportedAlternates.includes("en") ? "en" : lang;
  const altTags = [...supportedAlternates.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+BASE+alternates(l)+'">'),
    '<link rel="alternate" hreflang="x-default" href="'+BASE+alternates(defaultLocale)+'">'];
  const isFictionalExample=path.includes("/dossier/") || Object.values(ROOTS).includes(path) || /\/(?:sample|esempio|exemple|ejemplo)\/\d{2}$/.test(path);
  const schema = {
    "@context":"https://schema.org",
    "@type":isFictionalExample ? "CreativeWork" : pageType, name:title,description,
    inLanguage:lang,url:canonical,
    ...(pageType==="BlogPosting" ? {image:resolvedImage} : {}),
    ...(isFictionalExample ? {genre:"Original independent portfolio demonstration; not client-commissioned work"} : {}),
    author:{"@type":"Person",name:"Noemi Tomassetti"}
  };
  html = html.replace("</head>", altTags.join("\n")+"\n<script type=\"application/ld+json\">"+JSON.stringify(schema).replaceAll("<","\\u003c")+"</script>\n</head>");
  html = html.replace('<div id="root"></div>','<div id="root"><noscript><main><h1>'+esc(title)+'</h1><p>'+esc(summary)+'</p>'+(isFictionalExample?'<p>'+esc(FICTIONAL[lang])+'</p>':'')+'<a href="'+esc(BASE+ROOTS[lang])+'">Portfolio</a></main></noscript></div>');
  const out = join("dist",path.replace(/^\/+/,""),"index.html");
  mkdirSync(dirname(out),{recursive:true});
  writeFileSync(out,html,"utf8");
  const built = readFileSync(out,"utf8");
  if (!built.includes('<meta property="og:url" content="'+canonical+'">') ||
      !built.includes('<link rel="canonical" href="'+canonical+'">') ||
      !supportedAlternates.every(l=>built.includes('hreflang="'+l+'"')) ||
      (supportedAlternates.length===1 && LANGS.some(l=>l!==lang && built.includes('hreflang="'+l+'"'))) ||
      built.includes("NoeTom, the AI operations assistant")) {
    throw new Error("Invalid share preview output: "+path);
  }
}

let count = 0;
for (const [key,titleKey,descKey] of PAGE_META) {
  for (const lang of LANGS) {
    const title=key==="italianLocalisation" ? ITALIAN_LOCALISATION_META[lang].title : DICTS[lang].meta[titleKey];
    const description=key==="italianLocalisation" ? ITALIAN_LOCALISATION_META[lang].description : DICTS[lang].meta[descKey];
    const path=ROUTES[key].paths[lang];
    if (path==="/") {
      // Root SPA entry: meaningful English metadata for visitors without JavaScript.
      continue;
    }
    render(path,lang,title,description,l=>ROUTES[key].paths[l],description);
    count++;
  }
}
for (const lang of LANGS) {
  render(ROOTS[lang],lang,TITLES[lang],DESCRIPTIONS[lang],l=>ROOTS[l],DESCRIPTIONS[lang]);
  count++;
}
for (const entry of DEEP_PORTFOLIO_ITEMS) {
  for (const lang of LANGS) {
    const item = entry.item;
    const title = item.title[lang]+" | Noemi Tomassetti";
    const context = entry.kind==="translation" ? entry.item.context[lang] : entry.item.scenario[lang];
    const description = (context.slice(0,165).trim() + " — " + FICTIONAL[lang]).slice(0,240);
    render(getDeepPortfolioPath(item.id,lang),lang,title,description,l=>getDeepPortfolioPath(item.id,l),context);
    count++;
  }
}

// The tutoring service is offered only to students and families in Italy;
// publish this landing page in Italian only, without multilingual alternates.
const tutorPath="/it/tutor-apprendimento";
const tutorTitle="Tutor dell’apprendimento in presenza e online | Noemi Tomassetti";
const tutorDescription="Potenziamento degli apprendimenti, metodo di studio e tutoraggio linguistico in presenza esclusivamente a Castelfidardo oppure online in tutta Italia, anche per studenti con DSA, ADHD e BES.";
render(tutorPath,"it",tutorTitle,tutorDescription,()=>tutorPath,tutorDescription,"WebPage",["it"]);
count++;

// The 22 full-document readers are first-class portfolio routes, not invisible SPA links.
for(const doc of PORTFOLIO_DOCUMENTS){
  for(const lang of LANGS){
    const title=doc.title[lang]+" · DOC "+doc.num+" | Noemi Tomassetti";
    const description=(doc.subtitle[lang]+". "+FICTIONAL[lang]).slice(0,235);
    render(getPortfolioDocumentPath(doc.num,lang),lang,title,description,
      l=>getPortfolioDocumentPath(doc.num,l),doc.subtitle[lang]);
    count++;
  }
}
const BLOG_DESC:Record<Language,string> = {
  it:"Articoli pratici di organizzazione, back office, comunicazione professionale, traduzione e localizzazione.",
  en:"Practical articles on Italian-speaking virtual assistance, back-office coordination, written customer care and professional communication with Italy; translation and localisation when needed.",
  fr:"Articles pratiques sur l’assistance virtuelle italophone, l’organisation du back-office et les échanges écrits avec des clients en Italie, ainsi que la traduction et la localisation.",
  es:"Artículos sobre asistencia virtual en italiano, organización del back office y atención escrita a clientes en Italia, además de traducción y localización."
};
for (const lang of LANGS) {
  render(getBlogIndexPath(lang),lang,DICTS[lang].meta.resourcesTitle+" | Blog",BLOG_DESC[lang],getBlogIndexPath,BLOG_DESC[lang]);
  count++;
}
const publishedIds = getBlogPosts("it").filter(p=>p.published!==false).map(p=>p.id);
for (const id of publishedIds) {
  for (const lang of LANGS) {
    const article=getBlogPosts(lang).find(p=>p.id===id && p.published!==false);
    if (!article) throw new Error("Missing published blog post "+id+"/"+lang);
    const post=alignLegacyBlogCopy(article);
    const alt=(l:Language)=>{
      const counterpart=getBlogPosts(l).find(p=>p.id===id && p.published!==false);
      if(!counterpart) throw new Error("Missing blog alternate "+id+"/"+l);
      return getBlogPostPath(counterpart.slug,l);
    };
    render(getBlogPostPath(post.slug,lang),lang,post.title+" | Noemi Tomassetti",post.excerpt,alt,post.excerpt,"BlogPosting",LANGS,post.image);
    count++;
  }
}
const QUESTIONNAIRE_META:Record<Language,{title:string;description:string}> = {
  it:{title:"Richiesta guidata di supporto professionale | Noemi Tomassetti",description:"Descrivi la tua attività e le esigenze di segreteria, back office, comunicazione o traduzione attraverso un percorso guidato."},
  en:{title:"Italian Virtual Assistance & Operational Support Enquiry | Noemi Tomassetti",description:"Tell me about your Italian-language correspondence, back-office and written customer-care needs. Translation and localisation are also available on request."},
  fr:{title:"Demande d’assistance virtuelle italophone | Noemi Tomassetti",description:"Présentez vos besoins en secrétariat, back-office et échanges écrits avec des clients en Italie. Traduction et localisation possibles selon le projet."},
  es:{title:"Solicitud de asistencia virtual en italiano | Noemi Tomassetti",description:"Cuéntame qué necesitas para organizar el correo, el back office y las comunicaciones escritas con clientes en Italia. También puedes consultar por traducciones y localización."}
};
for(const lang of LANGS) {
  const details=QUESTIONNAIRE_META[lang];
  render(ROUTES.questionnaire.paths[lang],lang,details.title,details.description,
    l=>ROUTES.questionnaire.paths[l],details.description);
  count++;
}
const expected = PAGE_META.length*LANGS.length-1 + 4 + DEEP_PORTFOLIO_ITEMS.length*4
  + PORTFOLIO_DOCUMENTS.length*LANGS.length + 4 + publishedIds.length*4 + 4 + 1;
if (count !== expected) throw new Error("Incomplete page generation: "+count+"/"+expected);

if (!isProduction) {
  let shell = readFileSync(templatePath,"utf8");
  shell = updateMeta(shell,"name","robots","noindex, nofollow");
  writeFileSync(templatePath,shell,"utf8");
}
console.log("PASS: "+count+" static multilingual pages (all public sitemap URLs except root), production="+isProduction);
