// schreiben: Textzeilen, aus denen sieben Markierungen zu sieben Steckbrief-Karten wandern
(function () {
  const cv = document.getElementById('c');
  const ctx = cv.getContext('2d');
  const W = cv.width, H = cv.height;
  const BG = '#0B0B10', PAPER = '#F4F0E6', ORANGE = '#FF8A1F', VIOLET = '#6A3DFF', GREY = '#6E6A63';
  function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const rnd = mulberry32(90210);
  const R = (a, b) => a + (b - a) * rnd();
  const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

  ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H);

  // Textfeld: Zeilen aus Wortsegmenten
  const X0 = 170, X1 = 1930, Y0 = 170, DY = 23, ROWS = 41;
  const words = []; // {x0,x1,y,row}
  let row = 0;
  while (row < ROWS) {
    const paraLines = 3 + Math.floor(rnd() * 5);
    for (let l = 0; l < paraLines && row < ROWS; l++, row++) {
      const y = Y0 + row * DY;
      let x = X0 + (l === 0 ? 60 : 0);
      const last = l === paraLines - 1;
      const xEnd = last ? X0 + (X1 - X0) * R(0.25, 0.75) : X1;
      while (x < xEnd - 20) {
        const w = R(26, 130);
        const x1 = Math.min(x + w, xEnd);
        if (x1 - x > 14) words.push({ x0: x, x1, y, row });
        x = x1 + R(11, 17);
      }
    }
    row++; // Absatzluecke
  }

  // sieben Markierungen: je ein Wort aus sieben senkrechten Baendern
  const N = 7, bandW = (X1 - X0) / N;
  const picks = [];
  for (let i = 0; i < N; i++) {
    const cand = words.filter(w => (w.x1 - w.x0) > 64 && w.x0 > X0 + i * bandW + 10 && w.x1 < X0 + (i + 1) * bandW - 10 && w.row > 3 && w.row < 30);
    picks.push(cand[Math.floor(rnd() * cand.length)]);
  }
  const pickSet = new Set(picks);

  // Textzeilen zeichnen, nach unten ausblendend
  ctx.lineCap = 'butt';
  for (const w of words) {
    const fade = 1 - smooth(560, 1080, w.y);
    if (fade <= 0.01) continue;
    const near = pickSet.has(w);
    ctx.globalAlpha = (near ? 0.15 : 0.8) * fade;
    ctx.strokeStyle = PAPER; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(w.x0, w.y); ctx.lineTo(w.x1, w.y); ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Karten
  const CW = 210, CH = 320, CY = 1270;
  const cards = [];
  for (let i = 0; i < N; i++) cards.push({ cx: X0 + bandW * (i + 0.5), top: CY });

  // Verbindungen (hinter Markierungen)
  picks.forEach((p, i) => {
    const sx = (p.x0 + p.x1) / 2, sy = p.y + 6;
    const c = cards[i], ex = c.cx, ey = c.top;
    const m = sy + (ey - sy) * 0.55;
    ctx.strokeStyle = ORANGE; ctx.lineWidth = 3.2; ctx.globalAlpha = 0.95;
    ctx.beginPath(); ctx.moveTo(sx, sy);
    ctx.bezierCurveTo(sx, m, ex, sy + (ey - sy) * 0.45, ex, ey);
    ctx.stroke();
  });
  ctx.globalAlpha = 1;

  // Markierungen
  picks.forEach(p => {
    ctx.save();
    ctx.shadowColor = ORANGE; ctx.shadowBlur = 26;
    ctx.fillStyle = ORANGE;
    ctx.fillRect(p.x0 - 3, p.y - 9, p.x1 - p.x0 + 6, 18);
    ctx.restore();
    ctx.fillStyle = ORANGE; ctx.fillRect(p.x0 - 3, p.y - 9, p.x1 - p.x0 + 6, 18);
  });

  // Karten zeichnen
  cards.forEach((c, i) => {
    const x = c.cx - CW / 2, y = c.top;
    ctx.fillStyle = '#12121A'; ctx.fillRect(x, y, CW, CH);
    ctx.strokeStyle = PAPER; ctx.globalAlpha = 0.75; ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, CW - 2, CH - 2);
    ctx.globalAlpha = 1;
    // Anschlusspunkt
    ctx.fillStyle = ORANGE; ctx.beginPath(); ctx.arc(c.cx, y, 7, 0, 7); ctx.fill();
    // Kopf: Bildfeld (Quadrat) + zwei kurze Linien
    ctx.strokeStyle = PAPER; ctx.globalAlpha = 0.55; ctx.lineWidth = 2;
    ctx.strokeRect(x + 18, y + 26, 56, 56);
    ctx.fillStyle = ORANGE; ctx.globalAlpha = 0.9; ctx.fillRect(x + 18, y + 26, 56, 8);
    ctx.globalAlpha = 0.7; ctx.fillStyle = PAPER;
    ctx.fillRect(x + 92, y + 34, 70 + (i % 3) * 8, 3);
    ctx.fillRect(x + 92, y + 54, 48 + (i % 4) * 6, 3);
    // Feldzeilen mit Trennlinie
    ctx.globalAlpha = 0.25; ctx.fillRect(x + 18, y + 104, CW - 36, 2);
    ctx.globalAlpha = 0.5;
    for (let k = 0; k < 6; k++) {
      const yy = y + 128 + k * 24;
      ctx.fillStyle = k % 3 === 0 ? VIOLET : GREY;
      ctx.globalAlpha = k % 3 === 0 ? 0.95 : 0.8;
      ctx.fillRect(x + 18, yy, 28, 3);
      ctx.fillStyle = PAPER; ctx.globalAlpha = 0.5;
      ctx.fillRect(x + 56, yy, 40 + ((i * 37 + k * 53) % 70), 3);
    }
    ctx.globalAlpha = 1;
  });

  // feine Fuehrungslinie ueber den Karten
  ctx.strokeStyle = GREY; ctx.globalAlpha = 0.4; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(X0, CY - 36); ctx.lineTo(X1, CY - 36); ctx.stroke();
  ctx.globalAlpha = 1;

  window.fertig = true;
})();
