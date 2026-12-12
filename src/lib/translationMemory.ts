export type Language = 'it' | 'en' | 'fr' | 'es';
export type Segment = { source: string; target: string };
export type Memory = { id: string; name: string; sourceLang: Language; targetLang: Language; domain: string; provenance: string; license: string; importedAt: string; segments: Segment[] };
export const LANGUAGES: Language[] = ['it','en','fr','es'];
export const MAX_FILE_BYTES = 8 * 1024 * 1024;
export const MAX_SEGMENTS = 20000;
export const SOURCES = [
  {name:'DGT-TM',domain:'Giuridico e istituzionale',url:'https://joint-research-centre.ec.europa.eu/language-technology-resources/dgt-translation-memory_en',format:'TMX'},
  {name:'ECDC-TM',domain:'Medico e sanitario',url:'https://joint-research-centre.ec.europa.eu/language-technology-resources/ecdc-translation-memory_en',format:'TMX'},
  {name:'EAC-TM',domain:'Istruzione e cultura',url:'https://joint-research-centre.ec.europa.eu/language-technology-resources/eac-translation-memory_en',format:'TMX'},
  {name:'ELRC',domain:'Multisettoriale',url:'https://data.europa.eu/',format:'TMX / altri'},
  {name:'OPUS',domain:'Corpora paralleli',url:'https://opus.nlpl.eu/',format:'Vari'},
  {name:'IATE',domain:'Terminologia (non TM)',url:'https://iate.europa.eu/',format:'TBX / CSV'},
] as const;
const normalise = (s:string) => s.normalize('NFC').trim().replace(/\s+/gu,' ').toLowerCase();
const lang = (s:string) => s.toLowerCase().split(/[-_]/)[0];
export function parseTmx(xml:string, sourceLang:Language, targetLang:Language) {
  if(sourceLang===targetLang) throw new Error('Seleziona due lingue diverse.');
  if(new TextEncoder().encode(xml).length>MAX_FILE_BYTES) throw new Error('File troppo grande: estrai un sottoinsieme TMX.');
  // Never process entity declarations or internal DTD subsets. Standard external TMX DTD references are stripped.
  if(/<!ENTITY\b|<!DOCTYPE[^>]*\[/i.test(xml)) throw new Error('DTD interno o entità XML non consentiti.');
  const doc = new DOMParser().parseFromString(xml.replace(/<!DOCTYPE\s+tmx\s+[^>]*>/i,''),'application/xml');
  if(doc.querySelector('parsererror') || doc.documentElement.localName !== 'tmx') throw new Error('File TMX non valido.');
  const units=Array.from(doc.getElementsByTagName('tu'));
  const unique = new Map<string,Segment>();
  let skipped=0;
  for (const unit of units) {
    const variants=Array.from(unit.getElementsByTagName('tuv'));
    const find=(language:Language)=>variants.find(v=>lang(v.getAttribute('xml:lang')||v.getAttribute('lang')||'')===language)?.getElementsByTagName('seg')[0];
    const a=find(sourceLang),b=find(targetLang);
    // Skip inline CAT tags rather than silently destroying formatting or placeholders.
    if(!a||!b||a.children.length||b.children.length){skipped++;continue;}
    const source=a.textContent?.trim()||'',target=b.textContent?.trim()||'';
    if(!source||!target||source.length>4000||target.length>4000){skipped++;continue;}
    const key=JSON.stringify([normalise(source),normalise(target)]);
    if(unique.has(key)){skipped++;continue;}
    if(unique.size>=MAX_SEGMENTS) throw new Error('Superato il limite di 20.000 segmenti: suddividi il corpus.');
    unique.set(key,{source,target});
  }
  return {segments:Array.from(unique.values()),skipped};
}
function tokens(s:string){return new Set(normalise(s).match(/[\p{L}\p{N}]+/gu)||[]);}
export function searchMemories(memories:Memory[], query:string, sourceLang:Language,targetLang:Language,domain='',limit=20) {
  const q=normalise(query), qt=tokens(q); if(!q||!qt.size)return [];
  return memories.filter(m=>m.sourceLang===sourceLang&&m.targetLang===targetLang&&(!domain||m.domain===domain)).flatMap(m=>m.segments.map(s=>{
    const n=normalise(s.source),st=tokens(n);
    const overlap=Array.from(qt).filter(t=>st.has(t)).length;
    const score=n===q?100:Math.min(99,Math.round(200*overlap/(qt.size+st.size||1)));
    return {...s,score,memoryId:m.id,memoryName:m.name,domain:m.domain,provenance:m.provenance,license:m.license};
  })).filter(s=>s.score>=35).sort((a,b)=>b.score-a.score).slice(0,limit);
}
const DB='noetom-public-translation-memories';
async function openDb():Promise<IDBDatabase>{
  return new Promise((resolve,reject)=>{const req=indexedDB.open(DB,1);req.onupgradeneeded=()=>{req.result.createObjectStore('memories',{keyPath:'id'});};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});
}
export async function listMemories():Promise<Memory[]>{
  const db=await openDb();try{return await new Promise((resolve,reject)=>{const r=db.transaction('memories').objectStore('memories').getAll();r.onsuccess=()=>resolve(r.result as Memory[]);r.onerror=()=>reject(r.error);});}finally{db.close();}
}
export async function saveMemory(memory:Memory):Promise<void>{
  const db=await openDb();try{await new Promise<void>((resolve,reject)=>{const tx=db.transaction('memories','readwrite');tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);tx.objectStore('memories').put(memory);});}finally{db.close();}
}
export async function removeMemory(id:string):Promise<void>{
  const db=await openDb();try{await new Promise<void>((resolve,reject)=>{const tx=db.transaction('memories','readwrite');tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);tx.objectStore('memories').delete(id);});}finally{db.close();}
}
