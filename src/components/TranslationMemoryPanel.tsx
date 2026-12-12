import { useEffect, useMemo, useState } from 'react';
import { LANGUAGES, MAX_FILE_BYTES, listMemories, saveMemory, removeMemory, parseTmx, searchMemories, type Language, type Memory } from '@/lib/translationMemory';
import { parseTbx, parseGlossaryCsv, findTerms } from '@/lib/terminologyImport';
import { alignConceptCsv } from '@/lib/conceptAlignment';
import { LANGUAGE_RESOURCE_CATALOG } from '@/lib/languageResourceCatalog';

export function TranslationMemoryPanel(){
 const [memories,setMemories]=useState<Memory[]>([]);
 const [source,setSource]=useState<Language>('en'),[target,setTarget]=useState<Language>('it');
 const [file,setFile]=useState<File|null>(null),[format,setFormat]=useState('tmx'),[delimiter,setDelimiter]=useState(',');
 const [targetFile,setTargetFile]=useState<File|null>(null),[idColumn,setIdColumn]=useState('conceptUri'),[labelColumn,setLabelColumn]=useState('preferredLabel');
 const [name,setName]=useState(''),[domain,setDomain]=useState(''),[provenance,setProvenance]=useState(''),[license,setLicense]=useState(''),[confirmed,setConfirmed]=useState(false);
 const [query,setQuery]=useState(''),[status,setStatus]=useState(''),[busy,setBusy]=useState(false),[tab,setTab]=useState<'search'|'import'|'sources'>('search');
 useEffect(()=>{listMemories().then(setMemories).catch(()=>setStatus('Archiviazione locale non disponibile.'));},[]);
 const matches=useMemo(()=>searchMemories(memories.filter(m=>!m.id.startsWith('term:')),query,source,target),[memories,query,source,target]);
 const terms=useMemo(()=>memories.filter(m=>m.id.startsWith('term:')&&m.sourceLang===source&&m.targetLang===target).flatMap(m=>findTerms(m.segments,query).map(t=>({...t,memory:m.name}))).slice(0,30),[memories,query,source,target]);
 const field='w-full rounded-lg border border-border bg-background p-2 text-sm';
 const btn='rounded-lg bg-primary text-primary-foreground px-4 py-2 text-sm font-medium disabled:opacity-50';
 async function importFile(){
  if(!file||(format==='concept'&&!targetFile)||!name.trim()||!domain.trim()||!provenance.trim()||!license.trim()||!confirmed||source===target)return;
  setBusy(true);setStatus('');
  try{
   if(file.size>MAX_FILE_BYTES||(format==='concept'&&targetFile&&targetFile.size>MAX_FILE_BYTES))throw new Error('Massimo 8 MB per lotto.');
   const raw=await file.text();
   const parsed=format==='concept'?alignConceptCsv(raw,await targetFile!.text(),idColumn.trim(),labelColumn.trim(),delimiter):format==='tmx'?parseTmx(raw,source,target):format==='tbx'?parseTbx(raw,source,target):parseGlossaryCsv(raw,source,target,delimiter);
   if(!parsed.segments.length)throw new Error('Nessuna coppia valida trovata.');
   const m:Memory={id:(format==='tmx'?'tm:':'term:')+crypto.randomUUID(),name:name.trim(),domain:domain.trim(),sourceLang:source,targetLang:target,provenance:provenance.trim(),license:license.trim(),importedAt:new Date().toISOString(),segments:parsed.segments};
   await saveMemory(m);setMemories(await listMemories());setStatus('Importate '+parsed.segments.length+' coppie; escluse '+parsed.skipped+'.');setConfirmed(false);setTab('search');
  }catch(e){setStatus(e instanceof Error?e.message:'Importazione non riuscita.');}finally{setBusy(false);}
 }
 return <section className="space-y-4 rounded-2xl border border-border bg-card p-4 sm:p-6">
 <header><h2 className="text-xl font-semibold">Memorie e lessico</h2><p className="text-sm text-muted-foreground">Risorse pubbliche nel browser. Non inserire dati dei clienti: questa modalità non è un archivio privato o condiviso.</p></header>
 <nav className="flex flex-wrap gap-2" aria-label="Risorse linguistiche">{([['search','Cerca'],['import','Importa'],['sources','Fonti online']] as const).map(([id,label])=><button type="button" key={id} onClick={()=>setTab(id)} aria-pressed={tab===id} className={tab===id?btn:'rounded-lg border border-border px-4 py-2 text-sm'}>{label}</button>)}</nav>
 <div className="grid grid-cols-2 gap-3"><label>Da<select className={field} value={source} onChange={e=>setSource(e.target.value as Language)}>{LANGUAGES.map(l=><option key={l}>{l}</option>)}</select></label><label>A<select className={field} value={target} onChange={e=>setTarget(e.target.value as Language)}>{LANGUAGES.map(l=><option key={l}>{l}</option>)}</select></label></div>
 {source===target&&<p role="alert">Seleziona due lingue diverse.</p>}
 <p role="status" className="text-sm">{status}</p>
 {tab==='search'&&<div className="space-y-3"><label>Testo da cercare<textarea className={field} value={query} onChange={e=>setQuery(e.target.value)} maxLength={4000}/></label>
 <h3 className="font-semibold">Memoria di traduzione</h3>{matches.map((m,i)=><div key={m.memoryId+i} className="rounded-lg border p-3 text-sm"><strong>{m.score}% · {m.memoryName}</strong><p>{m.source}</p><p>{m.target}</p><small>{m.domain} · {m.provenance} · {m.license}</small></div>)}{query&&!matches.length&&<p>Nessuna corrispondenza.</p>}
 <h3 className="font-semibold">Terminologia</h3>{terms.map((t,i)=><p key={i} className="text-sm">{t.source} → {t.target} · {t.memory}</p>)}
 <h3 className="font-semibold">Risorse locali ({memories.length})</h3>{memories.map(m=><div key={m.id} className="flex flex-wrap items-center justify-between gap-2 border-b py-2 text-sm"><span>{m.name} · {m.sourceLang} → {m.targetLang} · {m.segments.length} coppie</span><button type="button" className="underline" onClick={async()=>{if(!window.confirm('Rimuovere questa risorsa locale?'))return;try{await removeMemory(m.id);setMemories(await listMemories());}catch{setStatus('Rimozione non riuscita.');}}}>Rimuovi</button></div>)}</div>}
 {tab==='import'&&<div className="space-y-3"><label>Formato<select className={field} value={format} onChange={e=>setFormat(e.target.value)}><option value="tmx">TMX – memoria</option><option value="tbx">TBX – terminologia</option><option value="csv">CSV/TSV – terminologia</option><option value="concept">Due CSV – allineamento per ID (ESCO)</option></select></label>{(format==='csv'||format==='concept')&&<label>Separatore<select className={field} value={delimiter} onChange={e=>setDelimiter(e.target.value)}><option value=",">Virgola</option><option value=";">Punto e virgola</option><option value={'\t'}>Tabulazione</option></select><small>{format==='csv'?'Intestazioni: en,it,fr,es (almeno le due lingue selezionate).':'Scegli lo stesso separatore nei due file.'}</small></label>}
 <label>File<input className={field} type="file" accept=".tmx,.tbx,.csv,.tsv,.xml" onChange={e=>setFile(e.target.files?.[0]||null)}/></label>
 {format==='concept'&&<div className="space-y-2"><label>File della lingua di arrivo<input className={field} type="file" accept=".csv,.tsv" onChange={e=>setTargetFile(e.target.files?.[0]||null)}/></label><label>Colonna identificatore<input className={field} value={idColumn} onChange={e=>setIdColumn(e.target.value)}/></label><label>Colonna termine preferito<input className={field} value={labelColumn} onChange={e=>setLabelColumn(e.target.value)}/></label><p className="text-xs">Il primo file deve essere nella lingua di partenza; entrambi devono appartenere alla stessa versione e categoria del dataset.</p></div>}
 <label>Nome<input className={field} value={name} onChange={e=>setName(e.target.value)}/></label><label>Settore<input className={field} value={domain} onChange={e=>setDomain(e.target.value)}/></label><label>Fonte, versione e data<input className={field} value={provenance} onChange={e=>setProvenance(e.target.value)}/></label><label>Licenza e attribuzione<input className={field} value={license} onChange={e=>setLicense(e.target.value)}/></label><label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={confirmed} onChange={e=>setConfirmed(e.target.checked)}/> Ho verificato la licenza per l'uso previsto. Il file è pubblico e non contiene dati riservati.</label><button className={btn} disabled={busy||!confirmed||!file||(format==='concept'&&(!targetFile||!idColumn.trim()||!labelColumn.trim()))||!name.trim()||!domain.trim()||!provenance.trim()||!license.trim()||source===target} onClick={importFile}>{busy?'Importazione…':'Importa risorsa'}</button></div>}
 {tab==='sources'&&<div className="space-y-2"><p className="text-sm">Catalogo di riferimento, non banche dati già scaricate. Scarica dalla fonte e verifica i diritti prima di importare.</p>{LANGUAGE_RESOURCE_CATALOG.filter(r=>!r.languages.length||((r.languages as readonly string[]).includes(source)&&(r.languages as readonly string[]).includes(target))).map(r=><article key={r.name} className="rounded-lg border p-3 text-sm"><a className="font-semibold underline" href={r.url} target="_blank" rel="noopener noreferrer">{r.name}</a><p>{r.domain} · {r.format}</p><p className="text-muted-foreground">{r.note}</p></article>)}</div>}
 </section>;
}
