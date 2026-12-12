import { useState, useRef } from 'react';
import { LANGUAGES, listMemories, type Language } from '@/lib/translationMemory';
import { LANGUAGE_NAMES, segmentDocument, reconstruct, translateRow, fetchIndexedEvidence, localAI, qualityChecks, type TranslationRow } from '@/lib/autonomousTranslation';
export function AutonomousTranslationPanel(){
 const [source,setSource]=useState<Language>('en'),[target,setTarget]=useState<Language>('it');
 const [domain,setDomain]=useState(''),[input,setInput]=useState(''),[rows,setRows]=useState<TranslationRow[]>([]),[parts,setParts]=useState<string[]>([]);
 const [busy,setBusy]=useState(false),[status,setStatus]=useState(''),[consent,setConsent]=useState(false);
 const controller=useRef<AbortController|null>(null);
 const field='w-full rounded-lg border border-border bg-background p-3 text-sm';
 const button='rounded-lg bg-primary text-primary-foreground px-4 py-2 text-sm disabled:opacity-50';
 const clear=()=>{setRows([]);setParts([]);setStatus('');};
 const approved=rows.length>0&&rows.every(r=>r.status==='approved'&&r.target.trim());
 async function run(){
  if(!consent||busy||source===target)return;
  setBusy(true);setStatus('');const c=new AbortController();controller.current=c;
  try{
   const doc=segmentDocument(input,source);const memories=await listMemories();
   const current=doc.segments.slice();setParts(doc.parts);setRows([...current]);
   for(let i=0;i<current.length;i++){
    if(c.signal.aborted)break;
    setStatus('Elaborazione segmento '+(i+1)+' di '+current.length+' · '+memories.length+' risorse locali');
    const indexed=await fetchIndexedEvidence(current[i].source,source,target,domain,c.signal);
    current[i]=await translateRow(current[i],memories,source,target,domain,localAI,current[i-1]?.source,current[i+1]?.source,c.signal,indexed);
    setStatus('Segmento '+(i+1)+'/'+current.length+' · '+(indexed.configured?'Indice SQLite consultato':'Indice SQLite non configurato; solo risorse del browser'));
    setRows([...current]);
    if(current[i].status==='error'){setStatus('Elaborazione interrotta: '+current[i].issues.join('; '));return;}
   }
   setStatus(c.signal.aborted?'Elaborazione annullata.':'Bozza completata: revisionare e approvare i segmenti. Le fonti effettivamente recuperate sono riportate per segmento.');
  }catch(e){setStatus(c.signal.aborted?'Elaborazione annullata.':e instanceof Error?e.message:'Errore');}
  finally{setBusy(false);controller.current=null;}
 }
 function edit(id:number,value:string){setRows(old=>old.map(r=>r.id!==id?r:{...r,target:value,status:'review',issues:qualityChecks(r.source,value,r.evidence.filter(e=>e.score===undefined))}));}
 function approve(id:number){setRows(old=>old.map(r=>r.id!==id||!r.target.trim()?r:{...r,status:'approved'}));}
 function exportText(){try{const blob=new Blob([reconstruct(parts,rows,true)],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='noetom-traduzione.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}catch(e){setStatus(String(e));}}
 return <section className="space-y-5 rounded-2xl border bg-card p-4 sm:p-6">
 <header><h2 className="text-xl font-semibold">Traduci con AI locale</h2><p className="text-sm text-muted-foreground">Testo semplice e file TXT. Il modello Ollama deve essere avviato sul computer. Nessuna API cloud.</p></header>
 <fieldset disabled={busy} className="space-y-3"><div className="grid grid-cols-2 gap-3"><label>Da<select className={field} value={source} onChange={e=>{setSource(e.target.value as Language);clear();}}>{LANGUAGES.map(l=><option key={l} value={l}>{LANGUAGE_NAMES[l]}</option>)}</select></label><label>A<select className={field} value={target} onChange={e=>{setTarget(e.target.value as Language);clear();}}>{LANGUAGES.map(l=><option key={l} value={l}>{LANGUAGE_NAMES[l]}</option>)}</select></label></div>
 <label>Settore (facoltativo)<input className={field} value={domain} onChange={e=>{setDomain(e.target.value);clear();}} maxLength={150}/></label>
 <label>Testo originale<textarea className={field} rows={6} value={input} maxLength={100000} onChange={e=>{setInput(e.target.value);clear();}}/></label>
 <label>Oppure carica TXT<input type="file" accept=".txt,text/plain" className={field} onChange={async e=>{const f=e.target.files?.[0];if(!f)return;if(f.size>400000){setStatus('File troppo grande.');return;}const t=await f.text();if(t.length>100000){setStatus('Massimo 100.000 caratteri.');return;}setInput(t);clear();}}/></label>
 <label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/> Autorizzo l'elaborazione sul modello locale. Verificherò la traduzione prima della consegna.</label></fieldset>
 <div className="flex flex-wrap gap-2"><button className={button} disabled={busy||!consent||!input.trim()||source===target} onClick={run}>Traduci automaticamente</button>{busy&&<button className="rounded-lg border px-3" onClick={()=>controller.current?.abort()}>Annulla</button>}<button className={button} disabled={busy||!approved} onClick={exportText}>Esporta TXT approvato</button></div>
 <p role="status" className="text-sm">{status}</p>
 {rows.length>0&&<p className="text-sm">{rows.filter(r=>r.status==='approved').length}/{rows.length} segmenti approvati</p>}
 {rows.map(r=><article key={r.id} className="rounded-xl border p-3 space-y-2"><div className="flex justify-between"><strong>Segmento {r.id+1}</strong><span className="text-xs">{r.status}</span></div><div className="grid gap-3 md:grid-cols-2"><p className="whitespace-pre-wrap text-sm">{r.source}</p><textarea aria-label={'Traduzione segmento '+(r.id+1)} className={field} rows={3} disabled={busy} value={r.target} onChange={e=>edit(r.id,e.target.value)}/></div>{r.issues.map((v,i)=><p key={i} className="text-sm text-amber-700">{v}</p>)}{r.evidence.length>0&&<details><summary className="text-sm cursor-pointer">Fonti consultate ({r.evidence.length})</summary>{r.evidence.map((v,i)=><p className="text-xs py-1" key={i}>{v.name} · {v.source} → {v.target} · {v.provenance} · {v.license}</p>)}</details>}<button className={button} disabled={busy||!r.target.trim()||r.status==='approved'} onClick={()=>approve(r.id)}>Approva segmento</button></article>)}
 </section>;
}
