(function () {
// bildung2: langer schraffierter Balken, orangenes Stueck 0,6 Prozent, darunter leere Baustellen
const cv = document.getElementById("c"), ctx = cv.getContext("2d"); const W = cv.width, H = cv.height;
const BG = "#0B0B10", PAPER = "#F4F0E6", ORANGE = "#FF8A1F", VIOLET = "#6A3DFF", GREY = "#6E6A63";
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rnd0 = mulberry32(600); const R = (a, b) => a + (b - a) * rnd0();
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const line = (a, b, c, d) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); };
ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H); ctx.lineCap = "round"; ctx.lineJoin = "round";
const BX0 = 100, BX1 = 2300, BL = BX1 - BX0, BY0 = 340, BY1 = 650;
const OW = BL * 7.2 / 1220; // 0,59 Prozent
// Schraffur
ctx.save(); ctx.beginPath(); ctx.rect(BX0, BY0, BL, BY1 - BY0); ctx.clip();
ctx.strokeStyle = PAPER; ctx.lineWidth = 3; ctx.globalAlpha = 0.8;
for (let x = BX0 - (BY1 - BY0); x < BX1; x += 14) line(x, BY1, x + (BY1 - BY0), BY0);
ctx.restore(); ctx.globalAlpha = 1;
ctx.strokeStyle = PAPER; ctx.lineWidth = 5; ctx.strokeRect(BX0, BY0, BL, BY1 - BY0);
// orangenes Stueck
ctx.fillStyle = BG; ctx.fillRect(BX0, BY0, OW, BY1 - BY0);
ctx.save(); ctx.shadowColor = ORANGE; ctx.shadowBlur = 30; ctx.fillStyle = ORANGE; ctx.fillRect(BX0, BY0, OW, BY1 - BY0); ctx.restore();
ctx.fillRect(BX0, BY0, OW, BY1 - BY0);
// Hinweisklammer (ohne Schrift)
ctx.strokeStyle = ORANGE; ctx.lineWidth = 4;
ctx.beginPath(); ctx.moveTo(BX0, BY0 - 30); ctx.lineTo(BX0, BY0 - 56); ctx.lineTo(BX0 + OW, BY0 - 56); ctx.lineTo(BX0 + OW, BY0 - 30); ctx.stroke();
line(BX0 + OW / 2, BY0 - 56, BX0 + OW / 2 + 120, BY0 - 150); line(BX0 + OW / 2 + 120, BY0 - 150, BX0 + OW / 2 + 360, BY0 - 150);
// Massstab unter dem Balken
ctx.strokeStyle = GREY; ctx.lineWidth = 3; ctx.globalAlpha = 0.9;
line(BX0, BY1 + 40, BX1, BY1 + 40);
for (let i = 0; i <= 100; i++) line(BX0 + BL * i / 100, BY1 + 40, BX0 + BL * i / 100, BY1 + (i % 10 ? 56 : 76));
ctx.globalAlpha = 1;
// leere Baustellen
const NB = 8, BW = 230, GAP = (BL - NB * BW) / (NB - 1), RY0 = 980, RY1 = 1390;
for (let i = 0; i < NB; i++) {
  const x = BX0 + i * (BW + GAP);
  ctx.strokeStyle = PAPER; ctx.lineWidth = 4; ctx.setLineDash([22, 14]); ctx.globalAlpha = 0.9; ctx.strokeRect(x, RY0, BW, RY1 - RY0); ctx.setLineDash([]);
  // Eckmarken und Bauschild-Pfosten
  ctx.strokeStyle = GREY; ctx.lineWidth = 5; ctx.globalAlpha = 1;
  [[x, RY0, 1, 1], [x + BW, RY0, -1, 1], [x, RY1, 1, -1], [x + BW, RY1, -1, -1]].forEach(([px, py, sx, sy]) => { ctx.beginPath(); ctx.moveTo(px + sx * 28, py); ctx.lineTo(px, py); ctx.lineTo(px, py + sy * 28); ctx.stroke(); });
  ctx.globalAlpha = 0.5; line(x - 10, RY1 + 24, x + BW + 10, RY1 + 24); ctx.globalAlpha = 1;
}
// Lot von der Klammer zu den Baustellen: dezente violette Fuehrung
ctx.strokeStyle = VIOLET; ctx.lineWidth = 3; ctx.globalAlpha = 0.8; ctx.setLineDash([3, 12]); line(BX0, BY1 + 90, BX0, RY0 - 30); ctx.setLineDash([]); ctx.globalAlpha = 1;
window.fertig = true;
})();
