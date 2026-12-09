const { chromium } = require('playwright');
const url = 'file://' + require('path').resolve(__dirname, '../index.html');
const out = require('path').resolve(__dirname, '..');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type()==='error' && errs.push(m.text()));
  await p.goto(url); await p.keyboard.press('Enter');
  for (const k of ['ArrowRight','ArrowUp','ArrowUp','ArrowUp']) await p.keyboard.press(k);
  await p.waitForTimeout(300);
  await p.screenshot({ path: out + '/bild-1.png' });
  // Kampf 3 Gegner, Runde 1: Marschlied, dann Runde 2 mitten in der Wahl
  await p.evaluate(() => { NM.setPos('cell', 3, 7); NM.startBattle(['ratte','pilz','knecht'], false); });
  await p.keyboard.press('3'); // Mara Wuchtschlag -> Ziel
  await p.keyboard.press('1');
  await p.keyboard.press('2'); // Linde Marschlied
  await p.keyboard.press('1'); await p.keyboard.press('1'); // Tobin Pfeil -> Ziel 1
  await p.keyboard.press('1'); await p.keyboard.press('2'); // Oswin Stab -> Ziel 2
  await p.waitForTimeout(2600);
  await p.evaluate(() => NM.flush());
  await p.keyboard.press('1'); await p.keyboard.press('3'); // Mara Hieb -> Ziel 3? 
  await p.waitForTimeout(700);
  await p.screenshot({ path: out + '/bild-2.png' });
  console.log(await p.evaluate(() => JSON.stringify({phase: NM.B.phase, song: NM.song, log: NM.B.log.slice(-9)})));
  // Boss
  await p.evaluate(() => { NM.party.forEach(x => x.hp = x.max); NM.mode; });
  await p.evaluate(() => { NM.startBattle(['boss'], true); });
  for (let r = 0; r < 2; r++) { for (const k of ['1','3','1','2','2']) await p.keyboard.press(k); /* Mara Hieb, Linde Wiegenlied, Tobin Pfeil, Oswin Wache? */ await p.waitForTimeout(100); await p.evaluate(() => NM.flush()); }
  await p.evaluate(() => { NM.B.log.push('(Bild entsteht mitten im Bosskampf)'); });
  await p.keyboard.press("1"); await p.waitForTimeout(700);
  await p.screenshot({ path: out + '/bild-3.png' });
  console.log(await p.evaluate(() => JSON.stringify({phase: NM.B.phase, round: NM.B.round, song: NM.song, boss: NM.B.enemies[0].hp, hp: NM.party.map(x=>x.hp), log: NM.B.log.slice(-8)})), errs);
  // Linde faellt -> Lied endet
  const t = await p.evaluate(() => { NM.party.forEach(x=>x.hp=x.max); NM.song.id=1; NM.song.rounds=3; NM.party[1].hp=1; NM.startBattle(['knecht','knecht','knecht'], false); const B=NM.B; return 0; });
  for (let i=0;i<12;i++){ await p.evaluate(()=>{ if(NM.mode==='battle'&&NM.B.phase==='resolve') NM.flush(); }); const s=await p.evaluate(()=>[NM.party[1].hp,NM.song.id]); if (s[0]===0){console.log('Linde down, song',s[1]);break;} for (const k of ['2','2','2','2']) await p.keyboard.press(k); }
  await b.close();
})();
