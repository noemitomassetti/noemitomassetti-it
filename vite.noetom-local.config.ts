// Standalone loopback-only Vite entry. Never included in the public website deployment.
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
const PORT=4177;
const HOST='127.0.0.1:'+PORT;
const ORIGIN='http://'+HOST;
const MODEL=process.env.NOETOM_OLLAMA_MODEL?.trim()||'';
function json(res:ServerResponse,status:number,body:unknown){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(body));}
async function handle(req:IncomingMessage,res:ServerResponse){
 if(req.headers.host!==HOST||req.headers.origin!==ORIGIN||req.method!=='POST'||!req.headers['content-type']?.startsWith('application/json')){json(res,403,{error:'Richiesta locale non autorizzata.'});return;}
 if(!MODEL){json(res,503,{error:'Configura NOETOM_OLLAMA_MODEL con un modello locale installato e con licenza verificata.'});return;}
 let input='';
 try{
  for await(const chunk of req){input+=String(chunk);if(Buffer.byteLength(input)>180000){json(res,413,{error:'Richiesta troppo grande.'});return;}}
  const payload=JSON.parse(input);
  const m=payload.messages;
  if(!Array.isArray(m)||m.length!==2||m[0]?.role!=='system'||m[1]?.role!=='user'||!m.every((x:unknown)=>typeof (x as {content?:unknown})?.content==='string')){json(res,400,{error:'Messaggi non validi.'});return;}
  const abort=new AbortController();const timeout=setTimeout(()=>abort.abort(),180000);
  const onClose=()=>abort.abort();res.once('close',onClose);
  try{
   const result=await fetch('http://127.0.0.1:11434/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model:MODEL,messages:m,stream:false,format:'json',options:{temperature:0.1,num_predict:4096}}),signal:abort.signal,redirect:'error'});
   if(!result.ok){json(res,502,{error:'Ollama non ha restituito una risposta valida (HTTP '+result.status+').'});return;}
   const upstream=await result.json();const data=JSON.parse(upstream.message?.content||'');
   if(typeof data.translation!=='string'||!data.translation.trim()||data.translation.length>30000||!Array.isArray(data.issues)||!data.issues.every((x:unknown)=>typeof x==='string')){json(res,502,{error:'Formato di risposta AI non valido.'});return;}
   json(res,200,{translation:data.translation,issues:data.issues.slice(0,100).map((s:string)=>s.slice(0,1000))});
  }finally{clearTimeout(timeout);res.off('close',onClose);}
 }catch{if(!res.destroyed&&!res.headersSent)json(res,502,{error:'Motore locale non raggiungibile, richiesta non valida o tempo limite superato. Nessun fallback cloud.'});}
}
function localBridge():Plugin{return {name:'noetom-local-bridge',configureServer(server){
 server.middlewares.use((req,res,next)=>{
  if(req.headers.host!==HOST){json(res,403,{error:'Utilizzare esclusivamente http://'+HOST});return;}
  res.setHeader('Referrer-Policy','no-referrer');res.setHeader('X-Frame-Options','DENY');
  if(req.url?.split('?')[0]==='/__noetom_local/translate'){void handle(req,res);return;}
  next();
 });
}};}
export default defineConfig({plugins:[localBridge(),react()],resolve:{alias:{'@':path.resolve(__dirname,'src')}},server:{host:'127.0.0.1',port:PORT,strictPort:true,cors:false,open:'/noetom-local.html',fs:{strict:true,deny:['**/.env','**/.env.*','**/*.{crt,pem}','**/.git/**','**/data/**','**/backups/**']}},build:{outDir:'dist-noetom-local',rollupOptions:{input:path.resolve(__dirname,'noetom-local.html')}}});
