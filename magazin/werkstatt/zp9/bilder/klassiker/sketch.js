// klassiker: fuenf Felder mit einfachen Rastern und Drahtgittern (Gang, Kachelplan, Landkarte, Horizont mit Flugkoerper, Bahnen)
(function () {
  const cv = document.getElementById('c');
  const ctx = cv.getContext('2d');
  const W = cv.width, H = cv.height;
  const BG = '#0B0B10', PAPER = '#F4F0E6', ORANGE = '#FF8A1F', VIOLET = '#6A3DFF', GREY = '#6E6A63';
  const PANEL = '#101017';
  function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const rnd = mulberry32(1982);
  const R = (a, b) => a + (b - a) * rnd();
  ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H);

  const G = 60, PW = 560, PH = 580, X0 = 150, Y1 = 200, Y2 = Y1 + PH + 70, WW = (1800 - G) / 2;
  const panels = [
    { x: X0, y: Y1, w: PW, h: PH },
    { x: X0 + PW + G, y: Y1, w: PW, h: PH },
    { x: X0 + 2 * (PW + G), y: Y1, w: PW, h: PH },
    { x: X0, y: Y2, w: WW, h: PH - 40 },
    { x: X0 + WW + G, y: Y2, w: WW, h: PH - 40 }
  ];
  function frame(p) {
    ctx.fillStyle = PANEL; ctx.fillRect(p.x, p.y, p.w, p.h);
    ctx.strokeStyle = PAPER; ctx.globalAlpha = 0.4; ctx.lineWidth = 2;
    ctx.strokeRect(p.x, p.y, p.w, p.h);
    ctx.globalAlpha = 1;
    // Eckklammern
    ctx.strokeStyle = PAPER; ctx.globalAlpha = 0.9; ctx.lineWidth = 3;
    const L = 22;
    [[p.x, p.y, 1, 1], [p.x + p.w, p.y, -1, 1], [p.x, p.y + p.h, 1, -1], [p.x + p.w, p.y + p.h, -1, -1]].forEach(([x, y, sx, sy]) => {
      ctx.beginPath(); ctx.moveTo(x + sx * L, y); ctx.lineTo(x, y); ctx.lineTo(x, y + sy * L); ctx.stroke();
    });
    ctx.globalAlpha = 1;
  }
  const line = (a, b, c, d) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); };

  // 1. Gang in Zentralperspektive
  (function () {
    const p = panels[0]; frame(p);
    ctx.save(); ctx.beginPath(); ctx.rect(p.x, p.y, p.w, p.h); ctx.clip();
    const cx = p.x + p.w / 2, cy = p.y + p.h / 2 - 10;
    const hw = p.w * 0.46, hh = p.h * 0.46;
    const rects = [];
    for (let k = 0; k < 9; k++) { const s = Math.pow(0.68, k); rects.push({ s, l: cx - hw * s, r: cx + hw * s, t: cy - hh * s, b: cy + hh * s }); }
    ctx.strokeStyle = PAPER; ctx.lineWidth = 2.4;
    // Raumecken
    ctx.globalAlpha = 0.5;
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => line(cx + sx * hw, cy + sy * hh, cx + sx * hw * 0.04, cy + sy * hh * 0.04));
    // Querrahmen
    rects.forEach((q, k) => { ctx.globalAlpha = 0.85 - k * 0.07; ctx.strokeRect(q.l, q.t, q.r - q.l, q.b - q.t); });
    // Bodenfliesen: Linien zum Fluchtpunkt
    ctx.globalAlpha = 0.3;
    for (let i = 1; i < 6; i++) { const f = -1 + (2 * i) / 6; line(cx + f * hw, cy + hh, cx + f * hw * 0.04, cy + hh * 0.04); }
    // Tuer rechts (violett), Lichtquelle am Ende (orange)
    const q3 = rects[3], q4 = rects[4];
    ctx.fillStyle = VIOLET; ctx.globalAlpha = 0.8;
    ctx.beginPath(); ctx.moveTo(q3.r, q3.t + (q3.b - q3.t) * 0.28); ctx.lineTo(q4.r, q4.t + (q4.b - q4.t) * 0.28); ctx.lineTo(q4.r, q4.b); ctx.lineTo(q3.r, q3.b); ctx.closePath(); ctx.fill();
    const e = rects[8];
    ctx.save(); ctx.shadowColor = ORANGE; ctx.shadowBlur = 30; ctx.fillStyle = ORANGE; ctx.globalAlpha = 1;
    ctx.fillRect(e.l, e.t, e.r - e.l, e.b - e.t); ctx.restore();
    ctx.globalAlpha = 1; ctx.restore();
  })();

  // 2. Kachelplan (Labyrinth mit Pfad)
  (function () {
    const p = panels[1]; frame(p);
    const N = 17, pad = 30, t = (p.w - 2 * pad) / N, oy = p.y + (p.h - N * t) / 2;
    const g = Array.from({ length: N }, () => Array(N).fill(1));
    const st = [[1, 1]]; g[1][1] = 0;
    while (st.length) {
      const [x, y] = st[st.length - 1];
      const nb = [[2, 0], [-2, 0], [0, 2], [0, -2]].filter(([dx, dy]) => { const nx = x + dx, ny = y + dy; return nx > 0 && ny > 0 && nx < N - 1 && ny < N - 1 && g[ny][nx] === 1; });
      if (!nb.length) { st.pop(); continue; }
      const [dx, dy] = nb[Math.floor(rnd() * nb.length)];
      g[y + dy / 2][x + dx / 2] = 0; g[y + dy][x + dx] = 0; st.push([x + dx, y + dy]);
    }
    // BFS-Pfad
    const goal = [N - 2, N - 2], prev = {}, q = [[1, 1]], seen = new Set(['1,1']);
    while (q.length) {
      const [x, y] = q.shift();
      if (x === goal[0] && y === goal[1]) break;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => { const nx = x + dx, ny = y + dy, k = nx + ',' + ny; if (g[ny][nx] === 0 && !seen.has(k)) { seen.add(k); prev[k] = x + ',' + y; q.push([nx, ny]); } });
    }
    const path = new Set(); let cur = goal[0] + ',' + goal[1];
    while (cur) { path.add(cur); cur = prev[cur]; }
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const px = p.x + pad + x * t, py = oy + y * t;
      if (g[y][x] === 1) { ctx.fillStyle = PAPER; ctx.globalAlpha = 0.5; ctx.fillRect(px + 2, py + 2, t - 4, t - 4); }
      else if (path.has(x + ',' + y)) { ctx.fillStyle = ORANGE; ctx.globalAlpha = 0.95; ctx.fillRect(px + t * 0.3, py + t * 0.3, t * 0.4, t * 0.4); }
      else { ctx.fillStyle = GREY; ctx.globalAlpha = 0.5; ctx.fillRect(px + t * 0.43, py + t * 0.43, t * 0.14, t * 0.14); }
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = VIOLET; ctx.fillRect(p.x + pad + 1 * t + 2, oy + 1 * t + 2, t - 4, t - 4);
    ctx.fillStyle = ORANGE; ctx.fillRect(p.x + pad + goal[0] * t + 2, oy + goal[1] * t + 2, t - 4, t - 4);
  })();

  // 3. Landkarte aus Flaechen
  (function () {
    const p = panels[2]; frame(p);
    const C = 16, pad = 24, n = Math.floor((p.w - 2 * pad) / C), m = Math.floor((p.h - 2 * pad) / C);
    const ox = p.x + (p.w - n * C) / 2, oy = p.y + (p.h - m * C) / 2;
    const seeds = []; for (let i = 0; i < 11; i++) seeds.push([R(0, n), R(0, m)]);
    const fills = [[PAPER, 0.55], [PAPER, 0.22], [GREY, 0.7], [VIOLET, 0.85], [VIOLET, 0.35], [GREY, 0.35], [PAPER, 0.38], [VIOLET, 0.6], [GREY, 0.55], [PAPER, 0.12], [ORANGE, 0.95]];
    const cell = Array.from({ length: m }, () => Array(n));
    for (let y = 0; y < m; y++) for (let x = 0; x < n; x++) {
      const wx = x + 2.2 * Math.sin(y * 0.45) , wy = y + 2.2 * Math.cos(x * 0.4);
      let best = 0, bd = 1e9;
      seeds.forEach((s, i) => { const d = (s[0] - wx) ** 2 + (s[1] - wy) ** 2; if (d < bd) { bd = d; best = i; } });
      cell[y][x] = best;
    }
    for (let y = 0; y < m; y++) for (let x = 0; x < n; x++) {
      const f = fills[cell[y][x]];
      ctx.fillStyle = f[0]; ctx.globalAlpha = f[1];
      ctx.fillRect(ox + x * C + 1.5, oy + y * C + 1.5, C - 3, C - 3);
    }
    // Kuestenlinie: Grenzen zwischen Regionen als feine Papierlinie
    ctx.globalAlpha = 1; ctx.strokeStyle = BG; ctx.lineWidth = 3;
    for (let y = 0; y < m; y++) for (let x = 0; x < n; x++) {
      if (x + 1 < n && cell[y][x] !== cell[y][x + 1]) line(ox + (x + 1) * C, oy + y * C, ox + (x + 1) * C, oy + (y + 1) * C);
      if (y + 1 < m && cell[y][x] !== cell[y + 1][x]) line(ox + x * C, oy + (y + 1) * C, ox + (x + 1) * C, oy + (y + 1) * C);
    }
  })();

  // 4. Drahtgitter-Horizont mit Flugkoerper
  (function () {
    const p = panels[3]; frame(p);
    ctx.save(); ctx.beginPath(); ctx.rect(p.x, p.y, p.w, p.h); ctx.clip();
    const cx = p.x + p.w / 2, hz = p.y + p.h * 0.5;
    // Himmel: Sonnenscheibe aus feinen Horizontalen
    ctx.strokeStyle = VIOLET; ctx.lineWidth = 2.4;
    for (let i = 0; i < 14; i++) { const yy = hz - 18 - i * 11, r = 130; const dy = hz - 18 - yy; if (dy > r) break; const hw = Math.sqrt(r * r - dy * dy); ctx.globalAlpha = 0.85 - i * 0.04; line(cx - 190 - hw * 0.0 - hw, yy, cx - 190 + hw, yy); }
    // Terrain
    const NZ = 26, NX = 36;
    const hgt = (x, z) => 38 * Math.sin(x * 0.7 + z * 0.35) * Math.cos(z * 0.5 - x * 0.2) + 22 * Math.sin(x * 1.7 + 1.3) * Math.sin(z * 0.9);
    ctx.lineWidth = 2.2;
    for (let k = NZ; k >= 0; k--) {
      const z = 1 + k * 0.55;           // Tiefe
      const sc = 1 / (z * 0.25 + 0.25); // Skalierung
      const pts = [];
      for (let i = 0; i <= NX; i++) {
        const wx = (i - NX / 2) * 0.45 * 1.2;
        const hh = hgt(wx, k * 0.9) * (k < 3 ? 0.5 + k * 0.17 : 1);
        pts.push([cx + wx * sc * 70, hz + sc * 34 - hh * sc * 0.55 * (1 / 1.0)]);
      }
      // Flaeche darunter dunkel fuellen
      ctx.fillStyle = PANEL; ctx.globalAlpha = 1;
      ctx.beginPath(); ctx.moveTo(pts[0][0], p.y + p.h + 10); pts.forEach(q => ctx.lineTo(q[0], q[1])); ctx.lineTo(pts[NX][0], p.y + p.h + 10); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = PAPER; ctx.globalAlpha = Math.max(0.15, 0.95 - k * 0.04);
      ctx.beginPath(); pts.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    // Horizontlinie
    ctx.strokeStyle = GREY; ctx.globalAlpha = 0.6; ctx.lineWidth = 2; line(p.x, hz - 18, p.x + p.w, hz - 18);
    // Flugkoerper (Drahtgitter, Pfeilform), oben rechts
    const fx = cx + 90, fy = p.y + 120;
    const V = { n: [0, 0, 70], l: [-70, 0, -40], r: [70, 0, -40], b: [0, -12, -20], t: [0, 24, -34], tl: [-26, 0, -52], tr: [26, 0, -52] };
    const prj = ([x, y, z]) => [fx + (x + z * 0.45) * 1.0, fy - (y + z * 0.28) * 1.0];
    const E = [['n', 'l'], ['n', 'r'], ['l', 'tl'], ['r', 'tr'], ['tl', 'tr'], ['n', 't'], ['t', 'l'], ['t', 'r'], ['n', 'b'], ['b', 'l'], ['b', 'r'], ['t', 'tl'], ['t', 'tr']];
    ctx.strokeStyle = ORANGE; ctx.lineWidth = 2.8; ctx.globalAlpha = 1;
    ctx.save(); ctx.shadowColor = ORANGE; ctx.shadowBlur = 12;
    E.forEach(([a, b]) => { const A = prj(V[a]), B = prj(V[b]); line(A[0], A[1], B[0], B[1]); });
    ctx.restore();
    // Spurlinien
    ctx.globalAlpha = 0.7; ctx.lineWidth = 2.4;
    for (let i = 0; i < 4; i++) { const a = prj(V.tl), s = i * 14; ctx.globalAlpha = 0.7 - i * 0.15; line(a[0] - 40 - s * 2, a[1] + 28 + s, a[0] - 100 - s * 3, a[1] + 28 + s + 12); }
    ctx.globalAlpha = 1; ctx.restore();
  })();

  // 5. Wettkampfbahnen
  (function () {
    const p = panels[4]; frame(p);
    const L = 7, pad = 36, lh = (p.h - 2 * pad) / L;
    const x0 = p.x + 60, x1 = p.x + p.w - 60;
    // Bahnlinien
    ctx.strokeStyle = PAPER; ctx.lineWidth = 2.2;
    for (let i = 0; i <= L; i++) { ctx.globalAlpha = 0.5; line(x0 - 24, p.y + pad + i * lh, x1 + 24, p.y + pad + i * lh); }
    // Startlinie (violett) und Ziellinie (Schachbrett aus Quadraten)
    ctx.fillStyle = VIOLET; ctx.globalAlpha = 0.9; ctx.fillRect(x0 - 2, p.y + pad, 5, L * lh);
    const q = 12;
    for (let i = 0; i < L * lh / q; i++) for (let j = 0; j < 2; j++) { if ((i + j) % 2) continue; ctx.fillStyle = PAPER; ctx.globalAlpha = 0.8; ctx.fillRect(x1 + j * q, p.y + pad + i * q, q, q); }
    // Huerden und Laeufer
    for (let i = 0; i < L; i++) {
      const cy = p.y + pad + (i + 0.5) * lh;
      ctx.strokeStyle = GREY; ctx.globalAlpha = 0.8; ctx.lineWidth = 3;
      for (let k = 1; k <= 5; k++) { const hx = x0 + (x1 - x0) * (k / 6.2); line(hx, cy - 10, hx, cy + 10); }
      const pos = i === 3 ? 0.76 : R(0.18, 0.68);
      const rx = x0 + (x1 - x0) * pos;
      const col = i === 3 ? ORANGE : (i % 2 ? VIOLET : PAPER);
      // Spur aus kleinen Quadraten
      for (let k = 1; k < 10; k++) { ctx.fillStyle = col; ctx.globalAlpha = 0.7 * (1 - k / 10); ctx.fillRect(rx - k * 16 - 6, cy - 3, 6, 6); }
      ctx.globalAlpha = 1; ctx.fillStyle = col;
      if (i === 3) { ctx.save(); ctx.shadowColor = ORANGE; ctx.shadowBlur = 20; ctx.fillRect(rx - 10, cy - 10, 20, 20); ctx.restore(); }
      ctx.fillRect(rx - 10, cy - 10, 20, 20);
    }
    ctx.globalAlpha = 1;
  })();

  window.fertig = true;
})();
