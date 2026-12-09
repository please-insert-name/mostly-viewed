(function () {
// gespraech2: Tisch von oben, zwei Stuehle, 18 Fragefelder, einige orange
const cv = document.getElementById("c"), ctx = cv.getContext("2d"); const W = cv.width, H = cv.height;
const BG = "#0B0B10", PAPER = "#F4F0E6", ORANGE = "#FF8A1F", VIOLET = "#6A3DFF", GREY = "#6E6A63";
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rnd0 = mulberry32(18); const R = (a, b) => a + (b - a) * rnd0();
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const line = (a, b, c, d) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); };
ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H); ctx.lineCap = "round"; ctx.lineJoin = "round";
const TX0 = 340, TX1 = 2060, TY0 = 220, TY1 = 1280, CXm = 1200, CYm = 750;
// Tisch
ctx.fillStyle = "#12121A"; ctx.fillRect(TX0, TY0, TX1 - TX0, TY1 - TY0);
ctx.strokeStyle = PAPER; ctx.lineWidth = 6; ctx.strokeRect(TX0, TY0, TX1 - TX0, TY1 - TY0);
ctx.strokeStyle = GREY; ctx.lineWidth = 3; ctx.globalAlpha = 0.8; ctx.strokeRect(TX0 + 24, TY0 + 24, TX1 - TX0 - 48, TY1 - TY0 - 48); ctx.globalAlpha = 1;
// Holzmaserung als feine Horizontalen
ctx.strokeStyle = PAPER; ctx.lineWidth = 2; ctx.globalAlpha = 0.1;
for (let y = TY0 + 50; y < TY1 - 40; y += 18) line(TX0 + 40, y, TX1 - 40, y); ctx.globalAlpha = 1;
// Stuehle
function chair(cx, side, col) {
  ctx.strokeStyle = col; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(cx, CYm, 120, 0, 7); ctx.stroke();
  ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(cx, CYm, 150, side < 0 ? Math.PI * 0.72 : -Math.PI * 0.28, side < 0 ? Math.PI * 1.28 : Math.PI * 0.28); ctx.stroke();
  ctx.lineWidth = 3; ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.arc(cx, CYm, 70, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
}
chair(190, -1, PAPER); chair(2210, 1, VIOLET);
// 18 Fragefelder, 6 x 3
const CWd = 205, CHt = 170, GP = 46, gw = 6 * CWd + 5 * GP, gh = 3 * CHt + 2 * GP;
const gx = CXm - gw / 2, gy = CYm - gh / 2;
const marked = new Set([1, 4, 6, 9, 10, 13, 16]);
for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) {
  const i = r * 6 + c, x = gx + c * (CWd + GP), y = gy + r * (CHt + GP);
  if (marked.has(i)) {
    ctx.save(); ctx.shadowColor = ORANGE; ctx.shadowBlur = 24; ctx.fillStyle = ORANGE; ctx.fillRect(x, y, CWd, CHt); ctx.restore();
    ctx.fillStyle = BG; ctx.globalAlpha = 0.9; for (let k = 0; k < 3; k++) ctx.fillRect(x + 22, y + 34 + k * 32, 90 + (k * 37 + i * 13) % 60, 5); ctx.globalAlpha = 1;
  } else {
    ctx.strokeStyle = PAPER; ctx.lineWidth = 4; ctx.strokeRect(x, y, CWd, CHt);
    ctx.fillStyle = GREY; for (let k = 0; k < 3; k++) ctx.fillRect(x + 22, y + 34 + k * 32, 90 + (k * 37 + i * 13) % 60, 5);
  }
}
// Gespraechsfaeden von den Stuehlen zu den Feldreihen
ctx.strokeStyle = PAPER; ctx.lineWidth = 3; ctx.globalAlpha = 0.6; ctx.setLineDash([4, 12]);
for (let r = 0; r < 3; r++) { const y = gy + r * (CHt + GP) + CHt / 2; line(310, CYm + (r - 1) * 40, gx - 14, y); }
ctx.strokeStyle = VIOLET; ctx.globalAlpha = 0.9;
for (let r = 0; r < 3; r++) { const y = gy + r * (CHt + GP) + CHt / 2; line(2090, CYm + (r - 1) * 40, gx + gw + 14, y); }
ctx.setLineDash([]); ctx.globalAlpha = 1;
window.fertig = true;
})();
