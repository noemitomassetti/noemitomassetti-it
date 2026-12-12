// @vitest-environment node
import {describe,it,expect} from 'vitest';
import * as o from '../lib/localOperations';
import {draftProfessional,ASSISTANT_MODES,type AssistantMode} from '../lib/localAssistant';
function fixture(){const w=o.addClient(o.emptyWorkspace(),'Cliente demo','demo@example.test','it');const p=o.addProject(w,w.clients[0].id,'Incarico demo','2026-12-12');return o.addTask(p,p.projects[0].id,'Revisione','2026-12-11');}
describe('Local operations R100',()=>{
 it('rejects duplicate email',()=>expect(()=>o.addClient(fixture(),'Duplicate','DEMO@example.test','it')).toThrow());
 it('rejects orphan project or task',()=>{expect(()=>o.addProject(o.emptyWorkspace(),'missing','Demo','')).toThrow();expect(()=>o.addTask(o.emptyWorkspace(),'missing','Demo','')).toThrow();});
 it('rejects invalid date',()=>{const w=fixture();expect(()=>o.addProject(w,w.clients[0].id,'Demo','2026-02-31')).toThrow();});
 it('shows overdue and due-today items',()=>{const w=fixture();expect(o.radar(w,'2026-12-12')).toHaveLength(2);expect(o.radar(o.toggleTask(w,w.tasks[0].id),'2026-12-12')).toHaveLength(1);});
 it('prevents premature closure',()=>{const w=fixture();expect(()=>o.setProjectState(w,w.projects[0].id,'closed')).toThrow();expect(o.setProjectState(o.toggleTask(w,w.tasks[0].id),w.projects[0].id,'closed').projects[0].state).toBe('closed');});
 it('logs valid time only',()=>{const w=fixture();expect(o.logTime(w,w.projects[0].id,90,'Test','2026-12-12').time[0].minutes).toBe(90);expect(()=>o.logTime(w,w.projects[0].id,-1,'Test','2026-12-12')).toThrow();});
 it('encrypts and rejects incorrect password',async()=>{const w=fixture(),pw='test-only-password-123';const raw=await o.encryptWorkspace(w,pw);expect(raw).not.toContain('Cliente demo');expect(await o.decryptWorkspace(raw,pw)).toEqual(w);await expect(o.decryptWorkspace(raw,'incorrect-password')).rejects.toThrow();});
 it('rejects tampered ciphertext',async()=>{const pw='test-only-password-123';const e=JSON.parse(await o.encryptWorkspace(fixture(),pw));e.cipher[0]^=1;await expect(o.decryptWorkspace(JSON.stringify(e),pw)).rejects.toThrow();});
});
describe('Assistant R100',()=>{
 it('supports all seven modes as drafts',async()=>{for(const mode of Object.keys(ASSISTANT_MODES) as AssistantMode[]){const result=await draftProfessional(mode,'fr','Example input','Example reference',async messages=>{expect(messages[0].content).toContain('French');expect(messages[0].content).toContain('Never claim to send');expect(JSON.parse(messages[1].content)).toEqual({input:'Example input',reference:'Example reference'});return {translation:'Brouillon',issues:[]};});expect(result.draft).toBe('Brouillon');}});
 it('rejects invalid input',async()=>{const ai=async()=>{throw Error('must not call');};await expect(draftProfessional('toString' as AssistantMode,'it','x','',ai)).rejects.toThrow('Modalità');await expect(draftProfessional('reply','it',' ','',ai)).rejects.toThrow('testo');});
 it('propagates unavailable model',async()=>await expect(draftProfessional('reply','it','example','',async()=>{throw Error('offline');})).rejects.toThrow('offline'));
});
