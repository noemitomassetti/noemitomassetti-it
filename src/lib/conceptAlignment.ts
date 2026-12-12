import { MAX_FILE_BYTES, MAX_SEGMENTS, type Segment } from './translationMemory';
import { parseDelimitedRows } from './terminologyImport';
/** Join two official language packs by stable concept ID, never by row position. */
export function alignConceptCsv(sourceCsv:string,targetCsv:string,idColumn:string,labelColumn:string,delimiter=','){
 const load=(text:string)=>{
  if(new TextEncoder().encode(text).length>MAX_FILE_BYTES)throw new Error('Lotto oltre 8 MB.');
  const rows=parseDelimitedRows(text,delimiter);
  const headers=rows.shift()?.map(s=>s.trim())||[];
  const id=headers.indexOf(idColumn), label=headers.indexOf(labelColumn);
  if(id<0||label<0)throw new Error('Colonne mancanti: '+idColumn+' / '+labelColumn);
  const values=new Map<string,string>();
  for(const row of rows){
   const key=row[id]?.trim(),value=row[label]?.trim();
   if(!key||!value||value.length>4000)continue;
   if(values.has(key)&&values.get(key)!==value)throw new Error('Etichette conflittuali per lo stesso identificatore: usare una sola etichetta preferita per concetto.');
   values.set(key,value);
  }
  return values;
 };
 const a=load(sourceCsv),b=load(targetCsv),segments:Segment[]=[];
 let skipped=0;const seen=new Set<string>();
 for(const [id,source] of a){
  const target=b.get(id);if(!target){skipped++;continue;}
  const k=JSON.stringify([source.normalize('NFC'),target.normalize('NFC')]);
  if(seen.has(k)){skipped++;continue;}
  if(segments.length>=MAX_SEGMENTS)throw new Error('Oltre 20.000 concetti: suddividere per settore.');
  seen.add(k);segments.push({source,target});
 }
 return {segments,skipped,sourceConcepts:a.size,targetConcepts:b.size};
}
