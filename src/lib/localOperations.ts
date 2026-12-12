export type Client={id:string;name:string;email:string;language:string};
export type Project={id:string;clientId:string;title:string;due:string;state:'open'|'review'|'closed'};
export type Task={id:string;projectId:string;title:string;due:string;done:boolean};
export type TimeEntry={id:string;projectId:string;minutes:number;description:string;day:string};
export type Workspace={version:1;clients:Client[];projects:Project[];tasks:Task[];time:TimeEntry[]};
export const emptyWorkspace=():Workspace=>({version:1,clients:[],projects:[],tasks:[],time:[]});
const bounded=(s:string,n:number)=>{const v=s.trim();if(!v||v.length>n)throw Error('Campo obbligatorio o troppo lungo.');return v;};
const date=(v:string)=>{if(v&&(!/^\d{4}-\d{2}-\d{2}$/.test(v)||!Number.isFinite(Date.parse(v))||new Date(v).toISOString().slice(0,10)!==v))throw Error('Data non valida.');return v;};
const uid=()=>crypto.randomUUID();
export function addClient(w:Workspace,name:string,email:string,language:string):Workspace{
 name=bounded(name,150);email=email.trim();if(email&&(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>254))throw Error('Email non valida.');
 if(!['it','en','fr','es'].includes(language))throw Error('Lingua non valida.');
 if(email&&w.clients.some(c=>c.email.toLowerCase()===email.toLowerCase()))throw Error('Cliente già presente con questa email.');
 return {...w,clients:[...w.clients,{id:uid(),name,email,language}]};
}
export function addProject(w:Workspace,clientId:string,title:string,due:string):Workspace{
 if(!w.clients.some(c=>c.id===clientId))throw Error('Selezionare un cliente esistente.');
 return {...w,projects:[...w.projects,{id:uid(),clientId,title:bounded(title,200),due:date(due),state:'open'}]};
}
export function addTask(w:Workspace,projectId:string,title:string,due:string):Workspace{
 if(!w.projects.some(p=>p.id===projectId&&p.state!=='closed'))throw Error('Selezionare un progetto aperto.');
 return {...w,tasks:[...w.tasks,{id:uid(),projectId,title:bounded(title,300),due:date(due),done:false}]};
}
export function toggleTask(w:Workspace,id:string):Workspace{return {...w,tasks:w.tasks.map(t=>t.id===id?{...t,done:!t.done}:t)};}
export function setProjectState(w:Workspace,id:string,state:Project['state']):Workspace{
 if(state==='closed'&&w.tasks.some(t=>t.projectId===id&&!t.done))throw Error('Completare prima le attività aperte.');
 return {...w,projects:w.projects.map(p=>p.id===id?{...p,state}:p)};
}
export function logTime(w:Workspace,projectId:string,minutes:number,description:string,day:string):Workspace{
 if(!w.projects.some(p=>p.id===projectId))throw Error('Progetto non trovato.');
 if(!Number.isInteger(minutes)||minutes<=0||minutes>1440)throw Error('Inserire da 1 a 1440 minuti.');
 if(!day)throw Error('Indicare il giorno.');
 return {...w,time:[...w.time,{id:uid(),projectId,minutes,description:bounded(description,300),day:date(day)}]};
}
export function radar(w:Workspace,today:string){
 date(today);
 const projects=w.projects.filter(p=>p.state!=='closed'&&p.due&&p.due<=today).map(p=>({id:p.id,title:p.title,due:p.due,kind:'project' as const}));
 const tasks=w.tasks.filter(t=>!t.done&&t.due&&t.due<=today).map(t=>({id:t.id,title:t.title,due:t.due,kind:'task' as const}));
 return [...projects,...tasks].sort((a,b)=>a.due.localeCompare(b.due));
}
const KEY='noetom-local-vault-v1';
type Envelope={version:1;salt:number[];iv:number[];cipher:number[]};
const enc=new TextEncoder();
async function derive(password:string,salt:Uint8Array<ArrayBuffer>){
 if(password.length<12)throw Error('Usare una passphrase di almeno 12 caratteri.');
 const k=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
}
export function vaultExists(){return localStorage.getItem(KEY)!==null;}
export async function encryptWorkspace(w:Workspace,password:string):Promise<string>{
 const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
 const k=await derive(password,salt);const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv},k,enc.encode(JSON.stringify(w)));
 const envelope:Envelope={version:1,salt:[...salt],iv:[...iv],cipher:[...new Uint8Array(cipher)]};
 return JSON.stringify(envelope);
}
export async function decryptWorkspace(raw:string,password:string):Promise<Workspace>{
 const e=JSON.parse(raw) as Envelope;
 if(e.version!==1||!Array.isArray(e.salt)||e.salt.length!==16||!Array.isArray(e.iv)||e.iv.length!==12||!Array.isArray(e.cipher)||e.cipher.length>4000000)throw Error('Archivio non valido.');
 const k=await derive(password,Uint8Array.from(e.salt));
 const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:Uint8Array.from(e.iv)},k,Uint8Array.from(e.cipher));
 const w=JSON.parse(new TextDecoder().decode(bytes)) as Workspace;
 if(w.version!==1||![w.clients,w.projects,w.tasks,w.time].every(Array.isArray))throw Error('Schema archivio non valido.');
 return w;
}
export async function readVault(password:string){const raw=localStorage.getItem(KEY);return raw===null?emptyWorkspace():decryptWorkspace(raw,password);}
export async function writeVault(w:Workspace,password:string){const raw=await encryptWorkspace(w,password);localStorage.setItem(KEY,raw);}
export function encryptedBackup(){return localStorage.getItem(KEY);}
