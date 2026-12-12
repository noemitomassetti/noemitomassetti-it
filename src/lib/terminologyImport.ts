import { MAX_FILE_BYTES, MAX_SEGMENTS, type Language, type Segment } from './translationMemory';
const base=(v:string)=>v.toLowerCase().split(/[-_]/)[0];
const normal=(s:string)=>s.normalize('NFC').trim().replace(/\s+/gu,' ').toLowerCase();
function validate(text:string,a:Language,b:Language){
 if(a===b)throw new Error('Seleziona due lingue diverse.');
 if(new TextEncoder().encode(text).length>MAX_FILE_BYTES)throw new Error('File oltre 8 MB: suddividere in lotti.');
}
function unique(pairs:Segment[]){
 const map=new Map<string,Segment>();let skipped=0;
 for(const {source,target} of pairs){
  const s=source.trim(),t=target.trim(),key=JSON.stringify([normal(s),normal(t)]);
  if(!s||!t||s.length>4000||t.length>4000||map.has(key)){skipped++;continue;}
  if(map.size>=MAX_SEGMENTS)throw new Error('Oltre 20.000 coppie: suddividere in lotti.');
  map.set(key,{source:s,target:t});
 }
 return {segments:[...map.values()],skipped};
}
export function parseTbx(text:string,a:Language,b:Language){
 validate(text,a,b);
 if(/<!ENTITY\b|<!DOCTYPE[^>]*\[/i.test(text))throw new Error('Entità XML o DTD interno non ammessi.');
 const d=new DOMParser().parseFromString(text.replace(/<!DOCTYPE[^>]*>/i,''),'application/xml');
 if(d.querySelector('parsererror')||!['tbx','martif'].includes(d.documentElement.localName))throw new Error('TBX non valido.');
 const pairs:Segment[]=[];
 for(const entry of Array.from(d.getElementsByTagName('*')).filter(e=>['termEntry','conceptEntry'].includes(e.localName))){
  const sets=Array.from(entry.getElementsByTagName('*')).filter(e=>['langSet','langSec'].includes(e.localName));
  const terms=(l:Language)=>sets.filter(e=>base(e.getAttribute('xml:lang')||e.getAttribute('lang')||'')===l).flatMap(e=>Array.from(e.getElementsByTagName('*')).filter(t=>t.localName==='term').map(t=>t.textContent?.trim()||'').filter(Boolean));
  for(const source of terms(a))for(const target of terms(b)){
    if(pairs.length>=MAX_SEGMENTS*4)throw new Error('Troppe combinazioni: suddividere il glossario.');
    pairs.push({source,target});
  }
 }
 return unique(pairs);
}
// RFC 4180-style quoted fields, multiline values, selectable delimiter.
export function parseDelimitedRows(input:string,delimiter:string){
 if(![',',';','\t'].includes(delimiter))throw new Error('Separatore non valido.');
 const rows:string[][]=[];let row:string[]=[],field='',quoted=false,closed=false;
 const text=input.replace(/^\uFEFF/,'');
 for(let i=0;i<text.length;i++){
  const c=text[i];
  if(quoted){if(c==='"'){if(text[i+1]==='"'){field+='"';i++;}else{quoted=false;closed=true;}}else field+=c;continue;}
  if(c===delimiter){row.push(field);field='';closed=false;continue;}
  if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;row.push(field);rows.push(row);row=[];field='';closed=false;if(rows.length>MAX_SEGMENTS*4)throw new Error('Troppe righe.');continue;}
  if(closed)throw new Error('Caratteri dopo campo tra virgolette.');
  if(c==='"'){if(field.length)throw new Error('Virgolette non valide.');quoted=true;}else field+=c;
 }
 if(quoted)throw new Error('Campo tra virgolette non chiuso.');
 if(field||row.length||closed){row.push(field);rows.push(row);}
 return rows;
}
export function parseGlossaryCsv(text:string,a:Language,b:Language,delimiter=','){
 validate(text,a,b);
 const rows=parseDelimitedRows(text,delimiter);const headers=rows.shift()?.map(v=>base(v.trim()))||[];
 const x=headers.indexOf(a),y=headers.indexOf(b);
 if(x<0||y<0)throw new Error('Intestazioni richieste: codici lingua, es. en,it,fr,es.');
 return unique(rows.map(r=>({source:r[x]||'',target:r[y]||''})));
}
export function findTerms(terms:Segment[],text:string){
 const q=normal(text);
 return terms.filter(t=>{const s=normal(t.source);if(!s)return false;const i=q.indexOf(s);if(i<0)return false;return !/[\p{L}\p{N}]/u.test(q[i-1]||'')&&!/[\p{L}\p{N}]/u.test(q[i+s.length]||'');});
}
