(function () {
// gespraech3: 18 Karten im 6x3-Raster, leicht verdreht; orange und violette Karten im Wechsel
const cv = document.getElementById("c"), ctx = cv.getContext("2d"); const W = cv.width, H = cv.height;
const BG = "#0B0B10", PAPER = "#F4F0E6", ORANGE = "#FF8A1F", VIOLET = "#6A3DFF", GREY = "#6E6A63";
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H); ctx.lineCap = "round"; ctx.lineJoin = "round";
const rnd = mulberry32(1337); const R = (a, b) => a + (b - a) * rnd();
const CW = 352, CH = 330, X0 = 1200 - 2.5 * CW, Y0 = 675 - CH;
const kinds = Array(18).fill("p"); [1, 4, 6, 9, 13, 16].forEach(i => kinds[i] = "o"); [3, 7, 10, 14].forEach(i => kinds[i] = "v");
const centers = [];
for (let i = 0; i < 18; i++) {
  const c = i % 6, r = Math.floor(i / 6), k = kinds[i];
  const x = X0 + c * CW + R(-12, 12), y = Y0 + r * CH + R(-12, 12), a = R(-0.085, 0.085), w = 262 + R(-8, 8), h = 244 + R(-8, 8);
  centers.push([x, y, k]);
  ctx.save(); ctx.translate(x, y); ctx.rotate(a);
  const col = k === "o" ? ORANGE : k === "v" ? VIOLET : PAPER;
  if (k === "o") { ctx.shadowColor = ORANGE; ctx.shadowBlur = 24; }
  ctx.fillStyle = k === "o" ? "rgba(255,138,31,0.14)" : k === "v" ? "rgba(106,61,255,0.20)" : "#101018";
  ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 10); ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = k === "p" ? 4 : 6; ctx.globalAlpha = k === "p" ? 0.85 : 1; ctx.stroke(); ctx.globalAlpha = 1; ctx.shadowBlur = 0;
  // Inhalt: Kopf mit Punkt, Zeilen ohne Schrift
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(-w / 2 + 38, -h / 2 + 40, 13, 0, 7); ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.moveTo(-w / 2 + 66, -h / 2 + 40); ctx.lineTo(-w / 2 + 66 + R(60, 110), -h / 2 + 40); ctx.stroke();
  ctx.strokeStyle = k === "p" ? GREY : col; ctx.globalAlpha = k === "p" ? 0.95 : 0.7; ctx.lineWidth = 3;
  const n = 4 + Math.floor(rnd() * 3);
  for (let l = 0; l < n; l++) { const yy = -h / 2 + 88 + l * 26; if (yy > h / 2 - 22) break; ctx.beginPath(); ctx.moveTo(-w / 2 + 28, yy); ctx.lineTo(-w / 2 + 28 + (l === n - 1 ? R(50, 110) : R(150, w - 56)), yy); ctx.stroke(); }
  ctx.globalAlpha = 1; ctx.restore();
}
window.fertig = true;
})();
