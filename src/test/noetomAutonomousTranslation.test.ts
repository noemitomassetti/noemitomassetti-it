// @vitest-environment jsdom
import {describe,it,expect,vi} from 'vitest';
import {segmentDocument,reconstruct,retrieveEvidence,qualityChecks,translateRow,type LocalAI} from '../lib/autonomousTranslation';
import type {Memory} from '../lib/translationMemory';
const mem=(id:string,target:string):Memory=>({id,name:id,sourceLang:'en',targetLang:'it',domain:'technical',provenance:'synthetic test',license:'test only',importedAt:'2026-12-12',segments:[{source:'Safety valve',target}]});
describe('R100 local autonomous translation',()=>{
 it('preserves linebreaks and whitespace during reconstruction',()=>{const d=segmentDocument('  Safety valve.  Open it.\r\n\r\nCheck it.','en');expect(reconstruct(d.parts,d.segments)).toBe('  Safety valve.  Open it.\r\n\r\nCheck it.');});
 it('requires approval for final export',()=>{const d=segmentDocument('Safety valve','en');expect(()=>reconstruct(d.parts,d.segments,true)).toThrow();expect(reconstruct(d.parts,[{...d.segments[0],target:'Valvola di sicurezza',status:'approved'}],true)).toBe('Valvola di sicurezza');});
 it('detects conflicting exact matches and separates glossary',()=>{const r=retrieveEvidence([mem('tm:a','Valvola di sicurezza'),mem('tm:b','Valvola di sfogo'),mem('term:a','Valvola di sicurezza')],'Safety valve','en','it','technical');expect(r.conflicting).toBe(true);expect(r.matches).toHaveLength(2);expect(r.terms).toHaveLength(1);});
 it('flags missing numbers and placeholders',()=>{expect(qualityChecks('Open {0} at 20 bar','Aprire a 10 bar',[])).toHaveLength(4);});
 it('passes retrieved references to both AI stages and never autoapproves',async()=>{const ai=vi.fn<LocalAI>().mockResolvedValue({translation:'Valvola di sicurezza',issues:[]});const d=segmentDocument('Safety valve','en');const r=await translateRow(d.segments[0],[mem('tm:a','Valvola di sicurezza')],'en','it','technical',ai);expect(ai).toHaveBeenCalledTimes(2);expect(ai.mock.calls[0][0][1].content).toContain('Valvola di sicurezza');expect(r.status).toBe('review');expect(r.evidence).toHaveLength(1);});
 it('does not simulate successful translation if AI is unavailable',async()=>{const ai:LocalAI=async()=>{throw new Error('offline');};const r=await translateRow(segmentDocument('Safety valve','en').segments[0],[],'en','it','',ai);expect(r.status).toBe('error');expect(r.issues).toContain('offline');});
});
