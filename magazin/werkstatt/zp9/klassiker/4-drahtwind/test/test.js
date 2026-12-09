const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const errs = []; p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', e => errs.push('PAGEERR ' + e.message));
  await p.goto('file://' + __dirname + '/../index.html'); await p.waitForTimeout(500);
  const out = {};
  await p.keyboard.press('Enter'); await p.waitForTimeout(300);
  out.mode = await p.evaluate(() => G.mode);
  // K1: Treffer genau dann, wenn Ziel im Fadenkreuz
  const k1 = await p.evaluate(() => {
    const res = []; const c = G.cam; G.cam.pitch = 0; G.cam.yaw = 0; G.speed = 0;
    for (const off of [0, 3, 6, 8, 12, 20, 40]) { // Seitenversatz in Welteinheiten bei 200 Entfernung
      G.cam.x = 0; G.cam.y = 50; G.cam.z = 0; G.cd = 0; G.drones = [{ x: off, y: 50, z: 200, vx:0,vy:0,vz:0,a:0,w:0,R:200,h:50,ph:0,spin:0,cd:99,vmax:0 }];
      const before = G.drones.length; const r = G.fire(); res.push([off, r.hit, G.drones.length < before]);
    }
    // Mast
    G.cd = 0; G.masts = [{ x: 0, z: 300, hp: 3, active: true, hit: 0 }]; G.drones = []; G.cam.y = 30;
    const r1 = G.fire(); G.cd = 0; G.cam.y = 200; G.cam.pitch = 0; const r2 = G.fire();
    res.push(['mast im Kreuz', r1.hit, G.masts[0].hp], ['mast drueber', r2.hit, G.masts[0].hp]);
    return res;
  });
  out.k1 = k1;
  // K2: Treibstoff
  await p.evaluate(() => { G.begin(); });
  const f0 = await p.evaluate(() => G.fuel); await p.waitForTimeout(2000); const f1 = await p.evaluate(() => G.fuel);
  await p.keyboard.down('KeyW'); await p.waitForTimeout(3000); const f2 = await p.evaluate(() => [G.fuel, G.throttle]);
  await p.keyboard.up('KeyW'); const f3a = await p.evaluate(() => [G.fuel, G.throttle]); await p.waitForTimeout(1500); const f3 = await p.evaluate(() => [G.fuel, G.throttle]);
  await p.keyboard.down('KeyS'); await p.waitForTimeout(3000); await p.keyboard.up('KeyS'); const f4 = await p.evaluate(() => [G.fuel, G.throttle]); await p.waitForTimeout(1500); const f5 = await p.evaluate(() => G.fuel);
  out.k2a = { start: f0, nach2sOhneSchub: f1, nachW3s: f2, loslassen: f3a, nach1500ms: f3, nachS: f4, danach: f5 };
  await p.evaluate(() => { G.fuel = 1; G.throttle = 1; G.buoys = []; });
  await p.keyboard.down('KeyW'); await p.waitForTimeout(1500);
  out.k2b = await p.evaluate(() => ({ fuel: G.fuel, thr: G.throttle, out: G.thrustOut, speed: G.speed }));
  await p.waitForTimeout(2500); out.k2c = await p.evaluate(() => ({ fuel: G.fuel, thr: G.throttle, speed: G.speed, out: G.thrustOut }));
  await p.keyboard.up('KeyW');
  // K3
  await p.evaluate(() => { G.begin(); G.shield = 5; G.hurt(5); });
  out.k3 = await p.evaluate(() => ({ mode: G.mode, shield: G.shield }));
  out.errs = errs; console.log(JSON.stringify(out, null, 1)); await b.close();
})();
