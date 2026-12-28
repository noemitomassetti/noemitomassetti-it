import { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Download, Printer, Languages, FileText } from "lucide-react";
import { Layout } from "@/components/Layout";
import { useSEO } from "@/hooks/useSEO";
import { BASE_DOMAIN, getLanguageFromPath, getLocalizedPath } from "@/lib/i18n/routes";
import { getPortfolioDocumentPath } from "@/lib/portfolioDocumentPaths";
import { WORK_BY_NUM, WORK_KINDS, WORK_AREAS, L, type Work, type WorkSection } from "@/lib/portfolioWorks";
import type { Language } from "@/lib/i18n/types";
const LANGS:Language[]=["it","en","fr","es"];
const names={it:"Italiano",en:"English",fr:"Français",es:"Español"};
const t={
 back:L("Torna al portfolio","Back to portfolio","Retour au portfolio","Volver al portfolio"),
 missing:L("Documento non disponibile","Document unavailable","Document indisponible","Documento no disponible"),
 download:L("Scarica HTML","Download HTML","Télécharger HTML","Descargar HTML"),
 print:L("Stampa / PDF","Print / PDF","Imprimer / PDF","Imprimir / PDF"),
 csv:L("Scarica CSV","Download CSV","Télécharger CSV","Descargar CSV"),
 language:L("Lingua del documento","Document language","Langue du document","Idioma del documento"),
 compare:L("Confronta le lingue","Compare languages","Comparer les langues","Comparar idiomas"),
 contents:L("In questo documento","In this document","Dans ce document","En este documento"),
 sources:L("Fonti e riferimenti","Sources and references","Sources et références","Fuentes y referencias"),
 note:L("Elaborato indipendente sviluppato per il portfolio con supporto AI; non presentato come incarico di un cliente.","Independent work prepared for the portfolio with AI assistance; not presented as a client commission.","Travail indépendant préparé pour le portfolio avec l’aide de l’IA ; non présenté comme une mission client.","Trabajo independiente preparado para el portfolio con apoyo de IA; no presentado como encargo de un cliente."),
 exportNote:L("Il download HTML contiene il documento integrale nella lingua selezionata. Per il PDF usa la stampa del browser.","The HTML download includes the complete document in the selected language. Use browser print for PDF.","Le téléchargement HTML contient le document intégral dans la langue sélectionnée. Utilisez l’impression du navigateur pour le PDF.","La descarga HTML contiene el documento íntegro en el idioma seleccionado. Para PDF usa la impresión del navegador."),
};
const escape=(s:string)=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
const save=(name:string,content:string,mime:string)=>{const u=URL.createObjectURL(new Blob([content],{type:mime}));const a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();window.setTimeout(()=>URL.revokeObjectURL(u),1500)};
const paragraphs=(s:string)=>s.split(/\n\s*\n/).filter(Boolean);
const cell=(s:string)=>'"'+(/^[=+@-]/.test(s)&&!/^[-+]?[\d.,% ]+$/.test(s)?"'"+s:s).replace(/"/g,'""')+'"';
function csv(w:Work,s:WorkSection,i:number,lang:Language){if(!s.headers||!s.rows)return;save("Noemi-Tomassetti-"+w.num+"-"+(i+1)+"-"+lang+".csv","\uFEFF"+[s.headers,...s.rows].map(r=>r.map(c=>cell(c[lang])).join(";")).join("\r\n"),"text/csv;charset=utf-8");}
function html(w:Work,lang:Language){
 const table=(s:WorkSection)=>s.headers&&s.rows?"<table><thead><tr>"+s.headers.map(x=>"<th>"+escape(x[lang])+"</th>").join("")+"</tr></thead><tbody>"+s.rows.map(r=>"<tr>"+r.map(x=>"<td>"+escape(x[lang])+"</td>").join("")+"</tr>").join("")+"</tbody></table>":"";
 const content=w.sections.map(s=>"<section><h2>"+escape(s.title[lang])+"</h2>"+(s.body?paragraphs(s.body[lang]).map(p=>"<p>"+escape(p).replace(/\n/g,"<br>")+"</p>").join(""):"")+table(s)+"</section>").join("");
 const sources=w.sources?.length?"<h2>"+escape(t.sources[lang])+"</h2><ul>"+w.sources.map(s=>'<li><a href="'+escape(s.url)+'">'+escape(s.name)+'</a></li>').join("")+"</ul>":"";
 save("Noemi-Tomassetti-"+w.num+"-"+lang+".html",'<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+escape(w.title[lang])+'</title><style>body{margin:0 auto;max-width:900px;padding:35px;font:16px/1.65 system-ui;color:#203a32;background:#f9f7f1}h1{font:42px/1.1 Georgia,serif}h2{font-size:23px;border-top:1px solid #d5dad1;padding-top:20px;margin-top:35px}table{width:100%;border-collapse:collapse;font-size:14px}td,th{padding:10px;border:1px solid #cdd8ce;text-align:left;vertical-align:top;overflow-wrap:anywhere}th{background:#e2ebe2}a{color:#245e48}small{display:block;color:#54685e}section{margin-bottom:20px}@media print{body{padding:0;background:#fff}tr{break-inside:avoid}@page{margin:16mm}}</style></head><body><small>Noemi Tomassetti · '+escape(WORK_KINDS[w.kind][lang])+'</small><h1>'+escape(w.title[lang])+'</h1><p>'+escape(w.summary[lang])+'</p><small>'+escape(t.note[lang])+'</small>'+content+sources+'<hr><a href="'+BASE_DOMAIN+getPortfolioDocumentPath(w.num,lang)+'">'+BASE_DOMAIN+'</a></body></html>',"text/html;charset=utf-8");
}
export default function PortfolioDocument(){
 const {pathname}=useLocation();const lang=getLanguageFromPath(pathname);const {num}=useParams<{num:string}>();const w=WORK_BY_NUM[num??""];
 const [comparison,setComparison]=useState(false);const [other,setOther]=useState<Language>(lang==="en"?"it":"en");
 const parallelLang=other===lang?(lang==="en"?"it":"en"):other;
 useSEO({title:(w?.title[lang]??t.missing[lang])+" | Noemi Tomassetti",description:w?.summary[lang]??t.missing[lang],currentLang:lang,pageKey:"portfolio",canonical:BASE_DOMAIN+(w?getPortfolioDocumentPath(w.num,lang):getLocalizedPath("portfolio",lang)),alternates:w?[...LANGS.map(l=>({hrefLang:l,href:BASE_DOMAIN+getPortfolioDocumentPath(w.num,l)})),{hrefLang:"x-default",href:BASE_DOMAIN+getPortfolioDocumentPath(w.num,"en")}]:[],noindex:!w});
 if(!w)return <Layout lang={lang}><div className="container py-16"><h1>{t.missing[lang]}</h1><Link to={getLocalizedPath("portfolio",lang)}>{t.back[lang]}</Link></div></Layout>;
 return <Layout lang={lang}><div className="container max-w-7xl mx-auto px-4 sm:px-7 py-8 md:py-12">
 <Link to={getLocalizedPath("portfolio",lang)} className="nt-no-print text-primary hover:underline flex items-center gap-2 font-semibold text-sm mb-6"><ArrowLeft size={17}/>{t.back[lang]}</Link>
 <div className="nt-no-print mb-6 rounded-xl border border-border p-4 md:p-5 bg-card">
 <div className="flex flex-wrap gap-y-4 gap-x-6 items-center justify-between"><nav aria-label={t.language[lang]} className="flex gap-2 flex-wrap items-center"><span className="text-sm font-medium mr-1">{t.language[lang]}</span>{LANGS.map(l=><Link key={l} to={getPortfolioDocumentPath(w.num,l)} lang={l} aria-label={names[l]} aria-current={lang===l?"page":undefined} className={"px-3 py-2 rounded-full border text-sm font-medium min-h-10 "+(lang===l?"nt-primary-cta":"border-border hover:border-primary")}>{l.toUpperCase()}</Link>)}</nav>
 <div className="flex gap-2 flex-wrap"><button type="button" onClick={()=>html(w,lang)} className="nt-primary-cta px-4 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2"><Download size={17}/>{t.download[lang]}</button><button type="button" onClick={()=>window.print()} className="nt-outline-cta rounded-lg border px-4 py-2.5 text-sm font-semibold flex items-center gap-2"><Printer size={17}/>{t.print[lang]}</button></div></div>
 {w.parallel&&<div className="flex items-center flex-wrap gap-3 mt-4"><button type="button" aria-pressed={comparison} onClick={()=>setComparison(!comparison)} className="flex gap-2 items-center text-sm font-semibold text-primary"><Languages size={18}/>{t.compare[lang]} <span className="border rounded-full px-2 py-0.5">{comparison?"✓":"+"}</span></button>{comparison&&<select aria-label={t.compare[lang]} value={parallelLang} onChange={e=>setOther(e.target.value as Language)} className="bg-background border border-border rounded-md py-2 px-3 text-sm">{LANGS.filter(l=>l!==lang).map(l=><option key={l} value={l}>{names[l]}</option>)}</select>}</div>}
 <p className="text-xs text-muted-foreground mt-3">{t.exportNote[lang]}</p></div>
 <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_230px] items-start">
 <article className="nt-document-paper p-6 sm:p-10 md:p-12 min-w-0">
 <header className="border-b border-[#ced8ce] pb-7 mb-8"><p className="text-xs font-semibold tracking-widest uppercase text-[#526c5e] flex items-center gap-2"><FileText size={17}/>Noemi Tomassetti · Portfolio</p><p className="mt-4 text-sm font-medium text-[#31664f]">{WORK_AREAS[w.area][lang]} · {WORK_KINDS[w.kind][lang]}</p><h1 className="nt-editorial-heading text-4xl md:text-5xl mt-4 mb-5">{w.title[lang]}</h1><p className="text-lg text-[#425c50] leading-relaxed">{w.summary[lang]}</p><p className="mt-5 text-xs text-[#526c5e]">{t.note[lang]}</p></header>
 {w.sections.map((s,i)=><section key={i} id={"part-"+i} className="mb-9 scroll-mt-24"><div className="flex flex-wrap gap-3 justify-between items-center mb-4"><h2 className="text-xl md:text-2xl font-semibold leading-snug">{s.title[lang]}</h2>{s.csv&&<button type="button" className="nt-no-print text-sm font-semibold rounded-lg border border-[#b8cbbd] px-3 py-2 flex gap-2 items-center hover:bg-[#e2ebe3] text-[#245e48]" onClick={()=>csv(w,s,i,lang)}><Download size={16}/>{t.csv[lang]}</button>}</div>
 {s.body&&<div className={comparison&&w.parallel?"grid md:grid-cols-2 gap-6":"max-w-3xl"}>{(comparison&&w.parallel?[lang,parallelLang]:[lang]).map(l=><div key={l} lang={l} className={"space-y-4 "+(s.code?"rounded-lg bg-[#edf1ea] border border-[#d6dfd6] p-4 sm:p-5":"")}>{comparison&&w.parallel&&<p className="uppercase tracking-wider text-xs font-semibold text-[#526c5e]">{names[l]}</p>}{paragraphs(s.body![l]).map((p,j)=><p key={j} className="text-[.98rem] sm:text-base whitespace-pre-line leading-relaxed">{p}</p>)}</div>)}</div>}
 {s.headers&&s.rows&&<div className="space-y-5">{(comparison&&w.parallel?[lang,parallelLang]:[lang]).map(l=><div key={l} lang={l} className="overflow-x-auto">{comparison&&w.parallel&&<p className="uppercase tracking-wide text-xs font-semibold mb-2">{names[l]}</p>}<table className="nt-doc-table"><thead><tr>{s.headers!.map((h,j)=><th key={j} scope="col">{h[l]}</th>)}</tr></thead><tbody>{s.rows!.map((row,j)=><tr key={j}>{row.map((v,k)=><td key={k}>{v[l]}</td>)}</tr>)}</tbody></table></div>)}</div>}
 </section>)}
 {w.sources?.length?<section id="sources" className="border-t border-[#ced8ce] pt-6 scroll-mt-24"><h2 className="text-xl font-semibold mb-4">{t.sources[lang]}</h2><ul className="space-y-3">{w.sources.map(s=><li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm break-words">{s.name}<ArrowUpRight size={14} className="shrink-0"/></a></li>)}</ul></section>:null}
 </article>
 <aside className="nt-no-print hidden xl:block sticky top-28 rounded-xl border border-border bg-card p-5"><h2 className="font-semibold mb-4">{t.contents[lang]}</h2><nav aria-label={t.contents[lang]} className="space-y-3">{w.sections.map((s,i)=><a key={i} className="block text-sm leading-snug hover:text-primary" href={"#part-"+i}>{s.title[lang]}</a>)}{w.sources?.length?<a className="block text-sm text-primary" href="#sources">{t.sources[lang]}</a>:null}</nav></aside>
 </div></div></Layout>
}
