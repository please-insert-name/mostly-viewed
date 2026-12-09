const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const errs = []; p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('file://' + process.cwd() + '/index.html'); await p.waitForTimeout(300);
  await p.keyboard.press('Enter'); await p.waitForTimeout(200);
  const st = () => p.evaluate(() => ({ x: game.x, y: game.y, f: game.f, steps: game.steps, state: game.state }));
  console.log('start', await st());
  // Kriterium 1: Tastendruck = genau ein Feld
  const pos = [];
  for (let i = 0; i < 40; i++) {
    const a = await st(); const k = ['ArrowUp', 'ArrowUp', 'ArrowLeft', 'ArrowUp', 'ArrowRight', 'ArrowDown'][i % 6];
    await p.keyboard.press(k, { delay: 0 }); const c = await st();
    const dist = Math.abs(c.x - a.x) + Math.abs(c.y - a.y);
    if (dist > 1) pos.push(['zuweit', a, k, c]);
    if ((k === 'ArrowLeft' || k === 'ArrowRight') && (dist !== 0 || ((c.f - a.f + 4) % 4 !== (k === 'ArrowRight' ? 1 : 3)))) pos.push(['drehfehler', a, k, c]);
  }
  console.log('verstoesse', pos.length, JSON.stringify(pos.slice(0, 3)));
  // gehaltene Taste (repeat)
  const a = await st(); await p.keyboard.down('ArrowUp'); for (let i = 0; i < 5; i++) await p.keyboard.down('ArrowUp'); await p.keyboard.up('ArrowUp'); const c = await st();
  console.log('halten', a, c);
  // Kriterium 2: Angriff + Abklingzeit
  await p.evaluate(() => { game.x = 5; game.y = 5; game.f = 1; for (let d = 0; d < 4; d++) {} });
  const fr = await p.evaluate(() => {
    // Weg freimachen: Monster vor die Gruppe, Wand wegnehmen
    const m = game.mons[0]; m.x = 6; m.y = 5; m.hp = m.maxhp = 999; m.moveT = 999; m.atkT = 999;
    maze[5 * 12 + 5] &= ~2; maze[5 * 12 + 6] &= ~8; return true; });
  await p.waitForTimeout(150);
  const hit = await p.evaluate(() => { const h = game.hits.find(h => h.fn.toString().includes('clickMonster')); return h ? { x: h.x + h.w / 2, y: h.y + h.h / 2 } : null; });
  console.log('monsterhit', hit);
  const hp0 = await p.evaluate(() => game.mons[0].hp);
  await p.mouse.click(hit.x, hit.y); const hp1 = await p.evaluate(() => game.mons[0].hp);
  await p.waitForTimeout(500); await p.mouse.click(hit.x, hit.y); const hp2 = await p.evaluate(() => game.mons[0].hp);
  await p.waitForTimeout(1300); await p.mouse.click(hit.x, hit.y); const hp3 = await p.evaluate(() => game.mons[0].hp);
  await p.waitForTimeout(400); await p.mouse.click(hit.x, hit.y); const hp4 = await p.evaluate(() => game.mons[0].hp);
  console.log('hp', hp0, hp1, hp2, hp3, hp4, '(erwartet: Treffer, kein Treffer bei 0.5s, kein Treffer bei 1.8s, Treffer bei 2.2s)');
  // Kriterium 3: zehn Anwendungen
  const lv = await p.evaluate(async () => {
    const c = game.chars[1]; c.skills.hau.lvl = 3; c.skills.hau.uses = 0; game.sel = 1; const out = [];
    for (let i = 0; i < 10; i++) { c.cd = 0; doAttack(1); out.push(c.skills.hau.lvl + ':' + c.skills.hau.uses); }
    return out; });
  console.log('skill', lv.join(' '));
  console.log('errs', errs);
  await b.close();
})();
