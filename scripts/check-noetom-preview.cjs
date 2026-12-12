// Only compile the local application on its own non-production preview branch.
// The private app bundle is never added to the public site output.
const {execFileSync}=require('node:child_process');
const {mkdtempSync,rmSync}=require('node:fs');
const {tmpdir}=require('node:os');
const {join,resolve}=require('node:path');
if(process.env.VERCEL_ENV==='preview'&&process.env.VERCEL_GIT_COMMIT_REF==='noetom-private-tm-recovery'){
 const out=mkdtempSync(join(tmpdir(),'noetom-check-'));
 try{
  console.log('[NoeTom] standalone React compilation');
  execFileSync(process.execPath,[resolve('node_modules/vite/bin/vite.js'),'build','--config','vite.noetom-local.config.ts','--outDir',out],{stdio:'inherit'});
  console.log('[NoeTom] UI smoke tests');
  execFileSync(process.execPath,[resolve('node_modules/vitest/vitest.mjs'),'run','src/test/noetomDashboard.test.tsx'],{stdio:'inherit'});
  console.log('[NoeTom] isolated compilation and UI smoke tests passed');
 }finally{rmSync(out,{recursive:true,force:true});}
}
