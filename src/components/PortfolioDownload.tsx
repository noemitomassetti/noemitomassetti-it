import { Download } from "lucide-react";
import type { Language } from "@/lib/i18n/types";
import { tableRows, csvExport, docxExport, xlsxExport, pdfExport, downloadArtifact } from "@/lib/portfolioArtifactExport";
export function PortfolioDownload({title,content,filename,lang}:{title:string;content:string;filename:string;lang:Language}){
 const rows=tableRows(content);
 const label={it:"Scarica",en:"Download",fr:"Télécharger",es:"Descargar"}[lang];
 const btn="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-primary/40 px-3 py-2 text-sm font-semibold text-primary hover:bg-primary/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
 return <div className="flex flex-wrap gap-2 my-3" role="group" aria-label={label+" "+title}>
  <button type="button" className={btn} onClick={()=>downloadArtifact(pdfExport(title,content),filename+".pdf","application/pdf")}><Download size={15} aria-hidden="true"/> PDF</button>
  <button type="button" className={btn} onClick={()=>downloadArtifact(docxExport(title,content),filename+".docx","application/vnd.openxmlformats-officedocument.wordprocessingml.document")}><Download size={15} aria-hidden="true"/> DOCX</button>
  {rows.length>1&&<><button type="button" className={btn} onClick={()=>downloadArtifact(xlsxExport(rows),filename+".xlsx","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")}><Download size={15} aria-hidden="true"/> XLSX</button><button type="button" className={btn} onClick={()=>downloadArtifact(csvExport(rows),filename+".csv","text/csv;charset=utf-8")}><Download size={15} aria-hidden="true"/> CSV</button></>}
 </div>;
}
