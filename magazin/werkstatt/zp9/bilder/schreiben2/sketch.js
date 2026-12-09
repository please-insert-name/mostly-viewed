(function () {
// schreiben2: sieben Karteikarten, eine mit Pfotenspur aus Punkten
const cv = document.getElementById("c"), ctx = cv.getContext("2d"); const W = cv.width, H = cv.height;
const BG = "#0B0B10", PAPER = "#F4F0E6", ORANGE = "#FF8A1F", VIOLET = "#6A3DFF", GREY = "#6E6A63";
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rnd0 = mulberry32(9021); const R = (a, b) => a + (b - a) * rnd0();
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const line = (a, b, c, d) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); };
ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H); ctx.lineCap = "round"; ctx.lineJoin = "round";
const CW = 290, CH = 700, PITCH = 322;
for (let i = 0; i < 7; i++) {
  const cx = 235 + i * PITCH, cy = 750 + R(-40, 40), rot = R(-0.06, 0.06), paw = i === 4;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.scale(1.4, 1.4);
  // Schatten-Versatz als zweite Kontur
  ctx.strokeStyle = GREY; ctx.lineWidth = 3; ctx.globalAlpha = 0.6; ctx.strokeRect(-CW / 2 + 12, -CH / 2 + 12, CW, CH);
  ctx.globalAlpha = 1; ctx.fillStyle = "#12121A"; ctx.fillRect(-CW / 2, -CH / 2, CW, CH);
  ctx.strokeStyle = PAPER; ctx.lineWidth = 5; ctx.strokeRect(-CW / 2, -CH / 2, CW, CH);
  // Kopfstrich
  ctx.strokeStyle = paw ? ORANGE : PAPER; ctx.lineWidth = 7; line(-CW / 2 + 24, -CH / 2 + 52, CW / 2 - 24, -CH / 2 + 52);
  // Bildfeld
  const bx = -CW / 2 + 24, by = -CH / 2 + 80, bs = 120;
  if (!paw) {
    ctx.strokeStyle = PAPER; ctx.lineWidth = 4; ctx.strokeRect(bx, by, bs, bs);
    ctx.beginPath(); ctx.arc(bx + bs / 2, by + 44, 22, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.arc(bx + bs / 2, by + bs + 8, 44, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  } else {
    // Pfotenspur aus Punkten: Ballen + vier Zehen, danach zweite kleinere Pfote
    ctx.fillStyle = ORANGE;
    const dots = (px, py, s) => {
      for (let a = 0; a < 30; a++) { const t = a / 30 * 6.283, r = 36 * s * Math.sqrt((a % 10) / 10 + 0.15); ctx.beginPath(); ctx.arc(px + Math.cos(t * 3.1) * r * 1.2, py + 20 * s + Math.sin(t * 3.1) * r * 0.8, 3.3, 0, 7); ctx.fill(); }
      [[-42, -10], [-15, -38], [15, -38], [42, -10]].forEach(([dx, dy]) => { for (let a = 0; a < 7; a++) { const t = a / 7 * 6.283; ctx.beginPath(); ctx.arc(px + dx * s + Math.cos(t) * 10 * s * (a ? 1 : 0), py + dy * s + Math.sin(t) * 10 * s * (a ? 1 : 0), 3.3, 0, 7); ctx.fill(); } });
    };
    dots(bx + bs / 2, by + bs / 2 + 5, 1.0);
    ctx.save(); ctx.globalAlpha = 0.9; dots(bx + bs / 2 + 70, by + bs + 40, 0.55); ctx.restore();
    ctx.strokeStyle = ORANGE; ctx.lineWidth = 3; ctx.setLineDash([4, 8]); ctx.strokeRect(bx - 6, by - 6, bs + 12, bs + 12 - 20); ctx.setLineDash([]);
  }
  // Textzeilen neben dem Bild
  ctx.strokeStyle = PAPER; ctx.lineWidth = 4;
  line(bx + bs + 18, by + 16, bx + bs + 18 + R(60, 100), by + 16);
  line(bx + bs + 18, by + 44, bx + bs + 18 + R(40, 80), by + 44);
  // Trennstrich + Felder: Marke (violett) + Zeile
  ctx.globalAlpha = 0.5; line(-CW / 2 + 24, by + bs + 54, CW / 2 - 24, by + bs + 54); ctx.globalAlpha = 1;
  for (let k = 0; k < 9; k++) {
    const y = by + bs + 90 + k * 38;
    ctx.strokeStyle = k % 3 === 0 ? VIOLET : GREY; ctx.lineWidth = 5; line(-CW / 2 + 24, y, -CW / 2 + 52, y);
    ctx.strokeStyle = PAPER; ctx.lineWidth = 4; ctx.globalAlpha = 0.9; line(-CW / 2 + 66, y, -CW / 2 + 66 + R(80, 190), y); ctx.globalAlpha = 1;
  }
  ctx.restore();
}
window.fertig = true;
})();
