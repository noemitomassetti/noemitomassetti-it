// @vitest-environment jsdom
import {describe,it,expect} from 'vitest';
import {parseTmx, searchMemories, type Memory} from '../lib/translationMemory';
import {parseTbx,parseGlossaryCsv,findTerms} from '../lib/terminologyImport';
import {alignConceptCsv} from '../lib/conceptAlignment';
import {LANGUAGE_RESOURCE_CATALOG} from '../lib/languageResourceCatalog';
describe('NoeTom language resources',()=>{
 it('imports exact bilingual TMX and skips duplicate units',()=>{
  const tu='<tu><tuv xml:lang="en"><seg>Safety valve</seg></tuv><tuv xml:lang="it"><seg>Valvola di sicurezza</seg></tuv></tu>';
  const result=parseTmx('<tmx version="1.4"><body>'+tu+tu+'</body></tmx>','en','it');
  expect(result.segments).toEqual([{source:'Safety valve',target:'Valvola di sicurezza'}]);expect(result.skipped).toBe(1);
 });
 it('rejects internal XML entity declarations',()=>expect(()=>parseTmx('<!DOCTYPE tmx [<!ENTITY x "test">]><tmx/>','en','it')).toThrow());
 it('imports TBX concepts',()=>{
  const result=parseTbx('<tbx><text><body><conceptEntry id="c1"><langSec xml:lang="en"><termSec><term>valve</term></termSec></langSec><langSec xml:lang="it"><termSec><term>valvola</term></termSec></langSec></conceptEntry></body></text></tbx>','en','it');
  expect(result.segments[0]).toEqual({source:'valve',target:'valvola'});
 });
 it('parses quoted CSV and finds whole terms',()=>{
  const {segments}=parseGlossaryCsv('en,it\n"pressure, maximum","pressione massima"\nvalve,valvola','en','it');
  expect(segments).toHaveLength(2);expect(findTerms(segments,'The valve is open.')).toEqual([{source:'valve',target:'valvola'}]);expect(findTerms(segments,'valveless')).toEqual([]);
 });
 it('aligns concepts by ID even when reordered',()=>{
  const a='conceptUri,preferredLabel\na,engineer\nb,translator',b='conceptUri,preferredLabel\nb,traduttore\na,ingegnere';
  expect(alignConceptCsv(a,b,'conceptUri','preferredLabel').segments).toEqual([{source:'engineer',target:'ingegnere'},{source:'translator',target:'traduttore'}]);
 });
 it('rejects conflicting labels on same concept',()=>expect(()=>alignConceptCsv('id,label\na,one\na,two','id,label\na,uno','id','label')).toThrow());
 it('returns exact matches with provenance and respects language direction',()=>{
  const m:Memory={id:'tm:1',name:'Test',sourceLang:'en',targetLang:'it',domain:'Test',provenance:'Fixture',license:'Synthetic',importedAt:'2026-12-12',segments:[{source:'Safety valve',target:'Valvola di sicurezza'}]};
  expect(searchMemories([m],'Safety valve','en','it')[0].score).toBe(100);expect(searchMemories([m],'Safety valve','it','en')).toEqual([]);
 });
 it('does not present SciPar as commercial-ready',()=>expect(LANGUAGE_RESOURCE_CATALOG.find(x=>x.name==='SciPar')?.rights).toBe('reference'));
});
