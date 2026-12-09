// interview: zwei konzentrische Wellenfelder (Papier, Orange), Interferenz als Punktgitter der Kreuzungen
(function () {
  const cv = document.getElementById('c');
  const ctx = cv.getContext('2d');
  const W = cv.width, H = cv.height;
  const BG = '#0B0B10', PAPER = '#F4F0E6', ORANGE = '#FF8A1F', VIOLET = '#6A3DFF', GREY = '#6E6A63';
  function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const rnd = mulberry32(31337);

  ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H);

  const S = 30;                       // Wellenabstand
  const A = [880, 700], B = [1520, 650];
  const D = Math.hypot(B[0] - A[0], B[1] - A[1]);
  const RMAX = 1750, NR = Math.floor(RMAX / S);

  // Ringe
  function rings(c, col, w, alpha) {
    ctx.strokeStyle = col; ctx.lineWidth = w;
    for (let k = 1; k <= NR; k++) {
      const r = k * S;
      const fade = Math.pow(Math.max(0, 1 - r / (RMAX * 0.9)), 1.4);
      ctx.globalAlpha = alpha * (0.12 + 0.88 * fade);
      ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, Math.PI * 2); ctx.stroke();
    }
  }
  rings(A, PAPER, 2, 0.75);
  rings(B, ORANGE, 2, 0.95);

  // Kreuzungspunkte: Interferenz
  ctx.fillStyle = VIOLET;
  const ex = (B[0] - A[0]) / D, ey = (B[1] - A[1]) / D;
  for (let k = 1; k <= NR; k++) {
    const r1 = k * S;
    for (let m = 1; m <= NR; m++) {
      const r2 = m * S;
      if (r1 + r2 < D || Math.abs(r1 - r2) > D || Math.abs(k - m) > 5) continue;
      const a = (r1 * r1 - r2 * r2 + D * D) / (2 * D);
      const h2 = r1 * r1 - a * a; if (h2 < 0) continue;
      const h = Math.sqrt(h2);
      const px = A[0] + a * ex, py = A[1] + a * ey;
      [[-1], [1]].forEach(([sg]) => {
        const x = px - sg * h * ey, y = py + sg * h * ex;
        if (x < -10 || x > W + 10 || y < -10 || y > H + 10) return;
        const fade = Math.pow(Math.max(0, 1 - Math.max(r1, r2) / (RMAX * 0.8)), 1.2);
        ctx.globalAlpha = 0.25 + 0.75 * fade;
        ctx.beginPath(); ctx.arc(x, y, 4.2, 0, Math.PI * 2); ctx.fill();
      });
    }
  }
  ctx.globalAlpha = 1;

  // Quellpunkte
  [[A, PAPER], [B, ORANGE]].forEach(([c, col]) => {
    ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 24; ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(c[0], c[1], 9, 0, 7); ctx.fill(); ctx.restore();
  });

  // Rand abdunkeln (Vignette), damit das Zentrum traegt
  const g = ctx.createRadialGradient(W * 0.5, H * 0.5, H * 0.35, W * 0.5, H * 0.5, W * 0.62);
  g.addColorStop(0, 'rgba(11,11,16,0)'); g.addColorStop(1, 'rgba(11,11,16,0.8)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  window.fertig = true;
})();
