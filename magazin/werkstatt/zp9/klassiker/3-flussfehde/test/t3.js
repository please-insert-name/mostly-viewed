const {chromium}=require('playwright');
const url='file://'+process.cwd()+'/index.html';
(async()=>{
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});
const errs=[];p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});p.on('pageerror',e=>errs.push('PE '+e.message));
await p.goto(url);await p.waitForTimeout(300);
await p.evaluate(()=>{F.fast=true;});
const out=[];
for(let g=0;g<12;g++){
  await p.evaluate(s=>{F.seed(s);F.newGame();},500+g);
  let rounds=0,max=0;
  for(let i=0;i<400;i++){
    const st=await p.evaluate(()=>{const S=F.S;
      if(S.phase==='player'){ // Spieler: kauft in Grenzlandstrich, greift schwaechsten an
        for(let k=0;k<S.gold[0];k++){} 
        const own=[...Array(10).keys()].filter(r=>S.owner[r]===0);
        while(S.gold[0]>0&&own.length){S.sel=own[0];F.buy();}
        F.endPlayerTurn();}
      else if(S.phase==='interlude')F.startRound();
      return {ph:S.phase,round:S.round,over:S.over&&S.over.text,counts:[0,1,2,3,4].map(F.count)};});
    rounds=st.round;
    if(st.ph==='over'){out.push({g,rounds,over:st.over,counts:st.counts,max:Math.max(...st.counts)});break;}
    await p.waitForTimeout(30);
    if(i===399)out.push({g,rounds,notended:true,counts:st.counts});
  }
}
console.log(JSON.stringify(out,null,0));
// Combat-Test: Bonus wirkt
console.log(JSON.stringify(await p.evaluate(()=>{
  F.seed(1);F.newGame();const S=F.S;const r=[];
  for(const [n,d,bo] of [[2,2,0],[2,2,2],[3,2,0],[1,3,0],[1,3,2],[4,0,0],[3,4,2]]){
    const a=[...Array(10).keys()].find(x=>S.owner[x]===0);const t=[...F.REG[a].nb].find(x=>S.owner[x]!==0);
    const def=S.owner[t];S.troops[t]=d;S.ready[t]=d;
    F.resolveCombat(a,t,n,bo,0);r.push({n,d,bo,newOwner:S.owner[t]===0?'Angreifer':'Verteidiger',troops:S.troops[t]});S.owner[t]=def;
    if(S.phase==='over')S.phase='player';
  }return r;})));
console.log(errs);await b.close();})();
