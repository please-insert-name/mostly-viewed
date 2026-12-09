const { chromium } = require('playwright');
const dir = __dirname + '/../';
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 });
  await p.goto('file://' + dir + 'index.html'); await p.waitForTimeout(300);
  await p.keyboard.press('Enter');
  // Bild 1: Drohne und Mast im Fadenkreuz, Schuss
  await p.evaluate(() => { const c = G.cam; c.x = 0; c.z = 0; c.y = 45; c.yaw = 0; c.pitch = 0; G.speed = 40; G.throttle = 0.3;
    G.masts = [{ x: 40, z: 420, hp: 3, active: true, hit: 0 }, { x: -260, z: 700, hp: 3, active: true, hit: 0 }, { x: 330, z: 650, hp: 3, active: false, hit: 0 }];
    G.drones = [0, 1, 2, 3].map(i => ({ x: [0, -70, 90, 30][i], y: [45, 70, 55, 30][i], z: [170, 260, 330, 120][i], vx: 0, vy: 0, vz: 0, a: i * 2, w: 0.3, R: 400, h: 50, ph: i, spin: i, cd: 99, vmax: 0 }));
    G.bolts = [{ x: 20, y: 40, z: 100, vx: 0, vy: 0, vz: -1, life: 9 }]; G.bolts[0].vx = 1; });
  await p.waitForTimeout(100); await p.evaluate(() => { G.drones.forEach(d => d.cd = 99); G.cd = 0; G.fire(); G.shield = 78; G.flash = 0.4; });
  await p.evaluate(() => G.update(0.001)); await p.screenshot({ path: dir + 'bild-1.png' });
  // Bild 2: Treibstoff leer
  await p.evaluate(() => { G.begin(); G.fuel = 0; G.throttle = 0; G.shield = 64; G.cam.yaw = 2.2; G.cam.pitch = -0.12; G.cam.y = 30; G.wave = 2; G.cam.x = 200; G.cam.z = 100;
    G.drones.forEach((d, i) => { d.x = G.cam.x + Math.sin(2.2 + (i - 1.5) * 0.35) * 380; d.z = G.cam.z + Math.cos(2.2 + (i - 1.5) * 0.35) * 380; d.cd = 99; });
    G.masts.forEach((m, i) => { m.x = G.cam.x + Math.sin(2.2 + (i - 1) * 0.5) * 700; m.z = G.cam.z + Math.cos(2.2 + (i - 1) * 0.5) * 700; }); G.masts[0].active = false; G.mastsOff = 1;
    G.buoys[0] = { x: G.cam.x + Math.sin(2.0) * 260, y: 14, z: G.cam.z + Math.cos(2.0) * 260, ph: 0 };
    G.bannerT = 0; });
  await p.waitForTimeout(1900); await p.screenshot({ path: dir + 'bild-2.png' });
  // Bild 3: Ende
  await p.evaluate(() => { G.shield = 4; G.hurt(7); G.endT = 0; });
  await p.waitForTimeout(700); await p.screenshot({ path: dir + 'bild-3.png' });
  await b.close();
})();
