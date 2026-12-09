// bildung: Feld aus 8800 Quadraten, davon 52 orange (0,59 Prozent, wie 7,2 von 1.220 Millionen)
(function () {
  const cv = document.getElementById('c');
  const ctx = cv.getContext('2d');
  const W = cv.width, H = cv.height;
  const BG = '#0B0B10', PAPER = '#F4F0E6', ORANGE = '#FF8A1F', VIOLET = '#6A3DFF', GREY = '#6E6A63';
  function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const rnd = mulberry32(7200);

  ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H);

  const COLS = 110, ROWS = 80, TOTAL = COLS * ROWS; // 8800
  const ORANGE_N = Math.round(TOTAL * 7.2 / 1220);  // 52
  const GX = 150, GY = 210, P = 1800 / COLS, S = P - 4.2;

  // orange Zellen: zufaellig, keine zwei benachbart
  const orange = new Set();
  while (orange.size < ORANGE_N) {
    const c = Math.floor(rnd() * COLS), r = Math.floor(rnd() * ROWS);
    let ok = true;
    for (let dc = -1; dc <= 1; dc++) for (let dr = -1; dr <= 1; dr++) if (orange.has((c + dc) + ',' + (r + dr))) ok = false;
    if (ok) orange.add(c + ',' + r);
  }

  // Rahmen mit Passermarken
  ctx.strokeStyle = GREY; ctx.globalAlpha = 0.55; ctx.lineWidth = 2;
  const fx = GX - 26, fy = GY - 26, fw = 1800 + 52 - 4, fh = ROWS * P + 52 - 4;
  ctx.strokeRect(fx, fy, fw, fh);
  ctx.globalAlpha = 1;

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const x = GX + c * P + 2.1, y = GY + r * P + 2.1;
      const wave = 0.5 + 0.5 * Math.sin(c * 0.11 + r * 0.05) * Math.cos(r * 0.09 - c * 0.03);
      const vert = 1 - 0.42 * (r / ROWS);
      const a = (0.07 + 0.30 * wave * wave + 0.07 * rnd()) * vert;
      const isOrange = orange.has(c + ',' + r);
      if (isOrange) {
        ctx.fillStyle = ORANGE; ctx.globalAlpha = 1; ctx.fillRect(x, y, S, S);
      } else {
        ctx.fillStyle = rnd() < 0.5 ? PAPER : GREY;
        ctx.globalAlpha = a;
        ctx.fillRect(x, y, S, S);
      }
    }
  }
  ctx.globalAlpha = 1;
  // Leuchten der orangen Zellen
  ctx.globalCompositeOperation = 'lighter';
  orange.forEach(k => {
    const [c, r] = k.split(',').map(Number);
    const cx = GX + c * P + P / 2, cy = GY + r * P + P / 2;
    const g = ctx.createRadialGradient(cx, cy, 3, cx, cy, 70);
    g.addColorStop(0, 'rgba(255,138,31,0.55)'); g.addColorStop(0.35, 'rgba(255,138,31,0.16)'); g.addColorStop(1, 'rgba(255,138,31,0)');
    ctx.fillStyle = g; ctx.fillRect(cx - 70, cy - 70, 140, 140);
  });
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = ORANGE;
  orange.forEach(k => { const [c, r] = k.split(',').map(Number); ctx.fillRect(GX + c * P + 2.1, GY + r * P + 2.1, S, S); });

  // Eckmarken
  ctx.strokeStyle = PAPER; ctx.globalAlpha = 0.7; ctx.lineWidth = 2;
  [[fx, fy, 1, 1], [fx + fw, fy, -1, 1], [fx, fy + fh, 1, -1], [fx + fw, fy + fh, -1, -1]].forEach(([x, y, sx, sy]) => {
    ctx.beginPath(); ctx.moveTo(x - sx * 22, y); ctx.lineTo(x + sx * 22, y); ctx.moveTo(x, y - sy * 22); ctx.lineTo(x, y + sy * 22); ctx.stroke();
  });
  ctx.globalAlpha = 1;

  window.fertig = true;
})();
