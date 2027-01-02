const fs=require("node:fs"),p=require("node:path");
const site="https://www.noemitomassetti.it";
const urls=[...fs.readFileSync("public/sitemap.xml","utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1]);
if(urls.length!==288||new Set(urls).size!==288)throw Error("Bad sitemap count or duplicates: "+urls.length);
if(urls.includes(site+"/") || !urls.includes(site+"/en"))throw Error("Sitemap must list the canonical English homepage, not the redirect");
const sitemap=fs.readFileSync("public/sitemap.xml","utf8");
for(const lang of ["it","en","fr","es"]){
 const entry=[...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].find(m=>m[1].includes("<loc>"+site+"/"+lang+"</loc>"));
 if(!entry)throw Error("Missing homepage: "+lang);
 for(const alt of ["it","en","fr","es"])if(!entry[1].includes('hreflang="'+alt+'" href="'+site+'/'+alt+'"'))throw Error("Incorrect homepage hreflang: "+lang+"/"+alt);
}
let dossiers=0,blogs=0,documents=0;
for(const url of urls){
 if(!url.startsWith(site))throw Error("Wrong domain: "+url);
 const route=url.slice(site.length),file=route?p.join("dist",route,"index.html"):"dist/index.html";
 if(!fs.existsSync(file))throw Error("Missing crawlable HTML: "+file);
 const html=fs.readFileSync(file,"utf8");
 for(const tag of [`<link rel="canonical" href="${url}"`,`<meta property="og:url" content="${url}"`,`hreflang="it"`,`hreflang="en"`,`hreflang="fr"`,`hreflang="es"`,`hreflang="x-default"`])if(!html.includes(tag))throw Error("Missing "+tag+" in "+file);
 if(route.includes("/dossier/")){dossiers++;if(!html.includes('content="noindex, nofollow"'))throw Error("Hidden dossier may be indexed: "+url);}
 if(/\/(?:sample|esempio|exemple|ejemplo)\/\d{2}$/.test(route)) {documents++;if(!["Independent demonstration sample","Esempio dimostrativo indipendente","Exemple de mise en situation indépendant","Ejemplo demostrativo independiente"].some(label=>html.includes(label)))throw Error("Sample is not visibly marked independent: "+url);if(!html.includes('content="noindex, nofollow"'))throw Error("Hidden sample may be indexed: "+url);}
 if(route.includes("/blog/")&&route!=="/blog"&&route!=="/en/blog"&&route!=="/fr/blog"&&route!=="/es/blog"){ blogs++;if(!html.includes(`og:type" content="article"`))throw Error("Blog OG type absent: "+url);}
}
if(dossiers!==104||blogs!==52||documents!==88)throw Error("Unexpected dossier/blog/document coverage "+dossiers+"/"+blogs+"/"+documents);
const deployedUrls=[...fs.readFileSync("dist/sitemap.xml","utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1]);
if(new Set(deployedUrls).size!==deployedUrls.length)throw Error("Duplicate URLs in deployed sitemap");
if(deployedUrls.some(url=>/\/(work-examples|esempi-di-lavoro|exemples-de-projets|ejemplos-de-trabajo)(\/|$)/.test(url)))throw Error("Hidden portfolio leaked into deployed sitemap");
if(!deployedUrls.includes(site+"/blog/preparare-documenti-per-traduzione"))throw Error("Latest article missing from deployed sitemap");
for(const url of deployedUrls)if(!fs.existsSync(p.join("dist",url.slice(site.length),"index.html")))throw Error("Missing deployed sitemap page: "+url);
console.log("PASS: static route inventory and deployed public sitemap validated; hidden portfolio excluded.");
