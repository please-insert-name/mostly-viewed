// werkstatt: Plotterblatt, Flussfeld aus feinen Papierlinien, von einer orangen Bahn gekreuzt
(function () {
  const cv = document.getElementById('c');
  const ctx = cv.getContext('2d');
  const W = cv.width, H = cv.height;
  const BG = '#0B0B10', PAPER = '#F4F0E6', ORANGE = '#FF8A1F', VIOLET = '#6A3DFF', GREY = '#6E6A63';
  function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const rnd = mulberry32(555);
  const R = (a, b) => a + (b - a) * rnd();

  // Wertrauschen 2D
  const GS = 256, tab = new Float32Array(GS * GS); for (let i = 0; i < tab.length; i++) tab[i] = rnd();
  const vn = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi; const g = (a, b) => tab[((b & 255) << 8) | (a & 255)]; const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy); return (g(xi, yi) * (1 - u) + g(xi + 1, yi) * u) * (1 - v) + (g(xi, yi + 1) * (1 - u) + g(xi + 1, yi + 1) * u) * v; };
  const fbm = (x, y) => 0.6 * vn(x, y) + 0.3 * vn(x * 2.1 + 7, y * 2.1 + 3) + 0.1 * vn(x * 4.3, y * 4.3 + 11);

  ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H);

  // Blatt
  const M = 70, SX0 = M, SY0 = M, SX1 = W - M, SY1 = H - M;

  // Mittellinie der orangen Bahn (Bezier)
  const P0 = [SX0 - 40, 1010], P1 = [800, 1180], P2 = [1500, 120], P3 = [SX1 + 40, 330];
  const bez = t => { const u = 1 - t; return [u * u * u * P0[0] + 3 * u * u * t * P1[0] + 3 * u * t * t * P2[0] + t * t * t * P3[0], u * u * u * P0[1] + 3 * u * u * t * P1[1] + 3 * u * t * t * P2[1] + t * t * t * P3[1]]; };
  const cl = []; for (let i = 0; i <= 300; i++) cl.push(bez(i / 300));
  const tang = i => { const a = cl[Math.max(0, i - 1)], b = cl[Math.min(300, i + 1)]; const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return [dx / l, dy / l]; };
  function bandInfo(x, y) { let bd = 1e9, bi = 0; for (let i = 0; i <= 300; i++) { const d = (cl[i][0] - x) ** 2 + (cl[i][1] - y) ** 2; if (d < bd) { bd = d; bi = i; } } return { d: Math.sqrt(bd), i: bi }; }

  // Feldwinkel
  const SC = 0.0034;
  function angleAt(x, y) {
    let a = fbm(x * SC, y * SC) * Math.PI * 4.2 + 0.4;
    const b = bandInfo(x, y);
    const w = Math.exp(-Math.pow(b.d / 210, 2));
    if (w > 0.002) {
      const t = tang(b.i); const ta = Math.atan2(t[1], t[0]);
      let da = ta - a; da = Math.atan2(Math.sin(da), Math.cos(da));
      a += da * w;
    }
    return a;
  }

  // Strombahnen mit gleichmaessigem Abstand
  const DS = 9.5, DT = DS * 0.72, CELL = DS;
  const gw = Math.ceil(W / CELL), gh = Math.ceil(H / CELL), grid = Array.from({ length: gw * gh }, () => []);
  const near = (x, y, lim) => { const cx = Math.floor(x / CELL), cy = Math.floor(y / CELL); for (let j = cy - 1; j <= cy + 1; j++) for (let i = cx - 1; i <= cx + 1; i++) { if (i < 0 || j < 0 || i >= gw || j >= gh) continue; const c = grid[j * gw + i]; for (let k = 0; k < c.length; k++) if ((c[k][0] - x) ** 2 + (c[k][1] - y) ** 2 < lim * lim) return true; } return false; };
  const add = (x, y) => grid[Math.floor(y / CELL) * gw + Math.floor(x / CELL)].push([x, y]);
  const inside = (x, y) => x > SX0 && x < SX1 && y > SY0 && y < SY1;
  const ok = (x, y) => inside(x, y) && bandInfo(x, y).d > 62;

  function trace(x, y, dir) {
    const pts = [];
    for (let s = 0; s < 700; s++) {
      const a = angleAt(x, y) + (dir < 0 ? Math.PI : 0);
      x += Math.cos(a) * 3; y += Math.sin(a) * 3;
      if (!ok(x, y) || near(x, y, DT)) break;
      pts.push([x, y]);
    }
    return pts;
  }
  const lines = [];
  const seeds = []; for (let i = 0; i < 9000; i++) seeds.push([R(SX0, SX1), R(SY0, SY1)]);
  for (const [sx, sy] of seeds) {
    if (!ok(sx, sy) || near(sx, sy, DS)) continue;
    const f = trace(sx, sy, 1), b = trace(sx, sy, -1);
    const pts = b.reverse().concat([[sx, sy]], f);
    if (pts.length < 22) continue;
    pts.forEach(p => add(p[0], p[1]));
    lines.push(pts);
  }

  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  lines.forEach(pts => {
    const v = rnd() < 0.025;
    ctx.strokeStyle = v ? VIOLET : PAPER; ctx.lineWidth = 1.7;
    ctx.globalAlpha = v ? 0.9 : 0.42 + 0.35 * rnd();
    ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
  });
  ctx.globalAlpha = 1;

  // orange Bahn: Buendel feiner Linien
  ctx.save();
  ctx.beginPath(); ctx.rect(SX0, SY0, SX1 - SX0, SY1 - SY0); ctx.clip();
  const NL = 11;
  for (let k = 0; k < NL; k++) {
    const o = (k - (NL - 1) / 2) * 8.5;
    const ph = R(0, 6), amp = R(2, 7), fr = R(0.012, 0.03);
    ctx.strokeStyle = ORANGE; ctx.lineWidth = k === (NL - 1) / 2 ? 3.4 : 2;
    ctx.globalAlpha = k === (NL - 1) / 2 ? 1 : 0.85;
    if (k === (NL - 1) / 2) { ctx.shadowColor = ORANGE; ctx.shadowBlur = 20; } else ctx.shadowBlur = 0;
    ctx.beginPath();
    for (let i = 0; i <= 300; i++) {
      const t = tang(i), nx = -t[1], ny = t[0];
      const taper = 1 - 0.0 * Math.abs(o);
      const d = o + amp * Math.sin(i * fr * 6 + ph);
      const x = cl[i][0] + nx * d * taper, y = cl[i][1] + ny * d * taper;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();
  ctx.globalAlpha = 1;

  // Blattrand und Passermarken
  ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.globalAlpha = 0.7;
  ctx.strokeRect(SX0 - 14, SY0 - 14, SX1 - SX0 + 28, SY1 - SY0 + 28);
  ctx.strokeStyle = PAPER; ctx.globalAlpha = 0.85;
  [[SX0 - 14, SY0 - 14, 1, 1], [SX1 + 14, SY0 - 14, -1, 1], [SX0 - 14, SY1 + 14, 1, -1], [SX1 + 14, SY1 + 14, -1, -1]].forEach(([x, y, sx, sy]) => {
    ctx.beginPath(); ctx.moveTo(x - sx * 26, y); ctx.lineTo(x + sx * 26, y); ctx.moveTo(x, y - sy * 26); ctx.lineTo(x, y + sy * 26); ctx.stroke();
    ctx.beginPath(); ctx.arc(x - sx * 0, y - sy * 0, 9, 0, 7); ctx.stroke();
  });
  ctx.globalAlpha = 1;

  window.fertig = true;
})();
