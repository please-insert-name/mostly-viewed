const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 });
  const errs = []; p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('file://' + process.cwd() + '/index.html'); await p.waitForTimeout(300);
  await p.keyboard.press('Enter');
  // halten in freiem Gang: Wände entfernen
  await p.evaluate(() => { game.x = 2; game.y = 8; game.f = 1; for (let x = 2; x < 9; x++) { maze[8*12+x] &= ~2; maze[8*12+x+1] &= ~8; } });
  const a = await p.evaluate(() => [game.x, game.y]);
  await p.keyboard.down('ArrowUp'); for (let i = 0; i < 6; i++) await p.keyboard.down('ArrowUp'); await p.keyboard.up('ArrowUp');
  console.log('halten', a, await p.evaluate(() => [game.x, game.y]));
  // Bild 1: Gang, Gegenstand vorn, Moderschlurf in 2 Feldern, Funkenschlag
  await p.evaluate(() => { game.x = 2; game.y = 8; game.f = 1; game.items.push({type:'brot',x:3,y:8}); game.items.push({type:'oel',x:2,y:8});
    const m = game.mons[0]; m.x = 5; m.y = 8; m.moveT = 99; m.atkT = 99; game.mons[1].moveT=999; });
  await p.waitForTimeout(300);
  await p.screenshot({ path: 'bild-1.png' });
  // Bild 2: Gegner direkt vor uns, Kampf
  await p.evaluate(() => { game.x = 4; game.y = 8; const m = game.mons[0]; m.x = 5; m.y = 8; game.sel = 1; });
  await p.waitForTimeout(100);
  const h = await p.evaluate(() => { const h = game.hits.find(h => h.fn.toString().includes('clickMonster')); return { x: h.x + h.w / 2, y: h.y + h.h / 2 }; });
  await p.mouse.click(h.x, h.y); await p.waitForTimeout(60);
  await p.mouse.click(840 + 0 * 72 + 30, 430); await p.mouse.click(840 + 3 * 72 + 30, 430); // Sal+Neb
  await p.waitForTimeout(100);
  await p.screenshot({ path: 'bild-2.png' });
  // Zauber-Test: Zauber Funkenschlag wirkte? Cooldown von Torvin
  console.log('mon hp', await p.evaluate(() => game.mons[0].hp), 'msgs', await p.evaluate(() => game.msgs.slice(-3).map(m => m.text)));
  // Bild 3: dunkler, Lampe knapp, Gegner seitlich, Beutel benutzen
  await p.evaluate(() => { game.mons[0].hp = 0; game.mons[0].x=11; game.mons[0].y=0; game.oil = 30; game.chars[0].hp = 9; game.chars[2].hunger = 18; game.chars[1].skills.hau.uses = 6; game.x=9; game.y=8; game.f=1; game.sel=2; });
  await p.waitForTimeout(100);
  await p.mouse.click(840 + 105 * 1 + 40, 295); // Ölflasche? Slot2
  await p.waitForTimeout(100);
  await p.screenshot({ path: 'bild-3.png' });
  console.log('errs', errs); await b.close();
})();
