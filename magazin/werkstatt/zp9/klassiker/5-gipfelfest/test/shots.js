const {chromium}=require('playwright');
const DIR='/home/user/mostly-viewed/magazin/werkstatt/zp9/klassiker/5-gipfelfest/';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
  const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800},deviceScaleFactor:2});
  const errs=[];p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+DIR+'index.html');
  const sc=()=>p.evaluate(()=>G.scene);
  const space=()=>p.keyboard.press('Space');
  await space();await space();await sleep(1700);
  await p.evaluate(()=>{const d=G.cur;let n=0;const k=c=>window.dispatchEvent(new KeyboardEvent('keydown',{code:c}));
    const tick=()=>{const el=performance.now()/1000-G.t0;if(el>=d.dur||G.scene!=='play')return;
      const nb=Math.ceil((el+0.02)/d.beat)*d.beat;setTimeout(()=>{k(n%2?'ArrowLeft':'ArrowRight');n++;tick();},(nb-el)*1000);};tick();});
  await sleep(11000);
  await p.screenshot({path:DIR+'bild-1.png'});
  while(await sc()==='play')await sleep(200);
  await space();await space();await sleep(1700);
  // Glocke
  await p.evaluate(()=>{const d=G.cur;const loop=()=>{if(d.done||G.scene!=='play')return;const t=performance.now()/1000;
    if(d.mode==='run'&&t>=d.rs+0.05&&Math.abs(d.u(t)-d.zc)<d.w/2*0.7)window.dispatchEvent(new KeyboardEvent('keydown',{code:'Space'}));requestAnimationFrame(loop);};loop();});
  await sleep(9000);await p.screenshot({path:'/tmp/glocke.png'});
  while(await sc()==='play')await sleep(200);
  await space();await space();await sleep(1700);
  // Kuerbis
  await p.keyboard.down('ArrowUp');await sleep(100);await p.keyboard.up('ArrowUp');
  await p.keyboard.down('Space');await sleep(900);await p.keyboard.up('Space');await sleep(1300);
  await p.screenshot({path:'/tmp/kuerbis.png'});
  while(await sc()==='play'){await p.keyboard.down('Space');await sleep(900);await p.keyboard.up('Space');await sleep(4200);}
  await space();await space();await sleep(1700);
  // Drache
  await p.evaluate(()=>{const d=G.cur;const loop=()=>{if(G.scene!=='play'||d.done)return;
      const next=d.rings.find(r=>d.wx<r.x+10);if(next){const e=next.y-d.y-d.vy*0.25;G.keys.ArrowUp=e<-8;G.keys.ArrowDown=e>8;}
      requestAnimationFrame(loop);};loop();});
  await sleep(11000);
  await p.screenshot({path:DIR+'bild-2.png'});
  while(await sc()==='play')await sleep(200);
  await sleep(1200);await p.screenshot({path:'/tmp/result.png'});
  await space();await sleep(500);
  await p.screenshot({path:DIR+'bild-3.png'});
  console.log(await sc(),JSON.stringify(errs));
  await b.close();
})();
