const {chromium}=require('playwright');
const URL='file:///home/user/mostly-viewed/magazin/werkstatt/zp9/klassiker/5-gipfelfest/index.html';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
  const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});
  const errs=[];p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});p.on('pageerror',e=>errs.push('PAGEERROR '+e.message));
  await p.goto(URL);
  const sc=()=>p.evaluate(()=>G.scene);
  const space=async()=>{await p.keyboard.press('Space');};
  console.log('scene',await sc());
  await space();console.log('scene',await sc());await space();console.log('scene',await sc());
  await sleep(1700);
  // --- Rudern: Kriterium 1
  await p.evaluate(()=>{window.D=G.cur;});
  let r=await p.evaluate(()=>{
    return new Promise(res=>{
      const d=G.cur,out={};
      const k=c=>window.dispatchEvent(new KeyboardEvent('keydown',{code:c}));
      const el=()=>performance.now()/1000-G.t0;
      // warte auf naechsten Takt-Mitte
      const go=()=>{
        k('ArrowLeft');out.a=d.thrust;
        setTimeout(()=>{k('ArrowLeft');out.b=d.thrust;
          setTimeout(()=>{k('ArrowLeft');out.c=d.thrust;
            setTimeout(()=>{k('ArrowRight');out.d=d.thrust;res(out);},300);},300);},300);
      };go();
    });});
  console.log('Rudern gleiche Taste (a=nach1.L, b=nach2.L, c=nach3.L, d=nach R):',JSON.stringify(r));
  // Rudern auf Takt: Bot
  await p.evaluate(()=>{
    const d=G.cur;d.thrust=0;d.lastKey=null;d.lastValid=-9;d.good=0;d.bad=0;
    let n=0;const k=c=>window.dispatchEvent(new KeyboardEvent('keydown',{code:c}));
    const tick=()=>{const el=performance.now()/1000-G.t0;if(el>=d.dur||G.scene!=='play')return;
      const nb=Math.ceil((el+0.02)/d.beat)*d.beat;
      setTimeout(()=>{k(n%2?'ArrowLeft':'ArrowRight');n++;tick();},(nb-el)*1000);};
    tick();
  });
  while(await sc()==='play')await sleep(300);
  const h0=await p.evaluate(()=>({hist:G.hist[0],good:D.good,bad:D.bad,same:D.same,thrust:D.thrust}));
  console.log('Rudern Bot',JSON.stringify(h0));
  await space();await space();await sleep(1700);
  // --- Glocke
  const gl=await p.evaluate(()=>new Promise(res=>{
    const d=G.cur;const log=[];let want=[true,false,true,true,false];
    const zoneSec=[];
    const loop=()=>{
      if(d.done||G.scene!=='play'){res({log,zoneSec,res:d.res,score:d.score()});return;}
      const t=performance.now()/1000;
      if(d.mode==='run'&&t>=d.rs+0.05){
        const u=d.u(t),off=Math.abs(u-d.zc),r=d.r;
        const wantHit=want[r];
        const ok=wantHit?off<d.w/2*0.9&&off<0.5:off>d.w/2+0.04;
        if(ok){
          zoneSec.push({r,speed:d.speed,wsec:d.w/d.speed});
          window.dispatchEvent(new KeyboardEvent('keydown',{code:'Space'}));
          const last=d.res[d.res.length-1];log.push({r,wantHit,u,zc:d.zc,w:d.w,off,hit:last.hit});
        }
      }
      requestAnimationFrame(loop);
    };loop();
  }));
  console.log('Glocke',JSON.stringify(gl));
  while(await sc()==='play')await sleep(200);
  await space();await space();await sleep(1700);
  // --- Kuerbis: Bot
  await p.keyboard.down('ArrowUp');await sleep(200);await p.keyboard.up('ArrowUp');
  for(let i=0;i<3;i++){
    await p.keyboard.down('Space');await sleep(600+i*100);await p.keyboard.up('Space');
    await sleep(4500);
  }
  while(await sc()==='play')await sleep(200);
  console.log('Kuerbis',JSON.stringify(await p.evaluate(()=>G.hist[2])));
  await space();await space();await sleep(1700);
  // --- Drache: Bot steuert auf Ringhoehe
  await p.evaluate(()=>{
    const d=G.cur;
    const loop=()=>{if(G.scene!=='play'||d.done)return;
      const next=d.rings.find(r=>d.wx<r.x+10);
      if(next){const e=next.y-d.y-d.vy*0.25;G.keys.ArrowUp=e<-8;G.keys.ArrowDown=e>8;}
      requestAnimationFrame(loop);};loop();});
  while(await sc()==='play')await sleep(200);
  console.log('Drache',JSON.stringify(await p.evaluate(()=>G.hist[3])));
  await space();console.log('scene',await sc());
  await sleep(300);
  console.log('Punkte',JSON.stringify(await p.evaluate(()=>G.points)));
  await p.screenshot({path:'/tmp/final.png'});
  console.log('Fehler',JSON.stringify(errs));
  await b.close();
})();
