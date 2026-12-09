const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type()==='error' && errs.push(m.text()));
  await p.goto('file://' + __dirname + '/../index.html');
  const r = await p.evaluate(() => {
    G.begin(); const K = G.K; const log = []; let wl = 0;
    for (let i = 0; i < 60 * 600 && G.mode === 'play'; i++) {
      // Bot: naechstes Ziel (Drohne, sonst Mast; bei Treibstoff<25 Boje) anpeilen
      const c = G.cam; let tg = null, bd = 1e9;
      let cand = G.drones.map(d => [d.x, d.y, d.z]); if (!cand.length) cand = G.masts.filter(m => m.active).map(m => [m.x, 40, m.z]);
      if (G.fuel < 25) cand = G.buoys.map(b => [b.x, b.y, b.z]);
      for (const q of cand) { const d = Math.hypot(q[0]-c.x, q[2]-c.z); if (d < bd) { bd = d; tg = q; } }
      if (tg) {
        const dx = tg[0]-c.x, dz = tg[2]-c.z, dy = tg[1]-c.y; const wy = Math.atan2(dx, dz); let dyaw = wy - c.yaw; dyaw = Math.atan2(Math.sin(dyaw), Math.cos(dyaw));
        const wp = Math.atan2(dy, Math.hypot(dx, dz)), dp = wp - c.pitch;
        K.ArrowRight = dyaw > 0.01; K.ArrowLeft = dyaw < -0.01; K.ArrowUp = dp > 0.01; K.ArrowDown = dp < -0.01;
        K.Space = Math.abs(dyaw) < 0.05 && Math.abs(dp) < 0.05; K.KeyW = G.throttle < 0.4 && G.fuel > 0; K.KeyS = G.throttle > 0.4;
        if (bd < 150 && G.fuel >= 25) K.KeyS = true;
      }
      G.update(1/60);
      if (G.wave !== wl) { wl = G.wave; log.push(['Welle', wl, 'Schritt', i, 'Schild', Math.round(G.shield), 'Fuel', Math.round(G.fuel)]); }
    }
    return { mode: G.mode, wave: G.wave, shield: G.shield, fuel: G.fuel, t: G.t, shots: G.shots, hits: G.hits, kills: G.kills, off: G.mastsOff, log };
  });
  console.log(JSON.stringify(r)); console.log(errs); await b.close();
})();
