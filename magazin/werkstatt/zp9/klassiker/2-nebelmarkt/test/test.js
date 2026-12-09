const { chromium } = require('playwright');
const url = 'file://' + require('path').resolve(__dirname, '../index.html');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const errs = []; p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto(url); await p.keyboard.press('Enter');
  const R = {};
  // Karten-Zusammenhang
  R.conn = await p.evaluate(() => { const out = {}; for (const [n, [sx, sy]] of [['town', [5, 10]], ['cell', [1, 2]]]) { const m = NM.MAPS[n]; const seen = new Set([sx + ',' + sy]), q = [[sx, sy]]; while (q.length) { const [x, y] = q.shift(); for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1]]) { const nx = x+dx, ny = y+dy; if (nx<0||ny<0||nx>11||ny>11) continue; const c = m[ny][nx]; if ('#WN'.includes(c) || seen.has(nx+','+ny)) continue; seen.add(nx+','+ny); q.push([nx,ny]); } } out[n] = { reach: seen.size, rows: m.length, w: m.every(r => r.length === 12), boss: seen.has('9,10'), hatch: seen.has('5,6') }; } return out; });
  // Kriterium 3: echte Tastenwege: Stadt -> Keller -> Stadt
  await p.evaluate(() => { NM.party[0].hp = 41; NM.party[1].hp = 17; NM.party[2].hp = 0; NM.party[3].hp = 30; });
  const hp0 = await p.evaluate(() => NM.party.map(x => x.hp));
  for (let i = 0; i < 4; i++) await p.keyboard.press('ArrowUp');  // (5,10)->(5,6) Luke
  R.afterDown = await p.evaluate(() => [NM.map, NM.pos, NM.party.map(x => x.hp)]);
  await p.screenshot({ path: __dirname + '/explore-cell.png' });
  await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowUp'); // zu U (1,1)
  R.afterUp = await p.evaluate(() => [NM.map, NM.pos, NM.party.map(x => x.hp)]);
  R.hp0 = hp0;
  // Kampf mit Tastatur: 3 Gegner, Lied-Kriterium
  await p.evaluate(() => { NM.party.forEach(x => x.hp = x.max); NM.setPos('cell', 3, 7); NM.startBattle(['ratte','pilz','knecht'], false); });
  const trace = [];
  for (let rd = 0; rd < 6; rd++) {
    // Linde wählt: Runde1 Marsch(2), R2 Stimmstich(1) -> Ziel, R3 Wiegen(3), R4 Wiegen->Wache... usw.
    const s = await p.evaluate(() => ({ phase: NM.B && NM.B.phase, mode: NM.mode }));
    if (s.mode !== 'battle') break;
    const lindeKeys = [['2'], ['1','1'], ['3'], ['1','1'], ['4'], ['1','1']][rd];
    const info = await p.evaluate(() => ({ order: NM.B.order.slice() }));
    for (const idx of info.order) {
      if (idx === 1) { for (const k of lindeKeys) { const ph = await p.evaluate(() => NM.B.phase); if (ph === 'resolve') break; await p.keyboard.press(k); } }
      else { await p.keyboard.press('2'); }
      // Wache reicht, Gegner leben lange genug; Mara/ Tobin greifen manchmal an
    }
    const ph = await p.evaluate(() => NM.B.phase);
    if (ph !== 'resolve') { trace.push('Nicht in resolve: ' + ph); break; }
    await p.evaluate(() => NM.flush());
    trace.push(await p.evaluate(() => ({ round: NM.B.round, song: NM.song.id, rounds: NM.song.rounds, ticks: NM.hist[NM.hist.length-1].ticks })));
  }
  R.trace = trace;
  R.errs = errs;
  console.log(JSON.stringify(R, null, 1));
  await b.close();
})();
