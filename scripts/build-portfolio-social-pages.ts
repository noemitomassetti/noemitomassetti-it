/**
 * Generate HTML with server-visible Open Graph metadata for the four portfolio
 * hubs and all deep dossiers. React still renders the interactive client app.
 * Complete independent works and legacy redirects are generated in four languages.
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
import { getBlogPosts, isBlogPostPublic, getBlogIndexPath, getBlogPostPath } from "../src/lib/blogData";
import { alignLegacyBlogCopy } from "../src/lib/blogEditorialOverrides";
import { PORTFOLIO_DOCUMENTS } from "../src/lib/portfolioData";
import { getLegacyWorkNum } from "../src/lib/portfolioLegacy";
import { WORKS, WORK_BY_NUM } from "../src/lib/portfolioWorks";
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
  it: "Portfolio professionale: traduzioni e assistenza operativa | Noemi Tomassetti",
  en: "Work samples: translations and operational assistance | Noemi Tomassetti",
  fr: "Portfolio : traductions et assistance opérationnelle | Noemi Tomassetti",
  es: "Portfolio: traducciones y asistencia operativa | Noemi Tomassetti"
};
const DESCRIPTIONS: Record<Language,string> = {
  it: "Consulta 22 elaborati integrali in quattro lingue: traduzioni, ricerca documentale, strumenti operativi e contenuti professionali.",
  en: "Explore 22 complete independent works in four languages: translations, public-source research, operational tools and professional content.",
  fr: "Découvrez 22 travaux indépendants intégraux en quatre langues : traductions, recherches documentées, outils opérationnels et contenus professionnels.",
  es: "Descubre 22 trabajos independientes íntegros en cuatro idiomas: traducciones, investigaciones, herramientas operativas y contenidos profesionales."
};
const INDEPENDENT: Record<Language,string> = {
  it: "Elaborato indipendente sviluppato per il portfolio con supporto AI, non presentato come incarico di un cliente.",
  en: "Independent portfolio work prepared with AI assistance, not presented as a client commission.",
  fr: "Travail indépendant préparé avec l’aide de l’IA, non présenté comme une mission client.",
  es: "Trabajo independiente preparado con apoyo de IA, no presentado como encargo de un cliente."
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

function render(path:string, lang:Language, title:string, description:string, alternates:(l:Language)=>string, summary:string, pageType:"WebPage"|"BlogPosting"="WebPage") {
  const canonical = BASE + path;
  let html = template.replace(/<html lang="[^"]+"/, '<html lang="'+lang+'"');
  html = html.replace(/<title>[\s\S]*?<\/title>/, "<title>"+esc(title)+"</title>");
  html = updateMeta(html,"name","description",description);
  html = updateMeta(html,"name","robots",robots);
  html = updateMeta(html,"property","og:title",title);
  if (pageType==="BlogPosting") html = updateMeta(html,"property","og:type","article");
  html = updateMeta(html,"property","og:description",description);
  html = updateMeta(html,"property","og:url",canonical);
  html = updateMeta(html,"property","og:locale",LOCALES[lang]);
  html = updateMeta(html,"property","og:image",OG_IMAGE);
  html = updateMeta(html,"name","twitter:title",title);
  html = updateMeta(html,"name","twitter:description",description);
  html = updateMeta(html,"name","twitter:image",OG_IMAGE);
  html = html.replace(/<link rel="canonical"[^>]+>/i,'<link rel="canonical" href="'+canonical+'">');
  html = html.replace(/\s*<link rel="alternate"[^>]+>/g,"");
  const isHomePath = LANGS.some(locale => path === ROUTES.home.paths[locale]);
  const altTags = [...LANGS.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+BASE+alternates(l)+'">'),
    '<link rel="alternate" hreflang="x-default" href="'+BASE+(isHomePath ? "/" : alternates("en"))+'">'];
  const isIndependentWork=path.includes("/dossier/") || Object.values(ROOTS).includes(path) || /\/(?:sample|esempio|exemple|ejemplo)\/\d{2}$/.test(path);
  const schema = {
    "@context":"https://schema.org",
    "@type":isIndependentWork ? "CreativeWork" : pageType, name:title,description,
    inLanguage:lang,url:canonical,
    ...(isIndependentWork ? {genre:"Independent professional portfolio work"} : {}),
    ...(isIndependentWork?{publisher:{"@type":"Person",name:"Noemi Tomassetti"}}:{author:{"@type":"Person",name:"Noemi Tomassetti"}})
  };
  html = html.replace("</head>", altTags.join("\n")+"\n<script type=\"application/ld+json\">"+JSON.stringify(schema).replaceAll("<","\\u003c")+"</script>\n</head>");
  html = html.replace('<div id="root"></div>','<div id="root"><noscript><main><h1>'+esc(title)+'</h1><p>'+esc(summary)+'</p>'+(isIndependentWork?'<p>'+esc(INDEPENDENT[lang])+'</p>':'')+'<a href="'+esc(BASE+ROOTS[lang])+'">Portfolio</a></main></noscript></div>');
  const out = join("dist",path.replace(/^\/+/,""),"index.html");
  mkdirSync(dirname(out),{recursive:true});
  writeFileSync(out,html,"utf8");
  const built = readFileSync(out,"utf8");
  if (!built.includes('<meta property="og:url" content="'+canonical+'">') ||
      !built.includes('<link rel="canonical" href="'+canonical+'">') ||
      !built.includes('hreflang="fr"') ||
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
function redirectLegacy(file:string,lang:Language,target:string,title:string){
  const destination=BASE+target;
  const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, follow"><link rel="canonical" href="'+esc(destination)+'"><meta http-equiv="refresh" content="0;url='+esc(destination)+'"><title>'+esc(title)+'</title></head><body><main><h1>'+esc(title)+'</h1><a href="'+esc(destination)+'">'+esc(title)+'</a></main></body></html>';
  mkdirSync(dirname(file),{recursive:true});writeFileSync(file,html,"utf8");
}
for (const entry of DEEP_PORTFOLIO_ITEMS) {
  for (const lang of LANGS) {
    const w=WORK_BY_NUM[getLegacyWorkNum(entry.item.id)||"01"];
    const path=getDeepPortfolioPath(entry.item.id,lang);
    redirectLegacy(join("dist",path.replace(/^\/+|\/+$/g,""),"index.html"),lang,getPortfolioDocumentPath(w.num,lang),w.title[lang]);
    count++;
  }
}
// Historical embedded HTML files now lead to the complete document reader.
for (const doc of PORTFOLIO_DOCUMENTS){
  const w=WORK_BY_NUM[doc.num];
  if(w)redirectLegacy(join("dist",doc.url.replace(/^\/+/,"")),"it",getPortfolioDocumentPath(w.num,"it"),w.title.it);
}

// The 22 full-document readers are first-class portfolio routes, not invisible SPA links.
for(const doc of WORKS){
  for(const lang of LANGS){
    const title=doc.title[lang]+" · DOC "+doc.num+" | Noemi Tomassetti";
    const description=(doc.summary[lang]).slice(0,235);
    render(getPortfolioDocumentPath(doc.num,lang),lang,title,description,
      l=>getPortfolioDocumentPath(doc.num,l),doc.summary[lang]);
    count++;
  }
}
const BLOG_DESC:Record<Language,string> = {
  it:"Articoli pratici di organizzazione, back office, comunicazione professionale, traduzione e localizzazione.",
  en:"Practical articles on Italian translation, localisation and communication with existing Italian customers.",
  fr:"Articles sur la traduction vers l’italien, la localisation et les échanges avec des clients italiens existants.",
  es:"Artículos sobre traducción al italiano, localización y comunicación con clientes italianos actuales."
};
for (const lang of LANGS) {
  render(getBlogIndexPath(lang),lang,DICTS[lang].meta.resourcesTitle+" | Blog",BLOG_DESC[lang],getBlogIndexPath,BLOG_DESC[lang]);
  count++;
}
const publishedIds = getBlogPosts("it").filter(post => isBlogPostPublic(post)).map(p=>p.id);
for (const id of publishedIds) {
  for (const lang of LANGS) {
    const article=getBlogPosts(lang).find(p=>p.id===id && isBlogPostPublic(p));
    if (!article) throw new Error("Missing published blog post "+id+"/"+lang);
    const post=alignLegacyBlogCopy(article);
    const alt=(l:Language)=>{
      const counterpart=getBlogPosts(l).find(p=>p.id===id && isBlogPostPublic(p));
      if(!counterpart) throw new Error("Missing blog alternate "+id+"/"+l);
      return getBlogPostPath(counterpart.slug,l);
    };
    render(getBlogPostPath(post.slug,lang),lang,post.title+" | Noemi Tomassetti",post.excerpt,alt,post.excerpt,"BlogPosting");
    count++;
  }
}
const QUESTIONNAIRE_META:Record<Language,{title:string;description:string}> = {
  it:{title:"Richiesta guidata di supporto professionale | Noemi Tomassetti",description:"Descrivi la tua attività e le esigenze di segreteria, back office, comunicazione o traduzione attraverso un percorso guidato."},
  en:{title:"Request Operational or Italian-Language Support | Noemi Tomassetti",description:"Describe your translation, Italian-market localisation or existing-customer communication needs through a guided enquiry."},
  fr:{title:"Demande de soutien professionnel | Noemi Tomassetti",description:"Présentez vos besoins de traduction vers l’italien, de localisation ou de communication avec vos clients italiens existants."},
  es:{title:"Solicitud de asistencia profesional | Noemi Tomassetti",description:"Describe tus necesidades de traducción al italiano, localización y atención a clientes italianos existentes."}
};
for(const lang of LANGS) {
  const details=QUESTIONNAIRE_META[lang];
  render(ROUTES.questionnaire.paths[lang],lang,details.title,details.description,
    l=>ROUTES.questionnaire.paths[l],details.description);
  count++;
}
const expected = PAGE_META.length*LANGS.length + 4 + DEEP_PORTFOLIO_ITEMS.length*4
  + WORKS.length*LANGS.length + 4 + publishedIds.length*4 + 4;
if (count !== expected) throw new Error("Incomplete page generation: "+count+"/"+expected);

if (!isProduction) {
  let shell = readFileSync(templatePath,"utf8");
  shell = updateMeta(shell,"name","robots","noindex, nofollow");
  writeFileSync(templatePath,shell,"utf8");
}
console.log("PASS: "+count+" static multilingual pages (all public sitemap URLs except root), production="+isProduction);

