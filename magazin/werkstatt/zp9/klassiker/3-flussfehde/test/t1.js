const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});
const errs=[];p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});p.on('pageerror',e=>errs.push('PE '+e.message));
await p.goto('file://'+process.cwd()+'/index.html');await p.waitForTimeout(500);
const g=await p.evaluate(()=>{const R=F.REG;return R.map(r=>({n:r.n,nb:[...r.nb]}))});
console.log(JSON.stringify(g));
await p.screenshot({path:'/tmp/claude-0/-home-user-mostly-viewed/d0fe0885-228d-5787-a5cf-b77a50939842/scratchpad/s3a.png'});
console.log(errs);await b.close();})();
