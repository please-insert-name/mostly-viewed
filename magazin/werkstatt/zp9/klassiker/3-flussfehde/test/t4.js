// Bot spielt Salweide ueber die echte Oberflaeche (Funktionen) ; misst Spielende
const {chromium}=require('playwright');
const url='file://'+process.cwd()+'/index.html';
const hit=process.argv[2]!=='nohit';
(async()=>{
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto(url);await p.waitForTimeout(200);
await p.evaluate(()=>{F.fast=true;});
const res=[];
for(let g=0;g<1;g++){
  await p.evaluate(s=>{F.seed(s);F.newGame();},906+g);
  let done=null;
  for(let i=0;i<4000&&!done;i++){
    const st=await p.evaluate((hit)=>{
      const S=F.S;
      if(S.phase==='player'&&!S.duel){
        const e=r=>[...F.REG[r].nb].filter(x=>S.owner[x]!==0);
        const own=[...Array(10).keys()].filter(r=>S.owner[r]===0);
        // kaufen: im Landstrich neben dem schwaechsten Feind
        while(S.gold[0]>0){let best=own[0],bt=1e9;for(const r of own)for(const x of e(r))if(S.troops[x]<bt){bt=S.troops[x];best=r;}S.sel=best;F.buy();}
        // ein Angriff
        let pick=null,bt=1e9;
        for(const r of own)if(S.ready[r]>0)for(const x of e(r))if(S.ready[r]+2>S.troops[x]&&S.troops[x]<bt){bt=S.troops[x];pick={r,x};}
        if(pick){S.sel=pick.r;F.clickRegion(pick.x);return {ph:'duel'};}
        F.endPlayerTurn();
      }else if(S.duel&&S.duel.human&&S.duel.phase==='run'){
        const d=S.duel;d.pos=hit?d.zone.s+d.zone.w/2:(d.zone.s>0.5?0.02:0.98);
        window.dispatchEvent(new KeyboardEvent('keydown',{code:'Space'}));
      }else if(S.phase==='interlude')F.startRound();
      return {ph:S.phase,round:S.round,over:S.over,counts:[0,1,2,3,4].map(F.count)};
    },hit);
    if(st.ph==='over')done={g,rounds:st.round,winner:st.over.house,counts:st.counts};
    await p.waitForTimeout(8);
  }
  res.push(done||{g,stuck:true,state:await p.evaluate(()=>{const S=F.S;return {ph:S.phase,round:S.round,duel:S.duel&&{ph:S.duel.phase,t:S.duel.t,h:S.duel.human},troops:S.troops,ready:S.ready,owner:S.owner,gold:S.gold}})});
  console.log(JSON.stringify(res[res.length-1]));
}
console.log('errs',errs);await b.close();})();
