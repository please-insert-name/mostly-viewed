const { chromium } = require('playwright');
const url = 'file://' + require('path').resolve(__dirname, '../index.html');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const errs = []; p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto(url); await p.keyboard.press('Enter');
  const R = {};
  const hp = () => p.evaluate(() => NM.party.map(x => x.hp));
  const st = () => p.evaluate(() => [NM.map, NM.pos]);
  // K3 mit echten Tasten
  await p.evaluate(() => { NM.party[0].hp = 41; NM.party[1].hp = 17; NM.party[2].hp = 0; NM.party[3].hp = 30; });
  const h0 = await hp();
  for (const k of ['ArrowRight','ArrowUp','ArrowUp','ArrowUp','ArrowUp','ArrowLeft']) await p.keyboard.press(k);
  R.k3_down = [await st(), await hp()];
  R.k3_hp_equal_down = JSON.stringify(h0) === JSON.stringify(await hp());
  await p.screenshot({ path: __dirname + '/cell-arrive.png' });
  await p.keyboard.press('ArrowUp');
  R.k3_up = [await st(), await hp()];
  R.k3_hp_equal_up = JSON.stringify(h0) === JSON.stringify(await hp());
  // K3 nach Kampf: HP vor Abstieg gemessen
  // K2: viele Kaempfe zufaellig
  const res = await p.evaluate(() => {
    const all = []; const problems = []; let ended = 0, battles = 0, rounds = 0, turns = 0, skips = 0;
    const types = ['ratte','pilz','knecht'];
    for (let n = 0; n < 300; n++) {
      NM.party.forEach(x => { x.hp = x.max; }); NM.song.id = 0; NM.song.rounds = 0;
      const cnt = 1 + Math.floor(Math.random()*3);
      const boss = n % 10 === 0;
      NM.startBattle(boss ? ['boss'] : Array.from({length:cnt}, () => types[Math.floor(Math.random()*3)]), boss);
      battles++;
      let guard = 0;
      while (NM.mode === 'battle' && NM.B.phase !== 'end' && guard++ < 400) {
        const B = NM.B;
        if (B.phase === 'resolve') { NM.flush(); continue; }
        const key = k => window.dispatchEvent(new KeyboardEvent('keydown', { key: k }));
        const bk = B.phase === 'choose' ? String(1 + Math.floor(Math.random()*4)) : String(1 + Math.floor(Math.random()*4));
        key(bk);
      }
      all.push(...NM.hist.map(r=>JSON.parse(JSON.stringify(r)))); if (NM.mode === 'over' ) { /* neu starten */ window.dispatchEvent(new KeyboardEvent('keydown', {key:'r'})); }
      else if (NM.mode === 'battle') { window.dispatchEvent(new KeyboardEvent('keydown', {key:'Enter'})); }
      if (NM.mode === 'win') window.dispatchEvent(new KeyboardEvent('keydown', {key:'r'}));
    }
    for (const r of all) {
      rounds++;
      const ids = r.turns.map(t => t.id);
      const uniq = new Set(ids);
      if (uniq.size !== ids.length) problems.push('doppelt in Runde ' + r.round);
      if (!r.complete) { rounds--; ended++; continue; }
      const expected = r.startParty.concat(r.startEnemies);
      if (expected.length !== ids.length || !expected.every(i => uniq.has(i))) problems.push('Teilnehmer abweichend Runde ' + r.round + ' ' + expected + ' vs ' + ids);
      for (const t of r.turns) { turns++; if (t.aliveAtTurn !== t.acted) problems.push('acted != alive ' + t.id); }
      // Lebende am Ende, die gar nicht dran waren?
    }
    return { ended, battles, rounds, turns, problems: problems.slice(0, 10), nproblems: problems.length };
  });
  R.k2 = res;
  R.errs = errs;
  console.log(JSON.stringify(R));
  await b.close();
})();
