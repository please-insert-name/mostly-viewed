const {chromium}=require('playwright');
const url='file://'+process.cwd()+'/index.html';
(async()=>{
const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:1280,height:800},deviceScaleFactor:2});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto(url);await p.waitForTimeout(300);
await p.evaluate(()=>F.seed(906));
await p.mouse.click(460,638);await p.waitForTimeout(200); // Spiel beginnen
const pos=id=>p.evaluate(i=>{const g=F.REG[i];return [20+g.cx,80+g.cy];},id);
// Runde 1: Salweide-Landstrich mit Feindnachbar waehlen, kaufen, angreifen
const plan=await p.evaluate(()=>{const S=F.S;for(let a=0;a<10;a++)if(S.owner[a]===0)for(const nb of F.REG[a].nb)if(S.owner[nb]!==0)return {a,nb};});
let [x,y]=await pos(plan.a);await p.mouse.click(x,y);await p.waitForTimeout(100);
await p.mouse.click(1090,492);await p.waitForTimeout(100);await p.mouse.click(1090,492);await p.waitForTimeout(100);
[x,y]=await pos(plan.nb);await p.mouse.click(x,y);
await p.waitForTimeout(700);
await p.screenshot({path:'bild-1.png'});
// Duell spielen: Leertaste im gruenen Bereich
await p.evaluate(()=>{const d=F.S.duel;d.pos=d.zone.s+d.zone.w/2;});
await p.keyboard.press('Space');
await p.waitForTimeout(3200);
// weiter bis Runde 4 per Bot (schnell), dann echte Ansicht
await p.evaluate(()=>{F.fast=true;});
for(let i=0;i<400;i++){
  const st=await p.evaluate(()=>{const S=F.S;
    if(S.phase==='player'&&!S.duel){
      if(S.round>=4)return 'ready';
      const own=[...Array(10).keys()].filter(r=>S.owner[r]===0);
      while(S.gold[0]>0&&own.length){S.sel=own[0];F.buy();}
      F.endPlayerTurn();
    }else if(S.duel&&S.duel.human&&S.duel.phase==='run'){S.duel.pos=S.duel.zone.s+0.05;window.dispatchEvent(new KeyboardEvent('keydown',{code:'Space'}));}
    else if(S.phase==='interlude'){F.startRound();}
    else if(S.phase==='over')return 'over';
    return S.phase;});
  if(st==='ready'||st==='interlude'||st==='over'){console.log('stop',st);break;}
  await p.waitForTimeout(10);
}
await p.evaluate(()=>{F.fast=false;});
await p.waitForTimeout(300);
{const pl=await p.evaluate(()=>{const S=F.S;let best=null;for(let a=0;a<10;a++)if(S.owner[a]===0&&S.ready[a]>0)best=a;if(best===null)best=[...Array(10).keys()].find(r=>S.owner[r]===0);return [20+F.REG[best].cx,80+F.REG[best].cy];});
await p.mouse.click(pl[0],pl[1]);await p.mouse.move(pl[0]+300,pl[1]-40);await p.waitForTimeout(300);}
await p.screenshot({path:'bild-2.png'});
console.log(JSON.stringify(await p.evaluate(()=>({ph:F.S.phase,r:F.S.round,sel:F.S.sel}))));
// Spielende: aktiver Bot mit Seed 901
await p.evaluate(()=>{F.fast=true;F.seed(901);F.newGame();});
for(let i=0;i<2000;i++){
  const st=await p.evaluate(()=>{
    const S=F.S;
    if(S.phase==='player'&&!S.duel){
      const e=r=>[...F.REG[r].nb].filter(x=>S.owner[x]!==0);
      const own=[...Array(10).keys()].filter(r=>S.owner[r]===0);
      while(S.gold[0]>0){let best=own[0],bt=1e9;for(const r of own)for(const x of e(r))if(S.troops[x]<bt){bt=S.troops[x];best=r;}S.sel=best;F.buy();}
      let pick=null,bt=1e9;
      for(const r of own)if(S.ready[r]>0)for(const x of e(r))if(S.ready[r]+2>S.troops[x]&&S.troops[x]<bt){bt=S.troops[x];pick={r,x};}
      if(pick){S.sel=pick.r;F.clickRegion(pick.x);}else F.endPlayerTurn();
    }else if(S.duel&&S.duel.human&&S.duel.phase==='run'){const d=S.duel;d.pos=d.zone.s+d.zone.w/2;window.dispatchEvent(new KeyboardEvent('keydown',{code:'Space'}));}
    else if(S.phase==='interlude')F.startRound();
    return S.phase;});
  if(st==='over')break;await p.waitForTimeout(8);
}
await p.evaluate(()=>{F.fast=false;});await p.waitForTimeout(300);
await p.screenshot({path:'bild-3.png'});
console.log(errs);await b.close();})();
