import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {AutonomousTranslationPanel} from './components/AutonomousTranslationPanel';
import {TranslationMemoryPanel} from './components/TranslationMemoryPanel';
import {LocalOperationsPanel} from './components/LocalOperationsPanel';
import {LocalAssistantPanel} from './components/LocalAssistantPanel';
import './index.css';
function App(){
 const [tab,setTab]=useState<'translate'|'resources'|'operations'|'assistant'>('operations');
 if(location.hostname!=='127.0.0.1'||location.port!=='4177')return <p>Workspace disponibile esclusivamente sul computer locale.</p>;
 return <main className="min-h-screen bg-background text-foreground"><div className="mx-auto max-w-5xl space-y-4 p-4 sm:p-8"><header className="rounded-2xl bg-[#102D33] p-6 text-white"><h1 className="text-2xl font-bold">NoeTom</h1><p className="text-sm text-teal-100">Professional AI Workspace · Linguist locale</p></header><nav className="flex flex-wrap gap-2"><button aria-pressed={tab==='operations'} onClick={()=>setTab('operations')} className="rounded-lg border px-4 py-2">Oggi e lavoro</button><button aria-pressed={tab==='translate'} onClick={()=>setTab('translate')} className="rounded-lg border px-4 py-2">Traduzioni</button><button aria-pressed={tab==='resources'} onClick={()=>setTab('resources')} className="rounded-lg border px-4 py-2">Memorie e lessico</button><button aria-pressed={tab==='assistant'} onClick={()=>setTab('assistant')} className="rounded-lg border px-4 py-2">Racconta e assistente</button></nav><div hidden={tab!=='assistant'}><LocalAssistantPanel/></div><div hidden={tab!=='operations'}><LocalOperationsPanel/></div><div hidden={tab!=='translate'}><AutonomousTranslationPanel/></div><div hidden={tab!=='resources'}><TranslationMemoryPanel/></div><p className="text-xs text-muted-foreground">Ambiente locale sperimentale, separato dal sito pubblico. Nessun servizio AI cloud. Non è un sistema multiutente.</p></div></main>;
}
createRoot(document.getElementById('root')!).render(<App/>);
