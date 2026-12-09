// gespraech: links Strukturen aus Papierzeilen, rechts ein violetter Kamm, dazwischen orange Verbindungen
(function () {
  const cv = document.getElementById('c');
  const ctx = cv.getContext('2d');
  const W = cv.width, H = cv.height;
  const BG = '#0B0B10', PAPER = '#F4F0E6', ORANGE = '#FF8A1F', VIOLET = '#6A3DFF', GREY = '#6E6A63';
  function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const rnd = mulberry32(1984);
  const R = (a, b) => a + (b - a) * rnd();
  // glatte 1D-Rauschfunktion
  const nt = Array.from({ length: 64 }, () => rnd());
  const noise = x => { const i = Math.floor(x), f = x - i, a = nt[((i % 64) + 64) % 64], b = nt[(((i + 1) % 64) + 64) % 64]; const t = f * f * (3 - 2 * f); return a + (b - a) * t; };

  ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H);

  const TOP = 200, BOT = 1500, CY = (TOP + BOT) / 2, HALF = (BOT - TOP) / 2;
  const LEFT_X0 = 150, GAP_L = 840, GAP_R = 1260, RIGHT_X1 = 1950;

  // Hilfskreise: sehr feine Hilfslinie als Achse des Gespraechs
  ctx.strokeStyle = GREY; ctx.globalAlpha = 0.35; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(1050, TOP - 40); ctx.lineTo(1050, BOT + 40); ctx.stroke();
  ctx.globalAlpha = 1;

  // links: Zeilenstruktur
  const leftEnds = []; // {y, x}
  const DYL = 13;
  for (let y = TOP; y <= BOT; y += DYL) {
    const t = (y - CY) / HALF;
    const env = Math.pow(Math.max(0, 1 - t * t), 0.55);
    if (env < 0.05) continue;
    const xr = GAP_L - 60 * noise(y * 0.02) - (rnd() < 0.15 ? R(20, 90) : 0);
    const len = (160 + 520 * noise(y * 0.011 + 5)) * env + 30;
    let x = xr;
    const xmin = xr - len;
    // Wortsegmente von rechts nach links
    const segs = [];
    while (x > xmin) {
      const w = R(24, 120);
      const x0 = Math.max(xmin, x - w);
      segs.push([x0, x]);
      x = x0 - R(9, 15);
    }
    ctx.strokeStyle = PAPER; ctx.lineWidth = 2.4; ctx.lineCap = 'butt';
    segs.forEach(s => {
      ctx.globalAlpha = 0.28 + 0.5 * env * (0.6 + 0.4 * rnd());
      ctx.beginPath(); ctx.moveTo(s[0], y); ctx.lineTo(s[1], y); ctx.stroke();
    });
    leftEnds.push({ y, x: xr });
  }
  ctx.globalAlpha = 1;

  // rechts: violetter Kamm (senkrechte Linien, linsenfoermige Huelle)
  const RCX = 1605, RHW = 345;
  const hAt = x => { const u = (x - RCX) / RHW; return HALF * Math.pow(Math.max(0, 1 - u * u), 0.6) * (0.78 + 0.22 * noise(x * 0.03 + 9)); };
  const colsX = [];
  for (let x = GAP_R + 6; x <= RIGHT_X1 - 6; x += 15) colsX.push(x);
  colsX.forEach((x, i) => {
    const h = hAt(x);
    if (h < 14) return;
    // Linie in Stuecken, nach aussen hin duenner
    ctx.strokeStyle = VIOLET; ctx.lineWidth = 2.4;
    let y = CY - h;
    while (y < CY + h) {
      const l = R(30, 150);
      const y1 = Math.min(CY + h, y + l);
      ctx.globalAlpha = 0.55 + 0.4 * rnd();
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y1); ctx.stroke();
      y = y1 + R(8, 14);
    }
  });
  ctx.globalAlpha = 1;
  // violette Punktkontur um den Kamm
  ctx.fillStyle = VIOLET;
  for (let x = GAP_R; x <= RIGHT_X1; x += 15) {
    const h = hAt(x);
    if (h < 14) continue;
    [CY - h - 14, CY + h + 14].forEach(y => { ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.arc(x, y, 3.2, 0, 7); ctx.fill(); });
  }
  ctx.globalAlpha = 1;

  // orange Verbindungen
  const NC = 14;
  const ys = [];
  for (let i = 0; i < NC; i++) ys.push(TOP + 130 + (BOT - TOP - 260) * (i / (NC - 1)) + R(-8, 8));
  const order = ys.map((_, i) => i);
  // einige Paare tauschen (Wechselrede)
  [[1, 2], [4, 5], [6, 7], [9, 10], [11, 12]].forEach(([a, b]) => { const t = order[a]; order[a] = order[b]; order[b] = t; });
  ctx.lineCap = 'round';
  ys.forEach((y, i) => {
    // naechstes linkes Zeilenende
    let le = leftEnds.reduce((best, e) => Math.abs(e.y - y) < Math.abs(best.y - y) ? e : best, leftEnds[0]);
    const y2 = ys[order[i]];
    const d = Math.abs(y2 - CY);
    // linkester Kamm-x, der y2 noch abdeckt
    let rx = colsX.find(x => hAt(x) >= d + 4) || colsX[colsX.length - 1];
    const sx = le.x + 10, sy = le.y;
    const ex = rx - 10, ey = y2;
    const mx = (sx + ex) / 2;
    ctx.strokeStyle = ORANGE; ctx.lineWidth = 2.8;
    ctx.globalAlpha = 0.95;
    ctx.save(); ctx.shadowColor = ORANGE; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.moveTo(sx, sy);
    ctx.bezierCurveTo(mx, sy + (i % 2 ? -1 : 1) * R(10, 40), mx, ey + (i % 2 ? 1 : -1) * R(10, 40), ex, ey);
    ctx.stroke(); ctx.restore();
    ctx.fillStyle = ORANGE;
    ctx.beginPath(); ctx.arc(sx, sy, 6, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(ex, ey, 6, 0, 7); ctx.fill();
    // kleiner Knoten in der Mitte bei jeder dritten Verbindung
    if (i % 3 === 1) { ctx.beginPath(); ctx.arc(mx, (sy + ey) / 2, 4.5, 0, 7); ctx.fill(); }
  });
  ctx.globalAlpha = 1;

  window.fertig = true;
})();
