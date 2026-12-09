const {chromium}=require('playwright');
const url='file://'+process.cwd()+'/index.html';
(async()=>{
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});
const errs=[];p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});p.on('pageerror',e=>errs.push('PE '+e.message));
await p.goto(url);await p.waitForTimeout(300);
// Kriterium 1: Zuege nur in Nachbarn
const k1=await p.evaluate(()=>{
  F.seed(7);F.newGame();const S=F.S;let bad=0,okAdj=0,tested=0;
  for(let a=0;a<10;a++)for(let c=0;c<10;c++){
    if(a===c)continue;
    // gleicher Besitzer erzwingen, damit nur die Nachbarschaft pruefbar ist
    const sv=S.owner.slice();S.owner[c]=S.owner[a];S.troops[a]=3;S.ready[a]=3;S.troops[c]=0;
    const t0=S.troops.slice();const res=F.moveTroops(a,c,1);tested++;
    if(res!==F.adjacent(a,c))bad++;
    if(res){okAdj++;if(S.troops[c]!==1)bad++;}else if(S.troops[c]!==0||S.troops[a]!==3)bad++;
    S.owner=sv;
  }
  return {tested,bad,okAdj};
});
console.log('K1 moveTroops',JSON.stringify(k1));
// K1 per Maus: Klicks auf Nicht-Nachbarn
const k1b=await p.evaluate(()=>{
  F.seed(7);F.newGame();const S=F.S;let moved=0,t=0;
  for(let a=0;a<10;a++){ if(S.owner[a]!==0)continue;
    for(let c=0;c<10;c++){ if(c===a||F.adjacent(a,c)||S.owner[c]!==0)continue;
      S.troops[a]=4;S.ready[a]=4;S.sel=a;const tc=S.troops[c];F.clickRegion(c);t++;if(S.troops[c]!==tc)moved++;S.sel=null;}}
  return {t,moved};
});
console.log('K1 clickRegion Nicht-Nachbar',JSON.stringify(k1b));
// Kriterium 2: Leertaste
const res={in:{n:0,bad:0},out:{n:0,bad:0}};
for(let trial=0;trial<240;trial++){
  const r=await p.evaluate((trial)=>{
    F.fast=true;F.seed(1000+trial);F.newGame();const S=F.S;
    for(let a=0;a<10;a++)if(S.owner[a]===0){S.troops[a]=3;S.ready[a]=3;S.sel=a;
      for(const nb of F.REG[a].nb)if(S.owner[nb]!==0){F.clickRegion(nb);break;}
      if(S.duel)break;}
    const d=S.duel;if(!d||d.phase!=='run')return null;
    const z=d.zone;let pos,inside;
    const m=trial%6;
    if(m===0){pos=z.s;inside=true;}else if(m===1){pos=z.s+z.w;inside=true;}
    else if(m===2){pos=z.s-0.0001;inside=false;}else if(m===3){pos=z.s+z.w+0.0001;inside=false;}
    else if(m===4){pos=z.s+z.w*Math.random();inside=true;}
    else{do{pos=Math.random();}while(pos>=z.s&&pos<=z.s+z.w);inside=false;}
    d.pos=pos;
    window.dispatchEvent(new KeyboardEvent('keydown',{code:'Space',key:' '}));
    const bonus=d.bonus;
    return {inside,bonus,pressed:d.phase==='show'};
  },trial);
  if(r){const k=r.inside?'in':'out';res[k].n++;const exp=r.inside?2:0;if(r.bonus!==exp||!r.pressed)res[k].bad++;}
}
console.log('K2',JSON.stringify(res));
// echte Tastatur mit echtem Rahmen
await p.evaluate(()=>{F.fast=false;F.seed(5);F.newGame();const S=F.S;
  for(let a=0;a<10;a++)if(S.owner[a]===0){S.troops[a]=3;S.ready[a]=3;S.sel=a;for(const nb of F.REG[a].nb)if(S.owner[nb]!==0){F.clickRegion(nb);return;}}});
await p.waitForTimeout(500);
await p.keyboard.press('Space');
console.log('real key', JSON.stringify(await p.evaluate(()=>({ph:F.S.duel&&F.S.duel.phase,pos:F.S.duel&&F.S.duel.pos,z:F.S.duel&&F.S.duel.zone,bonus:F.S.duel&&F.S.duel.bonus}))));
console.log('errs',errs);
await b.close();})();
